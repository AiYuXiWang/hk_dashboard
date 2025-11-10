# 地铁环控节能系统能源驾驶舱

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Version](https://img.shields.io/badge/version-1.0.0-green.svg)
![React](https://img.shields.io/badge/react-18.2.0-blue.svg)
![TypeScript](https://img.shields.io/badge/typescript-5.0-blue.svg)

## 📱 项目简介

地铁环控节能系统能源驾驶舱是一个专为地铁车站HVAC系统设计的综合能源管理平台。通过实时监控和数据分析，帮助运营管理人员快速了解能源使用情况，发现节能机会，优化能源管理策略。

### 🎯 核心特性

✨ **实时能耗监控** - 五类HVAC设备的瞬时功率和能耗显示
📊 **历史数据分析** - 时间序列曲线展示，支持灵活时间范围选择
📈 **同环比分析** - 年同比和月环比数据对比
🥧 **分类占比分析** - 各设备类型能耗占比一览
🎨 **美观界面** - 响应式设计，适配各种屏幕尺寸
⚡ **高性能** - 优化的数据加载和渲染

## 🏗️ 系统架构

```
┌─────────────────────────────────────┐
│         React应用层                  │
│  ┌─────────────────────────────────┐ │
│  │      能源驾驶舱主页面            │ │
│  │  ┌───────────┐  ┌───────────┐  │ │
│  │  │KPI面板    │  │图表展示   │  │ │
│  │  └───────────┘  └───────────┘  │ │
│  │  ┌───────────┐  ┌───────────┐  │ │
│  │  │设备信息   │  │统计摘要   │  │ │
│  │  └───────────┘  └───────────┘  │ │
│  └─────────────────────────────────┘ │
└──────────────────┬──────────────────┘
                   │
┌──────────────────▼──────────────────┐
│       Zustand状态管理层             │
│  ┌──────────────┬──────────────┐   │
│  │ EnergyStore  │StationStore │   │
│  └──────────────┴──────────────┘   │
└──────────────────┬──────────────────┘
                   │
┌──────────────────▼──────────────────┐
│      API服务层 (Axios)             │
│  ├─ Energy API                      │
│  ├─ Station API                     │
│  ├─ Equipment API                   │
│  └─ Analysis API                    │
└──────────────────┬──────────────────┘
                   │
┌──────────────────▼──────────────────┐
│    地铁环控系统后端API服务           │
└─────────────────────────────────────┘
```

## 🚀 快速开始

### 前置要求

- Node.js >= 14
- npm >= 6.0 或 yarn >= 1.22

### 安装步骤

1. **克隆项目**
```bash
git clone <repository-url>
cd metro-hvac-energy-cockpit
```

2. **安装依赖**
```bash
npm install
# 或
yarn install
```

3. **配置环境变量**
```bash
# 创建 .env 文件
cat > .env << EOF
REACT_APP_API_URL=http://localhost:8080/api
REACT_APP_LOG_LEVEL=info
EOF
```

4. **启动开发服务器**
```bash
npm run dev
```

5. **打开浏览器**
访问 `http://localhost:3000`

## 📦 项目结构

```
metro-hvac-energy-cockpit/
├── public/
│   └── index.html              # HTML模板
│
├── src/
│   ├── api/                    # API服务层
│   │   ├── config.ts          # API配置
│   │   ├── client.ts          # HTTP客户端
│   │   ├── energy.ts          # 能耗API
│   │   ├── station.ts         # 车站API
│   │   ├── equipment.ts       # 设备API
│   │   └── analysis.ts        # 分析API
│   │
│   ├── types/                 # TypeScript类型定义
│   │   ├── equipment.ts
│   │   ├── station.ts
│   │   └── api.ts
│   │
│   ├── stores/                # Zustand状态存储
│   │   ├── energy.ts
│   │   └── station.ts
│   │
│   ├── components/            # React组件
│   │   ├── KPI/
│   │   ├── Charts/
│   │   ├── EquipmentPanel/
│   │   └── DatePicker/
│   │
│   ├── utils/                 # 工具函数
│   │   ├── date.ts
│   │   ├── format.ts
│   │   └── equipment.ts
│   │
│   ├── pages/
│   │   ├── EnergyCockpit.tsx  # 主页面
│   │   └── EnergyCockpit.module.css
│   │
│   ├── App.tsx
│   ├── App.css
│   └── index.tsx
│
├── package.json
├── tsconfig.json
├── DESIGN.md                  # 详细设计文档
├── README.md                  # 本文件
└── .gitignore
```

## 🔧 可用脚本

```bash
# 启动开发服务器
npm run dev

# 生成生产版本
npm run build

# 运行测试
npm run test

# 代码检查
npm run lint

# 类型检查
npm run type-check

# 清除构建文件
npm run clean
```

## 📊 功能模块详解

### 1. KPI面板
展示关键性能指标：
- 总能耗（kWh）
- 峰值负荷（kW）
- 平均负荷（kW）
- 能效（kWh/m²）
- 成本估算（¥）
- CO2排放（kg）

### 2. 能耗信息面板
实时显示各HVAC设备的能耗数据：
- **冷机**：中央冷源，冷却系统核心
- **冷冻水泵**：输送冷冻水到各个末端
- **冷却水泵**：输送冷却水到冷却塔
- **冷却塔**：散热设备
- **风机**：空气循环设备

### 3. 时间序列图表
展示一段时间内的能耗变化趋势：
- 支持多条曲线对比
- 交互式数据查询
- 自动聚合显示

### 4. 分类占比图表
以饼图形式展示各类设备的能耗占比：
- 快速识别主要耗能设备
- 百分比精确显示
- 支持点击钻取

### 5. 同环比对比
分析能耗变化趋势：
- 年同比：与去年同期对比
- 月环比：与上月对比
- 变化率计算

## 🎨 设计理念

### 颜色方案
- 🔵 主色：#1890ff (中国蓝)
- 🟢 正常：#52c41a (绿色)
- 🟡 警告：#faad14 (黄色)
- 🔴 错误：#f5222d (红色)
- 🔷 信息：#13c2c2 (青色)

### 布局特点
- 分层结构：标题→KPI→详情→图表
- 响应式网格：自适应不同屏幕
- 卡片式设计：信息高度聚合
- 清晰的视觉层级

## 🔌 API接口

### 基础配置
```
API_BASE_URL: http://localhost:8080/api
TIMEOUT: 30s
RETRY_ATTEMPTS: 3
```

### 主要端点

#### 车站管理
```
GET    /stations                     # 获取车站列表
GET    /stations/{id}                # 获取车站详情
GET    /stations/{id}/dashboard      # 获取仪表板数据
```

#### 能耗数据
```
GET    /energy/real-time             # 实时能耗数据
GET    /energy/historical            # 历史能耗数据
GET    /energy/statistics            # 能耗统计
```

#### 分析数据
```
GET    /analysis/breakdown           # 分类分项占比
GET    /analysis/comparison/year-on-year    # 年同比
GET    /analysis/comparison/month-on-month  # 月环比
GET    /analysis/trend               # 趋势分析
```

#### 设备管理
```
GET    /equipment                    # 获取设备列表
GET    /equipment/{id}               # 获取设备详情
GET    /equipment/{id}/energy        # 获取设备能耗
```

## 📱 响应式支持

| 设备 | 分辨率 | 布局 |
|------|--------|------|
| 手机 | <768px | 单列 |
| 平板 | 768-1200px | 双列 |
| 桌面 | >1200px | 三列+ |

## 🔒 安全特性

- ✅ JWT认证支持
- ✅ HTTPS加密
- ✅ XSS防护
- ✅ CSRF防护
- ✅ 自动令牌刷新
- ✅ 会话管理

## 📈 性能优化

- 📊 数据加载优化：并行请求 + 智能缓存
- 🚀 渲染优化：React.memo + 虚拟滚动
- 🌐 网络优化：请求去抖动 + 自动重试
- 💾 内存优化：及时数据清理 + 懒加载

## 🧪 测试

```bash
# 运行所有测试
npm run test

# 生成覆盖率报告
npm run test:coverage
```

## 🐛 故障排除

### 问题：API连接失败

**解决方案：**
1. 检查API服务地址是否正确
2. 确认网络连接
3. 查看浏览器控制台错误信息

### 问题：图表不显示

**解决方案：**
1. 确认数据已正确加载
2. 检查数据格式是否符合要求
3. 清除浏览器缓存

### 问题：样式混乱

**解决方案：**
1. 检查CSS Module是否正确导入
2. 清除node_modules重新安装
3. 重启开发服务器

## 📚 相关文档

- [详细设计文档](./DESIGN.md) - 完整的系统设计和架构说明
- [API文档](./docs/API.md) - API接口详细说明
- [部署指南](./docs/DEPLOYMENT.md) - 生产环境部署步骤

## 🤝 贡献指南

欢迎提交Issue和Pull Request！

## 📄 许可证

MIT License - 详见 [LICENSE](./LICENSE) 文件

## 👥 开发团队

- **产品**：HVAC能源管理团队
- **设计**：用户体验团队
- **开发**：前端开发团队

## 📞 联系方式

- 📧 Email: support@metro-energy.com
- 💬 微信: @metro_energy
- 📱 热线: 400-XXX-XXXX

---

**最后更新**：2024年  
**版本**：1.0.0  
**状态**：✅ 稳定版本
