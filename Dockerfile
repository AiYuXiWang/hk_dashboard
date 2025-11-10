# 多阶段构建 - 地铁HVAC能源驾驶舱

# 第一阶段：依赖安装和构建
FROM node:18-alpine as builder

WORKDIR /app

# 复制package文件
COPY package*.json ./

# 安装依赖
RUN npm ci

# 复制源代码
COPY . .

# 构建参数
ARG REACT_APP_API_URL=http://localhost:8080/api
ENV REACT_APP_API_URL=$REACT_APP_API_URL
ENV NODE_ENV=production

# 构建应用
RUN npm run build

# 第二阶段：生产镜像
FROM node:18-alpine

WORKDIR /app

# 安装serve服务器
RUN npm install -g serve

# 从构建阶段复制构建产物
COPY --from=builder /app/build ./build

# 环境变量
ENV NODE_ENV=production
EXPOSE 3000

# 健康检查
HEALTHCHECK --interval=30s --timeout=10s --start-period=5s --retries=3 \
  CMD node -e "require('http').get('http://localhost:3000/health', (r) => {if (r.statusCode !== 200) throw new Error(r.statusCode)})"

# 启动命令
CMD ["serve", "-s", "build", "-l", "3000"]
