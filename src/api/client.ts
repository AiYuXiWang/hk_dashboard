/**
 * API 客户端
 * 处理HTTP请求、错误处理和重试逻辑
 */

import axios, { AxiosInstance, AxiosError, InternalAxiosRequestConfig } from 'axios';
import { API_BASE_URL, REQUEST_TIMEOUT, RETRY_ATTEMPTS, RETRY_DELAY } from './config';
import type { ApiResponse } from '@/types/api';

class ApiClient {
  private client: AxiosInstance;
  private retryAttempts: Map<string, number> = new Map();

  constructor() {
    this.client = axios.create({
      baseURL: API_BASE_URL,
      timeout: REQUEST_TIMEOUT,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    this.setupInterceptors();
  }

  private setupInterceptors(): void {
    // Request interceptor
    this.client.interceptors.request.use(
      (config: InternalAxiosRequestConfig) => {
        // Add authorization token if available
        const token = this.getAuthToken();
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error: AxiosError) => {
        return Promise.reject(error);
      }
    );

    // Response interceptor
    this.client.interceptors.response.use(
      (response) => {
        const data = response.data as ApiResponse;
        if (data.code === 0 || data.code === 200) {
          return data;
        }
        throw new Error(data.message || 'Unknown error');
      },
      async (error: AxiosError) => {
        const config = error.config as InternalAxiosRequestConfig;
        const key = `${config.method}:${config.url}`;
        const attempts = this.retryAttempts.get(key) || 0;

        // Retry logic for network errors
        if (attempts < RETRY_ATTEMPTS && this.isRetryableError(error)) {
          this.retryAttempts.set(key, attempts + 1);
          await this.delay(RETRY_DELAY * (attempts + 1));
          return this.client(config);
        }

        this.retryAttempts.delete(key);
        return Promise.reject(error);
      }
    );
  }

  private isRetryableError(error: AxiosError): boolean {
    // Retry on network errors or 5xx server errors
    if (!error.response) return true; // Network error
    const status = error.response.status;
    return status >= 500 && status < 600;
  }

  private delay(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  private getAuthToken(): string | null {
    // Get token from localStorage or session storage
    return localStorage.getItem('authToken') || sessionStorage.getItem('authToken');
  }

  public setAuthToken(token: string): void {
    localStorage.setItem('authToken', token);
  }

  public clearAuthToken(): void {
    localStorage.removeItem('authToken');
    sessionStorage.removeItem('authToken');
  }

  public getClient(): AxiosInstance {
    return this.client;
  }
}

export const apiClient = new ApiClient();
export default apiClient.getClient();
