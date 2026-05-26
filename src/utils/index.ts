export const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return "0 B";
  const k = 1024;
  const sizes = ["B", "KB", "MB", "GB", "TB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`;
};

export const generateId = (): string => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

export const getFileExtension = (filename: string): string => {
  const parts = filename.split(".");
  return parts.length > 1 ? parts[parts.length - 1].toLowerCase() : "";
};

export const isAppBundle = (name: string): boolean => {
  return name.toLowerCase().endsWith(".app");
};

export const extractAppName = (bundleName: string): string => {
  return bundleName.replace(/\.app$/i, "").trim();
};

export const normalizePath = (path: string): string => {
  return path.replace(/^~/, "~").replace(/\/+/g, "/");
};

export const matchesAppName = (
  fileName: string,
  appName: string,
  bundleId: string
): boolean => {
  const lowerFileName = fileName.toLowerCase();
  const lowerAppName = appName.toLowerCase();
  const lowerBundleId = bundleId.toLowerCase();

  if (lowerFileName.includes(lowerBundleId)) {
    return true;
  }

  const appNameVariations = [
    lowerAppName,
    lowerAppName.replace(/\s+/g, ""),
    lowerAppName.replace(/\s+/g, "-"),
    lowerAppName.replace(/\s+/g, "_"),
  ];

  return appNameVariations.some((variation) =>
    lowerFileName.includes(variation)
  );
};

export const delay = (ms: number): Promise<void> => {
  return new Promise((resolve) => setTimeout(resolve, ms));
};

export const formatPathDisplay = (path: string, maxLength: number = 60): string => {
  if (path.length <= maxLength) return path;
  const start = path.substring(0, maxLength / 2 - 2);
  const end = path.substring(path.length - maxLength / 2 + 2);
  return `${start}...${end}`;
};

export const copyToClipboard = async (text: string): Promise<boolean> => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
};

export const getFileNameFromPath = (path: string): string => {
  const parts = path.split("/");
  return parts[parts.length - 1] || path;
};

export const getDirectoryFromPath = (path: string): string => {
  const parts = path.split("/");
  parts.pop();
  return parts.join("/") || "/";
};
