## 1. 架构设计

```mermaid
graph TD
    A["前端界面层"] --> B["拖放交互模块"]
    A --> C["扫描引擎模块"]
    A --> D["文件管理模块"]
    A --> E["删除操作模块"]
    B --> F["App 信息解析器"]
    C --> G["目录扫描器"]
    D --> H["状态管理器"]
    E --> I["文件系统 API 封装"]
    G --> J["Application Support 扫描"]
    G --> K["Caches 扫描"]
    G --> L["Preferences 扫描"]
    G --> M["LaunchAgents 扫描"]
```

## 2. 技术描述

- 前端：React@18 + TypeScript + tailwindcss@3 + vite@5
- 状态管理：React useState/useReducer + Context API
- 文件系统：浏览器 File System Access API + 降级 Mock 数据
- 图标：Lucide React
- 初始化工具：pnpm create vite

## 3. 路由定义

| 路由 | 用途 |
|------|------|
| / | 主页面，包含拖放区、扫描结果、操作栏 |

## 4. 数据模型

### 4.1 核心类型定义

```typescript
interface AppInfo {
  name: string;
  icon: string;
  version: string;
  bundleId: string;
  path: string;
  size: number;
}

interface FileItem {
  id: string;
  name: string;
  path: string;
  size: number;
  type: 'file' | 'directory';
  category: 'applicationSupport' | 'caches' | 'preferences' | 'launchAgents';
  checked: boolean;
  exists: boolean;
}

interface ScanCategory {
  name: string;
  path: string;
  files: FileItem[];
  expanded: boolean;
  scanning: boolean;
}

interface ScanResult {
  appInfo: AppInfo;
  categories: Record<string, ScanCategory>;
  totalFiles: number;
  totalSize: number;
  scanComplete: boolean;
}
```

### 4.2 状态管理

- 使用 React Context 管理全局扫描状态
- useReducer 处理复杂的状态转换（扫描中、删除中、已完成）
- 本地变量维护临时选中状态

## 5. 核心模块设计

### 5.1 拖放交互模块 (useDragDrop hook)
- 监听 dragenter、dragover、dragleave、drop 事件
- 验证拖入文件类型为 .app 目录
- 解析 App 包信息（Info.plist）

### 5.2 扫描引擎模块 (useScanner hook)
- 基于 App 名称和 Bundle ID 生成候选路径
- 并发扫描四个目标目录
- 计算文件大小，支持递归目录
- 扫描进度回调

### 5.3 文件管理模块
- 全选/反选逻辑
- 按分类展开/折叠
- 实时统计选中文件数量和总大小
- 文件大小格式化工具函数

### 5.4 删除操作模块
- 确认弹窗逻辑
- 批量删除操作
- 删除进度跟踪
- 成功/失败状态处理

## 6. 关键实现说明

### 6.1 文件系统访问
- 优先使用 File System Access API 请求目录权限
- 无法获取权限时降级使用 Mock 数据演示功能
- 目录路径常量：
  - `~/Library/Application Support`
  - `~/Library/Caches`
  - `~/Library/Preferences`
  - `~/Library/LaunchAgents`

### 6.2 扫描匹配规则
- 精确匹配：Bundle ID 命名的文件/目录
- 模糊匹配：包含 App 名称的文件/目录
- 开发商匹配：包含开发商名称的目录

### 6.3 安全机制
- 删除前强制二次确认
- 显示完整路径供用户核对
- 核心系统目录列入黑名单保护
- 删除操作可追溯（日志记录）

## 7. 性能考虑

- 扫描使用 Web Worker 避免阻塞 UI
- 大目录扫描采用异步分块处理
- 文件列表采用虚拟滚动（超过 100 项时）
- 防抖处理选中状态更新
