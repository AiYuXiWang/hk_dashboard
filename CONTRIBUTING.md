# 贡献指南

感谢你对地铁环控节能系统能源驾驶舱项目的兴趣！我们欢迎所有形式的贡献。

## 📋 行为准则

本项目遵循 [Contributor Covenant Code of Conduct](CODE_OF_CONDUCT.md)。参与本项目即表示你同意遵守本准则。

## 🐛 报告Bug

提交Bug报告前，请先检查 [Issue列表](../../issues) 以确保没有重复。

### 提交Bug的步骤

1. **使用清晰的标题** - 例如："[Bug] 图表在移动设备上不显示"
2. **详细描述问题** - 包括症状、原因、预期行为
3. **提供代码示例** - 用最小化代码重现问题
4. **指定环境信息**：
   - 操作系统和版本
   - Node.js版本
   - npm版本
   - 浏览器版本
5. **附加截图或日志** - 如果可能，包括错误堆栈跟踪

### Bug报告模板

```markdown
**描述bug**
简洁地描述你遇到的问题。

**重现步骤**
重现该行为的步骤：
1. 打开车站选择...
2. 选择时间范围...
3. 点击图表...
4. 出现错误...

**预期行为**
你期望发生的情况。

**实际行为**
实际发生的情况。

**截图**
如果适用，添加截图以帮助解释问题。

**环境信息**
- 操作系统: [例如 Ubuntu 20.04]
- Node.js版本: [例如 18.0.0]
- npm版本: [例如 8.0.0]
- 浏览器: [例如 Chrome 120]

**额外上下文**
添加任何其他上下文。
```

## ✨ 提交功能请求

功能请求应该尽可能清楚和具体。

### 功能请求模板

```markdown
**是否与某个问题相关？**
链接到相关Issue（如果有）

**描述所需的功能**
清楚地描述你想要的功能。

**描述你考虑的替代解决方案**
列出你考虑过的其他选项或功能。

**额外上下文**
添加任何其他上下文或截图。
```

## 💻 提交代码

### 开发工作流程

1. **Fork 项目**
   ```bash
   git clone https://github.com/your-username/metro-hvac-energy-cockpit.git
   cd metro-hvac-energy-cockpit
   ```

2. **创建特性分支**
   ```bash
   git checkout -b feature/你的功能名
   ```

3. **安装依赖**
   ```bash
   npm install
   ```

4. **进行更改**
   - 编写代码时遵循项目代码风格
   - 添加/更新相关文档
   - 添加或更新测试用例

5. **提交更改**
   ```bash
   git add .
   git commit -m "feat: 添加新功能描述"
   ```

6. **推送到你的Fork**
   ```bash
   git push origin feature/你的功能名
   ```

7. **创建Pull Request**
   - 提供清晰的PR描述
   - 链接相关的Issue
   - 确保CI/CD通过

### 代码风格指南

#### TypeScript/React

```typescript
// ✅ 好的实践

// 1. 类型定义要完整
interface ComponentProps {
  title: string;
  value: number;
  unit?: string;
  onChange?: (value: number) => void;
}

// 2. 使用React.FC并定义属性
const MyComponent: React.FC<ComponentProps> = ({
  title,
  value,
  unit = 'kWh',
  onChange,
}) => {
  // 实现...
};

// 3. 使用const而不是let/var
const handleClick = () => {
  // ...
};

// 4. 使用解构赋值
const { data, error } = await fetchData();

// 5. 使用函数式组件和Hooks
const [count, setCount] = useState(0);

// 6. 避免any类型
// ❌ const data: any = ...
// ✅ const data: DataType = ...

// 7. 添加必要的JSDoc注释
/**
 * 计算能耗变化率
 * @param current - 当前能耗
 * @param previous - 前期能耗
 * @returns 变化率百分比
 */
function calculateChangeRate(current: number, previous: number): number {
  return (current - previous) / previous;
}
```

#### CSS/Styling

```css
/* ✅ 好的实践 */

/* 1. 使用BEM命名法 */
.card__header {
  /* ... */
}

.card__body {
  /* ... */
}

.card__body--active {
  /* ... */
}

/* 2. 使用CSS变量 */
:root {
  --color-primary: #1890ff;
  --color-success: #52c41a;
  --spacing-base: 8px;
}

.button {
  color: var(--color-primary);
  padding: calc(var(--spacing-base) * 2);
}

/* 3. 移动优先响应式设计 */
.grid {
  display: grid;
  grid-template-columns: 1fr;
}

@media (min-width: 768px) {
  .grid {
    grid-template-columns: 1fr 1fr;
  }
}

/* 4. 使用Flexbox/Grid替代Float */
.flex-container {
  display: flex;
  gap: 16px;
  align-items: center;
}

/* 5. 避免过度嵌套 */
/* ❌ .card > .header > .title > span { } */
/* ✅ .card__title { } */
```

### 提交消息规范

遵循 [Conventional Commits](https://www.conventionalcommits.org/):

```
<type>[optional scope]: <description>

[optional body]

[optional footer]
```

**类型（Type）**：
- `feat` - 新功能
- `fix` - 错误修复
- `docs` - 文档更新
- `style` - 代码风格（无功能改变）
- `refactor` - 代码重构
- `perf` - 性能优化
- `test` - 测试相关
- `chore` - 构建/依赖/工具更新

**示例**：
```
feat(dashboard): 添加实时能耗监控功能

- 实现WebSocket连接以获取实时数据
- 添加自动刷新机制
- 更新KPI面板显示

Closes #123
```

## 🧪 测试

### 运行测试

```bash
# 运行所有测试
npm run test

# 生成覆盖率报告
npm run test:coverage

# 监视模式
npm run test -- --watch
```

### 测试编写指南

```typescript
// ✅ 好的测试

import { render, screen, fireEvent } from '@testing-library/react';
import { KPICard } from '@/components/KPI/KPICard';

describe('KPICard', () => {
  // 测试基本渲染
  it('should render KPI card with title and value', () => {
    render(
      <KPICard
        title="总能耗"
        value={100}
        unit="kWh"
      />
    );

    expect(screen.getByText('总能耗')).toBeInTheDocument();
    expect(screen.getByText(/100/)).toBeInTheDocument();
  });

  // 测试交互
  it('should handle click event', () => {
    const handleClick = jest.fn();
    render(
      <KPICard
        title="总能耗"
        value={100}
        unit="kWh"
        onClick={handleClick}
      />
    );

    fireEvent.click(screen.getByText('总能耗').closest('div'));
    expect(handleClick).toHaveBeenCalled();
  });

  // 测试条件渲染
  it('should show change percentage when provided', () => {
    render(
      <KPICard
        title="总能耗"
        value={100}
        previousValue={80}
      />
    );

    expect(screen.getByText(/25%/)).toBeInTheDocument();
  });
});
```

## 📚 文档

### 更新文档

当你添加新功能时，请更新相关文档：

- 在 `README.md` 中更新功能列表
- 在 `DESIGN.md` 中描述架构变更
- 在 `docs/USAGE.md` 中添加使用示例
- 为新API添加JSDoc注释

### 文档风格指南

```markdown
# 标题使用H1

一个简洁的描述段落。

## 小标题使用H2

### 更具体的标题使用H3

**使用粗体突出重要概念**

- 使用列表组织信息
- 每项应该简洁明了
- 避免嵌套过深

#### 代码示例

代码块前后应有空行：

\`\`\`typescript
// 代码示例
const example = "示例代码";
\`\`\`

> 使用引用块突出重要信息或警告
```

## 🔍 代码审查

### 审查流程

1. 至少一个维护者进行审查
2. 所有CI/CD检查必须通过
3. 代码覆盖率不应下降
4. 遵循项目代码标准

### 审查反馈

我们致力于建立一个有帮助和包容的审查文化：

- ✅ 对代码提出建设性的反馈
- ✅ 解释你的建议为什么会改进代码
- ✅ 称赞好的实现方式
- ❌ 避免人身攻击
- ❌ 避免争论性的话题

## 🚀 发布流程

1. 更新版本号 (`package.json`)
2. 更新 `CHANGELOG.md`
3. 创建git标签 (`git tag v1.0.0`)
4. 推送标签 (`git push --tags`)
5. GitHub Actions自动构建和发布

## 📞 获取帮助

- 📧 Email: support@metro-energy.com
- 💬 讨论区: GitHub Discussions
- 🐛 Issue追踪: GitHub Issues
- 📖 文档: 查看项目文档

## 📄 许可证

通过贡献本项目，你同意你的贡献将根据项目的MIT许可证授权。

---

感谢你为改进地铁环控节能系统能源驾驶舱所做的贡献！🎉
