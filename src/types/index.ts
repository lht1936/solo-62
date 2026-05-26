export type CategoryType =
  | "applicationSupport"
  | "caches"
  | "preferences"
  | "launchAgents";

export interface AppInfo {
  name: string;
  icon: string;
  version: string;
  bundleId: string;
  path: string;
  size: number;
}

export interface FileItem {
  id: string;
  name: string;
  path: string;
  size: number;
  type: "file" | "directory";
  category: CategoryType;
  checked: boolean;
  exists: boolean;
  deleting?: boolean;
  deleted?: boolean;
  error?: string;
}

export interface ScanCategory {
  name: string;
  path: string;
  files: FileItem[];
  expanded: boolean;
  scanning: boolean;
  scanProgress: number;
}

export interface ScanResult {
  appInfo: AppInfo | null;
  categories: Record<CategoryType, ScanCategory>;
  totalFiles: number;
  totalSize: number;
  scanComplete: boolean;
  scanError: string | null;
}

export type ScanState = "idle" | "dragging" | "parsing" | "scanning" | "complete" | "error";

export type DeletionState = "idle" | "confirming" | "deleting" | "success" | "error";

export interface CategoryConfig {
  key: CategoryType;
  name: string;
  path: string;
  description: string;
}

export const CATEGORY_CONFIGS: CategoryConfig[] = [
  {
    key: "applicationSupport",
    name: "Application Support",
    path: "~/Library/Application Support",
    description: "应用数据文件、缓存数据库",
  },
  {
    key: "caches",
    name: "Caches",
    path: "~/Library/Caches",
    description: "临时缓存文件",
  },
  {
    key: "preferences",
    name: "Preferences",
    path: "~/Library/Preferences",
    description: "应用配置和偏好设置",
  },
  {
    key: "launchAgents",
    name: "LaunchAgents",
    path: "~/Library/LaunchAgents",
    description: "后台启动项和定时任务",
  },
];

export const createEmptyCategories = (): Record<CategoryType, ScanCategory> => {
  const categories = {} as Record<CategoryType, ScanCategory>;
  for (const config of CATEGORY_CONFIGS) {
    categories[config.key] = {
      name: config.name,
      path: config.path,
      files: [],
      expanded: true,
      scanning: false,
      scanProgress: 0,
    };
  }
  return categories;
};
