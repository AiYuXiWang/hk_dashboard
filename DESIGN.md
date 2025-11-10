# 地铁环控节能系统能源驾驶舱 - 完整设计方案

## 📋 项目概述

本项目为地铁环控系统设计并实现了一个综合的能源驾驶舱（Energy Cockpit），用于实时监控和分析车站内HVAC（供暖、通风、空调）设备的能耗情况。系统通过可视化展示历史数据、进行同环比分析和分类分项占比统计，为能源管理和节能优化提供数据支持。

## 🎯 核心功能

### 1. 能耗信息面板
- **实时监控**：显示各HVAC设备的瞬时功率、能耗、效率等实时参数
- **多设备支持**：
  - ❄️ 冷机（Chiller）
  - 💧 冷冻水泵（Cooling Pump）
  - 💦 冷却水泵（Condenser Pump）
  - 🌊 冷却塔（Cooling Tower）
  - 💨 风机（Fan）
- **设备状态指示**：正常/警告/错误/离线状态实时显示
- **参数展示**：瞬时功率、能耗、效率、温度、流量等

### 2. 历史数据曲线分析
- **时间序列图表**：展示能耗随时间的变化趋势
- **多设备对比**：同时展示多个设备的能耗曲线
- **可交互图表**：支持悬停显示详细数据
- **灵活时间范围**：支持天、周、月、自定义时间范围选择

### 3. 同环比分析
- **年同比**：与去年同期能耗对比分析
- **月环比**：与上月能耗对比分析
- **变化率展示**：百分比变化及趋势箭头
- **多角度对比**：支持按设备类型分别对比

### 4. 分类分项占比分析
- **设备类型占比**：饼图展示各类型设备的能耗占比
- **主要耗能设备识别**：快速定位高耗能设备
- **趋势分析**：标记各项目的上升/下降/稳定趋势
- **百分比展示**：清晰显示各设备的能耗比例

### 5. 关键性能指标（KPI）
- **总能耗**：选定时间段内的总能耗（kWh）
- **峰值负荷**：最大瞬时功率（kW）
- **平均负荷**：平均瞬时功率（kW）
- **能效**：单位面积能耗（kWh/m²）
- **成本估算**：能源成本预估（¥）
- **CO2排放**：环保指标（kg）

## 🏗️ 系统架构

### 技术栈

```
前端层：
├─ React 18.2 - UI框架
├─ TypeScript - 类型安全
├─ Recharts - 数据可视化
├─ Zustand - 状态管理
└─ CSS Modules - 样式隔离

API层：
├─ Axios - HTTP客户端
├─ 重试机制 - 网络容错
└─ 拦截器 - 请求/响应处理

数据层：
├─ 类型定义系统
├─ API 服务模块
└─ Zustand 状态存储
```

### 项目结构

```
src/
├── api/                          # API服务层
│   ├── config.ts                # API配置和端点定义
│   ├── client.ts                # HTTP客户端及拦截器
│   ├── energy.ts                # 能耗数据API
│   ├── station.ts               # 车站数据API
│   ├── equipment.ts             # 设备数据API
│   └── analysis.ts              # 分析数据API
│
├── types/                        # TypeScript类型定义
│   ├── equipment.ts             # 设备相关类型
│   ├── station.ts               # 车站相关类型
│   └── api.ts                   # API通用类型
│
├── stores/                       # Zustand状态管理
│   ├── energy.ts                # 能源数据存储
│   └── station.ts               # 车站数据存储
│
├── components/                   # React组件
│   ├── KPI/                      # KPI卡片组件
│   ├── Charts/                   # 数据可视化组件
│   ├── EquipmentPanel/           # 设备信息面板
│   └── DatePicker/               # 日期选择器
│
├── utils/                        # 工具函数
│   ├── date.ts                  # 日期处理
│   ├── format.ts                # 数据格式化
│   └── equipment.ts             # 设备相关工具
│
├── pages/                        # 页面组件
│   └── EnergyCockpit.tsx         # 主驾驶舱页面
│
├── App.tsx                       # 应用主组件
├── App.css                       # 全局样式
└── index.tsx                     # 入口文件
```

## 🔄 数据流

### 1. 初始化流程
```
应用启动
  ↓
加载车站列表
  ↓
选择默认车站
  ↓
触发能源数据加载
```

### 2. 数据加载流程
```
用户选择时间范围
  ↓
触发API调用
  ↓
并行加载多个数据源
  ├─ 车站仪表板
  ├─ 实时能耗数据
  ├─ 能耗统计
  ├─ 分类分项占比
  ├─ 年同比数据
  └─ 月环比数据
  ↓
更新状态存储
  ↓
UI自动重新渲染
```

### 3. 实时更新
```
轮询或WebSocket
  ↓
获取最新设备数据
  ↓
更新能耗信息面板
  ↓
更新图表显示
```

## 📊 数据模型

### EquipmentType - 设备类型
```typescript
enum EquipmentType {
  CHILLER = 'chiller',              // 冷机
  COOLING_PUMP = 'cooling_pump',    // 冷冻水泵
  CONDENSER_PUMP = 'condenser_pump',// 冷却水泵
  COOLING_TOWER = 'cooling_tower',  // 冷却塔
  FAN = 'fan',                       // 风机
}
```

### Equipment - 设备信息
```typescript
{
  id: string;
  stationId: string;
  name: string;                    // 设备名称
  type: EquipmentType;             // 设备类型
  location: string;                // 设备位置
  model: string;                   // 设备型号
  ratedPower: number;              // 额定功率(kW)
  currentPower?: number;           // 当前功率(kW)
  status: 'normal' | 'warning' | 'error' | 'offline';
}
```

### EnergyConsumption - 能耗数据
```typescript
{
  equipmentId: string;
  equipmentName: string;
  equipmentType: EquipmentType;
  timestamp: string;               // 数据时间戳
  power: number;                   // 瞬时功率(kW)
  energy: number;                  // 能耗(kWh)
  efficiency?: number;             // 效率(%)
  temperature?: number;            // 温度(°C)
  flowRate?: number;               // 流量(L/s)
}
```

### EnergyStatistics - 能耗统计
```typescript
{
  period: {
    startDate: string;
    endDate: string;
  };
  total: number;                   // 总能耗
  average: number;                 // 平均能耗
  peak: number;                    // 峰值
  peakTime: string;                // 峰值出现时间
  minimum: number;                 // 最小值
  minimumTime: string;             // 最小值出现时间
  yearOnYear: {                    // 年同比
    currentYear: number;
    previousYear: number;
    changeRate: number;
  };
  monthOnMonth: {                  // 月环比
    currentMonth: number;
    previousMonth: number;
    changeRate: number;
  };
  categoryBreakdown: CategoryBreakdown[];
}
```

### CategoryBreakdown - 分类分项
```typescript
{
  category: string;                // 分类名称
  equipmentType: EquipmentType;    // 设备类型
  value: number;                   // 能耗值
  percentage: number;              // 占比百分比
  trend: 'up' | 'down' | 'stable'; // 趋势
}
```

## 🎨 UI设计

### 色彩方案
```
主色调：#1890ff (中国蓝)
辅助色：
  - 绿色: #52c41a (正常/增长)
  - 黄色: #faad14 (警告)
  - 红色: #f5222d (错误/上升)
  - 青色: #13c2c2 (信息)
  - 紫色: #722ed1 (其他)

背景色：#f5f5f5 (浅灰)
文字色：rgba(0, 0, 0, 0.85) (深黑)
边框色：#d9d9d9 (中灰)
```

### 布局设计
```
┌─────────────────────────────────────────────────────────┐
│  [标题] 地铁环控节能系统能源驾驶舱                      │
│  [控件] 车站选择 | 日期范围 | 刷新                      │
└─────────────────────────────────────────────────────────┘

┌──────────────┬──────────────┬──────────────┐
│   总能耗     │   峰值负荷   │   平均负荷   │
│  KPI卡片     │   KPI卡片    │   KPI卡片    │
└──────────────┴──────────────┴──────────────┘

┌──────────────┬──────────────┐
│  年同比      │   月环比     │
│  KPI卡片     │   KPI卡片    │
└──────────────┴──────────────┘

┌─────────────────────────────────────────────────────────┐
│  设备能耗实时信息面板                                  │
│  ┌────────────────┐ ┌────────────────┐ ┌────────────────┐
│  │   冷机01      │ │  冷冻水泵     │ │  冷却水泵     │
│  │  功率 45.2kW  │ │  功率 12.5kW  │ │  功率 15.8kW  │
│  └────────────────┘ └────────────────┘ └────────────────┘
└─────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│  能耗时间序列图表                                      │
│  [多条曲线展示各设备能耗变化]                          │
└─────────────────────────────────────────────────────────┘

┌────────────────────────────┬────────────────────────────┐
│  设备分类能耗占比          │   能耗对比分析             │
│  [饼图展示占比]            │   [柱状图对比]             │
└────────────────────────────┴────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│  能耗统计摘要                                          │
│  总能耗 | 平均能耗 | 峰值 | 最低值                    │
└─────────────────────────────────────────────────────────┘
```

## 🔌 API接口规范

### 请求格式
```typescript
GET /api/energy/real-time?stationId=xxx
GET /api/energy/historical?stationId=xxx&startDate=2024-01-01&endDate=2024-01-31
GET /api/energy/statistics?stationId=xxx&startDate=2024-01-01&endDate=2024-01-31
GET /api/analysis/breakdown?stationId=xxx&startDate=2024-01-01&endDate=2024-01-31
GET /api/analysis/comparison/year-on-year?stationId=xxx&currentDate=2024-01-31
GET /api/analysis/comparison/month-on-month?stationId=xxx&currentDate=2024-01-31
GET /api/stations
GET /api/stations/{id}
GET /api/stations/{id}/dashboard
```

### 响应格式
```json
{
  "code": 0,
  "message": "Success",
  "data": { ... },
  "timestamp": "2024-01-31T10:30:00Z"
}
```

## 🚀 部署指南

### 环境配置
```bash
# 设置API服务地址
export REACT_APP_API_URL=http://your-api-server:8080/api
```

### 构建生产版本
```bash
npm run build
```

### 启动开发服务器
```bash
npm run dev
```

## 📈 性能优化

1. **数据加载优化**
   - 并行加载多个API请求
   - 实现请求去抖动
   - 添加数据缓存机制

2. **渲染优化**
   - 使用React.memo减少不必要重新渲染
   - 图表采用虚拟滚动
   - 懒加载远程组件

3. **网络优化**
   - 实现重试机制
   - 请求超时设置
   - 使用CDN加速

## 🔒 安全措施

1. **认证授权**
   - JWT令牌支持
   - 自动令牌刷新
   - 退出登录清除令牌

2. **数据保护**
   - HTTPS加密传输
   - XSS防护
   - CSRF防护

3. **错误处理**
   - 友好的错误提示
   - 日志记录
   - 错误恢复机制

## 📱 响应式设计

- **桌面版**：完整的网格布局，所有图表并排显示
- **平板版**：两列布局，图表自动调整
- **手机版**：单列布局，优化触摸交互

## 🔄 实时更新机制

### 推荐实现方案

1. **WebSocket推送**（推荐）
   - 建立WebSocket连接
   - 服务器推送最新数据
   - 自动重连机制

2. **定时轮询**
   - 每30秒轮询一次
   - 可配置轮询间隔
   - 支持暂停/恢复

## 📊 数据源接入

系统可通过以下方式获取能耗数据：

1. **直接API集成**
   - 连接地铁环控系统API
   - 获取实时传感器数据
   - 定期同步历史数据

2. **数据库查询**
   - 查询能耗数据库表
   - 支持复杂查询条件
   - 数据缓存优化

3. **消息队列**
   - 订阅Kafka/RabbitMQ
   - 实时处理设备数据
   - 支持数据流处理

## 🎓 使用示例

### 快速开始

```bash
# 1. 安装依赖
npm install

# 2. 配置API地址
export REACT_APP_API_URL=http://localhost:8080/api

# 3. 启动开发服务器
npm run dev

# 4. 打开浏览器
# http://localhost:3000
```

### 自定义配置

```typescript
// 修改 src/api/config.ts
export const API_BASE_URL = 'http://your-server/api';
export const REQUEST_TIMEOUT = 30000;
export const RETRY_ATTEMPTS = 3;
```

## 🐛 常见问题

**Q: 如何修改更新频率？**
A: 在EnergyCockpit.tsx中修改useEffect的依赖项，或添加setInterval进行定时刷新。

**Q: 如何扩展设备类型？**
A: 在EquipmentType enum中添加新类型，并在utils/equipment.ts中添加相应的标签和颜色映射。

**Q: 如何自定义图表样式？**
A: 修改对应组件中的Recharts配置，或编辑.module.css文件中的样式。

## 📝 维护和扩展

本系统设计采用模块化架构，易于扩展和维护：

- **添加新的设备类型**：仅需修改enum和配置文件
- **扩展API功能**：在api目录中添加新的服务模块
- **自定义UI组件**：创建新的组件文件并导入使用
- **集成新的分析功能**：添加新的分析API和展示组件

---

## 📞 技术支持

如有问题或建议，请提交Issue或联系技术团队。

---

**版本**：1.0.0  
**最后更新**：2024年  
**维护者**：HVAC能源管理团队
