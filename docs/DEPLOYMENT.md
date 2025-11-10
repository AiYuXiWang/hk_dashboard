# 部署指南

## 目录

1. [开发环境部署](#开发环境部署)
2. [生产环境部署](#生产环境部署)
3. [Docker部署](#docker部署)
4. [CI/CD集成](#cicd集成)
5. [监控和日志](#监控和日志)

## 开发环境部署

### 系统要求

- Node.js 14.0+
- npm 6.0+ 或 yarn 1.22+
- Git
- 4GB内存最少

### 安装步骤

```bash
# 1. 克隆仓库
git clone <repository-url>
cd metro-hvac-energy-cockpit

# 2. 安装依赖
npm install

# 3. 配置环境变量
cp .env.example .env
# 编辑 .env 文件，设置本地API地址
# REACT_APP_API_URL=http://localhost:8080/api

# 4. 启动开发服务器
npm run dev

# 5. 打开浏览器
# 访问 http://localhost:3000
```

### 开发工具

```bash
# 代码检查
npm run lint

# 类型检查
npm run type-check

# 运行测试
npm run test

# 构建生产版本预览
npm run build
npm start  # 使用serve包
```

## 生产环境部署

### 前置条件

- 已配置API服务器地址
- SSL证书已准备（HTTPS）
- 服务器配置：4核8GB内存最少
- 操作系统：Ubuntu 20.04 LTS 或 CentOS 8+

### 部署步骤

#### 1. 构建应用

```bash
# 设置生产环境变量
export REACT_APP_API_URL=https://api.your-domain.com/api
export REACT_APP_LOG_LEVEL=warn
export NODE_ENV=production

# 构建
npm run build

# 输出目录: build/
```

#### 2. 选择Web服务器

**方案A：使用Nginx**

```nginx
# /etc/nginx/sites-available/metro-energy

upstream api_backend {
    server your-api-server:8080;
}

server {
    listen 443 ssl http2;
    server_name energy.your-domain.com;

    ssl_certificate /path/to/cert.pem;
    ssl_certificate_key /path/to/key.pem;
    ssl_protocols TLSv1.2 TLSv1.3;

    # 静态文件缓存
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
        root /var/www/metro-energy/build;
        expires 1y;
        add_header Cache-Control "public, immutable";
        access_log off;
    }

    # API代理
    location /api {
        proxy_pass http://api_backend;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    # SPA路由处理
    location / {
        root /var/www/metro-energy/build;
        try_files $uri /index.html;
    }

    # 健康检查
    location /health {
        access_log off;
        return 200 "healthy\n";
    }
}

# HTTP重定向到HTTPS
server {
    listen 80;
    server_name energy.your-domain.com;
    return 301 https://$server_name$request_uri;
}
```

启用配置：
```bash
sudo ln -s /etc/nginx/sites-available/metro-energy /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

**方案B：使用Apache**

```apache
# /etc/apache2/sites-available/metro-energy.conf

<VirtualHost *:443>
    ServerName energy.your-domain.com
    
    SSLEngine on
    SSLCertificateFile /path/to/cert.pem
    SSLCertificateKeyFile /path/to/key.pem
    
    DocumentRoot /var/www/metro-energy/build
    
    # 启用模块
    <IfModule mod_rewrite.c>
        RewriteEngine On
        RewriteBase /
        RewriteRule ^index\.html$ - [L]
        RewriteCond %{REQUEST_FILENAME} !-f
        RewriteCond %{REQUEST_FILENAME} !-d
        RewriteRule . /index.html [L]
    </IfModule>
    
    # 缓存策略
    <FilesMatch "\.(jpg|jpeg|png|gif|ico|css|js|svg|woff|woff2)$">
        Header set Cache-Control "max-age=31536000, public"
    </FilesMatch>
    
    # API代理
    <Location /api>
        ProxyPreserveHost On
        ProxyPass http://api-backend:8080/api
        ProxyPassReverse http://api-backend:8080/api
    </Location>
    
    <Directory /var/www/metro-energy/build>
        Options Indexes FollowSymLinks
        AllowOverride All
        Require all granted
    </Directory>
</VirtualHost>

# HTTP重定向
<VirtualHost *:80>
    ServerName energy.your-domain.com
    Redirect permanent / https://energy.your-domain.com/
</VirtualHost>
```

启用配置：
```bash
sudo a2ensite metro-energy
sudo a2enmod rewrite
sudo a2enmod proxy
sudo apache2ctl configtest
sudo systemctl restart apache2
```

**方案C：使用Node.js + Express**

```javascript
// server.js
const express = require('express');
const path = require('path');
const compression = require('compression');

const app = express();

// 压缩响应
app.use(compression());

// 静态文件
app.use(express.static(path.join(__dirname, 'build'), {
  maxAge: '1y',
  etag: false,
  index: false
}));

// API代理
app.use('/api', require('http-proxy-middleware').createProxyMiddleware({
  target: process.env.API_URL || 'http://localhost:8080',
  changeOrigin: true
}));

// SPA路由处理
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'build', 'index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
```

启动服务：
```bash
npm install express compression http-proxy-middleware
node server.js
```

#### 3. 配置PM2（守护进程）

```bash
npm install -g pm2

# 创建pm2配置文件
cat > ecosystem.config.js << 'EOF'
module.exports = {
  apps: [{
    name: 'metro-energy',
    script: './server.js',
    instances: 'max',
    exec_mode: 'cluster',
    env: {
      NODE_ENV: 'production',
      REACT_APP_API_URL: 'https://api.your-domain.com/api',
      PORT: 3000
    },
    error_file: './logs/error.log',
    out_file: './logs/out.log',
    log_file: './logs/combined.log',
    time_format: 'YYYY-MM-DD HH:mm:ss Z'
  }]
};
EOF

# 启动服务
pm2 start ecosystem.config.js

# 查看状态
pm2 status

# 查看日志
pm2 logs metro-energy

# 设置开机自启
pm2 startup
pm2 save
```

### 4. 配置CDN加速（可选）

```bash
# 将build文件夹上传到CDN
# 更新REACT_APP_CDN_URL环境变量

export REACT_APP_CDN_URL=https://cdn.your-domain.com/metro-energy

# 重新构建
npm run build
```

## Docker部署

### 创建Dockerfile

```dockerfile
# 多阶段构建

# 阶段1：构建
FROM node:18-alpine as builder

WORKDIR /app

COPY package*.json ./

RUN npm ci

COPY . .

ARG REACT_APP_API_URL=http://localhost:8080/api
ENV REACT_APP_API_URL=$REACT_APP_API_URL
ENV NODE_ENV=production

RUN npm run build

# 阶段2：运行
FROM node:18-alpine

WORKDIR /app

RUN npm install -g serve

COPY --from=builder /app/build ./build

ENV NODE_ENV=production
EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=10s --start-period=5s --retries=3 \
  CMD node -e "require('http').get('http://localhost:3000/health', (r) => {if (r.statusCode !== 200) throw new Error(r.statusCode)})"

CMD ["serve", "-s", "build", "-l", "3000"]
```

### 创建docker-compose.yml

```yaml
version: '3.8'

services:
  metro-energy:
    build:
      context: .
      dockerfile: Dockerfile
      args:
        REACT_APP_API_URL: ${API_URL:-http://localhost:8080/api}
    container_name: metro-energy-cockpit
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - REACT_APP_API_URL=${API_URL:-http://localhost:8080/api}
      - REACT_APP_LOG_LEVEL=info
    restart: always
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:3000/health"]
      interval: 30s
      timeout: 10s
      retries: 3
      start_period: 5s
    networks:
      - metro-network
    depends_on:
      - api-server

  api-server:
    image: your-api-image:latest
    container_name: metro-api
    ports:
      - "8080:8080"
    environment:
      - DB_HOST=postgres
      - DB_PORT=5432
      - DB_NAME=metro_energy
    networks:
      - metro-network
    depends_on:
      - postgres

  postgres:
    image: postgres:15-alpine
    container_name: metro-postgres
    environment:
      - POSTGRES_DB=metro_energy
      - POSTGRES_USER=metro
      - POSTGRES_PASSWORD=${DB_PASSWORD}
    volumes:
      - postgres_data:/var/lib/postgresql/data
    networks:
      - metro-network

  nginx:
    image: nginx:alpine
    container_name: metro-nginx
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx.conf:/etc/nginx/nginx.conf:ro
      - ./certs:/etc/nginx/certs:ro
    networks:
      - metro-network
    depends_on:
      - metro-energy

volumes:
  postgres_data:

networks:
  metro-network:
    driver: bridge
```

### 启动Docker容器

```bash
# 构建镜像
docker build -t metro-energy:1.0.0 .

# 运行容器
docker run -d \
  --name metro-energy \
  -p 3000:3000 \
  -e REACT_APP_API_URL=https://api.your-domain.com/api \
  metro-energy:1.0.0

# 或使用docker-compose
docker-compose -f docker-compose.yml up -d

# 查看日志
docker logs -f metro-energy

# 停止容器
docker-compose down
```

## CI/CD集成

### GitHub Actions示例

```yaml
# .github/workflows/deploy.yml

name: Deploy

on:
  push:
    branches: [ main ]
  pull_request:
    branches: [ main ]

jobs:
  build:
    runs-on: ubuntu-latest

    strategy:
      matrix:
        node-version: [18.x]

    steps:
    - uses: actions/checkout@v3

    - name: Use Node.js ${{ matrix.node-version }}
      uses: actions/setup-node@v3
      with:
        node-version: ${{ matrix.node-version }}
        cache: 'npm'

    - name: Install dependencies
      run: npm ci

    - name: Lint
      run: npm run lint

    - name: Type check
      run: npm run type-check

    - name: Build
      run: npm run build
      env:
        REACT_APP_API_URL: ${{ secrets.API_URL }}

    - name: Upload to Artifact
      uses: actions/upload-artifact@v3
      with:
        name: build
        path: build

    - name: Deploy to Server
      if: github.ref == 'refs/heads/main'
      uses: appleboy/ssh-action@master
      with:
        host: ${{ secrets.HOST }}
        username: ${{ secrets.SSH_USER }}
        key: ${{ secrets.SSH_KEY }}
        script: |
          cd /var/www/metro-energy
          git pull origin main
          npm ci
          npm run build
          sudo systemctl restart metro-energy
```

### GitLab CI/CD示例

```yaml
# .gitlab-ci.yml

stages:
  - install
  - test
  - build
  - deploy

variables:
  NODE_VERSION: "18"
  DOCKER_DRIVER: overlay2

before_script:
  - node --version
  - npm --version

install:
  stage: install
  image: node:18-alpine
  script:
    - npm ci
  cache:
    paths:
      - node_modules/

lint:
  stage: test
  image: node:18-alpine
  script:
    - npm run lint
  dependencies:
    - install

type-check:
  stage: test
  image: node:18-alpine
  script:
    - npm run type-check
  dependencies:
    - install

build:
  stage: build
  image: node:18-alpine
  script:
    - npm run build
  artifacts:
    paths:
      - build/
  dependencies:
    - install

deploy:production:
  stage: deploy
  image: alpine:latest
  script:
    - apk add openssh-client
    - eval $(ssh-agent -s)
    - ssh-add <(echo "$DEPLOY_KEY")
    - ssh-keyscan -H "$DEPLOY_HOST" >> ~/.ssh/known_hosts
    - scp -r build/* deploy@$DEPLOY_HOST:/var/www/metro-energy/
    - ssh deploy@$DEPLOY_HOST 'sudo systemctl restart metro-energy'
  only:
    - main
  environment:
    name: production
    url: https://energy.your-domain.com
```

## 监控和日志

### 应用监控

```bash
# 安装监控工具
npm install pm2-monitor
pm2 monitor

# 使用New Relic
npm install newrelic

# 在应用启动前加载
# node -r newrelic server.js
```

### 日志管理

```bash
# 创建日志目录
mkdir -p logs

# 配置日志轮转
cat > /etc/logrotate.d/metro-energy << 'EOF'
/var/www/metro-energy/logs/*.log {
    daily
    missingok
    rotate 30
    compress
    delaycompress
    notifempty
    create 0640 www-data www-data
    sharedscripts
}
EOF
```

### 性能优化

```bash
# 启用Gzip压缩（Nginx）
gzip on;
gzip_types text/plain text/css text/javascript application/json;

# 启用缓存
add_header Cache-Control "public, max-age=31536000, immutable";

# 启用HTTP/2
http2 on;

# 启用BROTLI压缩（可选）
brotli on;
brotli_types text/plain text/css text/javascript application/json;
```

## 故障排除

### 常见问题

**问题1：应用无法启动**
```bash
# 检查端口占用
lsof -i :3000

# 检查权限
ls -la /var/www/metro-energy/

# 查看PM2日志
pm2 logs metro-energy --err
```

**问题2：API连接失败**
```bash
# 测试连接
curl -v https://api.your-domain.com/api/stations

# 检查防火墙
sudo ufw status
sudo ufw allow 3000/tcp

# 检查API服务
systemctl status your-api-service
```

**问题3：性能缓慢**
```bash
# 分析内存使用
pm2 monit

# 启用HTTP/2和Gzip
# 参考Nginx配置

# 增加Node.js堆大小
NODE_OPTIONS=--max-old-space-size=4096 npm start
```

## 安全检查清单

- [ ] 更新所有依赖包
- [ ] 配置HTTPS/SSL证书
- [ ] 设置安全HTTP头
- [ ] 启用CORS仅限受信任域名
- [ ] 隐藏服务器版本信息
- [ ] 定期备份数据
- [ ] 配置监控和告警
- [ ] 实施访问控制
- [ ] 定期安全审计
- [ ] 准备应急预案

---

**版本**：1.0.0  
**最后更新**：2024年
