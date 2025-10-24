# 数据血缘运营看板 (Vue3 + Element Plus)

这是一个基于 Vue3 和 Element Plus 构建的数据血缘运营看板，用于管理和监控数据血缘关系。

## 功能特性

### 📊 数据统计
- **表统计**: 显示总数据量、含血缘数据量和血缘占比
- **字段统计**: 显示字段级别的血缘统计信息
- **来源分布**: 饼图展示不同数据源的分布情况
- **AA架构筛选**: 支持按不同架构层级筛选数据

### 📋 数据管理
- **数据表管理**: 查看、筛选、搜索数据表信息
- **API管理**: 管理API接口的血缘关系
- **任务管理**: 监控数据处理任务的血缘状态
- **批量操作**: 支持批量查看字段血缘

### 🔍 血缘查看
- **血缘预览**: 可视化展示表的一跳血缘关系
- **字段血缘**: 查看字段级别的血缘详情
- **解析信息**: 显示数据解析的详细信息

### 🎨 界面特性
- **响应式设计**: 适配桌面端和移动端
- **现代化UI**: 基于 Element Plus 的美观界面
- **深色主题**: 支持深色模式
- **交互友好**: 丰富的交互反馈和动画效果

## 技术栈

- **前端框架**: Vue 3 (Composition API)
- **UI组件库**: Element Plus
- **状态管理**: Pinia
- **路由管理**: Vue Router
- **图表库**: ECharts + Vue-ECharts
- **构建工具**: Vite
- **开发语言**: TypeScript
- **样式预处理**: Sass

## 项目结构

```
src/
├── components/          # 组件目录
│   ├── AAArchitectureFilter.vue    # AA架构筛选组件
│   ├── ApiTab.vue                  # API标签页
│   ├── DataFilters.vue             # 数据筛选组件
│   ├── DataTable.vue               # 数据表格组件
│   ├── FieldLineageDialog.vue      # 字段血缘对话框
│   ├── LineagePreviewDialog.vue    # 血缘预览对话框
│   ├── ParseInfoDialog.vue         # 解析信息对话框
│   ├── SimpleStats.vue             # 简单统计组件
│   ├── SourceDistribution.vue      # 来源分布图表
│   ├── StatsCards.vue              # 统计卡片组件
│   └── TasksTab.vue                # 任务标签页
├── stores/              # 状态管理
│   └── aaArchitecture.ts           # AA架构状态
├── styles/              # 样式文件
│   └── index.scss                  # 全局样式
├── views/               # 页面组件
│   └── Dashboard.vue               # 主仪表板
├── router/              # 路由配置
│   └── index.ts
├── App.vue              # 根组件
└── main.ts              # 入口文件
```

## 快速开始

### 环境要求
- Node.js >= 16.0.0
- npm >= 7.0.0 或 pnpm >= 6.0.0

### 安装依赖
```bash
# 使用 npm
npm install

# 或使用 pnpm
pnpm install
```

### 开发运行
```bash
# 启动开发服务器
npm run dev

# 或使用 pnpm
pnpm dev
```

### 构建部署
```bash
# 构建生产版本
npm run build

# 预览构建结果
npm run preview
```

## 主要组件说明

### StatsCards 统计卡片
显示表统计和字段统计的核心指标，支持按AA架构筛选。

### DataTable 数据表格
主要的数据展示组件，支持：
- 多选和批量操作
- 血缘预览和字段血缘查看
- 解析信息查看
- 分页和筛选

### SourceDistribution 来源分布
使用 ECharts 饼图展示不同数据源的分布情况。

### 对话框组件
- **LineagePreviewDialog**: 血缘关系可视化预览
- **FieldLineageDialog**: 字段级别血缘管理
- **ParseInfoDialog**: 数据解析信息详情

## 样式定制

项目使用 CSS 变量进行主题定制，主要变量包括：

```scss
:root {
  --el-color-primary: #3b82f6;      // 主色调
  --el-color-accent: #8b5cf6;       // 强调色
  --el-color-chart-1: #3b82f6;      // 图表颜色1
  --el-color-chart-2: #10b981;      // 图表颜色2
  // ... 更多颜色变量
}
```

## 浏览器支持

- Chrome >= 87
- Firefox >= 78
- Safari >= 14
- Edge >= 88

## 开发说明

### 代码规范
- 使用 TypeScript 进行类型检查
- 遵循 Vue 3 Composition API 最佳实践
- 使用 ESLint 进行代码质量检查

### 组件开发
- 所有组件都使用 `<script setup>` 语法
- 使用 `defineProps` 和 `defineEmits` 定义组件接口
- 样式使用 Scoped CSS 避免污染

### 状态管理
- 使用 Pinia 进行状态管理
- 按功能模块划分 store
- 使用 `storeToRefs` 解构响应式状态

## 许可证

MIT License

## 贡献指南

1. Fork 本仓库
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 打开 Pull Request

## 联系方式

如有问题或建议，请通过以下方式联系：
- 提交 Issue
- 发送邮件
- 项目讨论区
