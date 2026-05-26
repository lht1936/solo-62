import type { AppInfo, FileItem, CategoryType } from "@/types";
import { generateId } from "./index";

const MOCK_APPS: AppInfo[] = [
  {
    name: "Chrome",
    icon: "🌐",
    version: "120.0.6099.216",
    bundleId: "com.google.Chrome",
    path: "/Applications/Google Chrome.app",
    size: 524288000,
  },
  {
    name: "Slack",
    icon: "💬",
    version: "4.36.140",
    bundleId: "com.tinyspeck.slackmacgap",
    path: "/Applications/Slack.app",
    size: 314572800,
  },
  {
    name: "Visual Studio Code",
    icon: "💻",
    version: "1.85.1",
    bundleId: "com.microsoft.VSCode",
    path: "/Applications/Visual Studio Code.app",
    size: 419430400,
  },
  {
    name: "Spotify",
    icon: "🎵",
    version: "1.2.26",
    bundleId: "com.spotify.client",
    path: "/Applications/Spotify.app",
    size: 272629760,
  },
  {
    name: "Discord",
    icon: "🎮",
    version: "0.0.271",
    bundleId: "com.hnc.Discord",
    path: "/Applications/Discord.app",
    size: 367001600,
  },
];

const generateMockFiles = (
  appName: string,
  bundleId: string,
  category: CategoryType
): FileItem[] => {
  const files: FileItem[] = [];
  const appNameLower = appName.toLowerCase().replace(/\s+/g, "-");
  const bundleParts = bundleId.split(".");
  const vendorName = bundleParts[1] || appNameLower;

  switch (category) {
    case "applicationSupport":
      files.push(
        {
          id: generateId(),
          name: appName,
          path: `~/Library/Application Support/${appName}`,
          size: Math.floor(Math.random() * 500000000) + 50000000,
          type: "directory",
          category,
          checked: true,
          exists: true,
        },
        {
          id: generateId(),
          name: `${vendorName}.${appNameLower}`,
          path: `~/Library/Application Support/${vendorName}.${appNameLower}`,
          size: Math.floor(Math.random() * 100000000) + 10000000,
          type: "directory",
          category,
          checked: true,
          exists: true,
        },
        {
          id: generateId(),
          name: `${bundleId}`,
          path: `~/Library/Application Support/${bundleId}`,
          size: Math.floor(Math.random() * 50000000) + 5000000,
          type: "directory",
          category,
          checked: true,
          exists: true,
        }
      );
      break;

    case "caches":
      files.push(
        {
          id: generateId(),
          name: bundleId,
          path: `~/Library/Caches/${bundleId}`,
          size: Math.floor(Math.random() * 200000000) + 20000000,
          type: "directory",
          category,
          checked: true,
          exists: true,
        },
        {
          id: generateId(),
          name: `${bundleId}.fsCachedData`,
          path: `~/Library/Caches/${bundleId}.fsCachedData`,
          size: Math.floor(Math.random() * 50000000) + 5000000,
          type: "directory",
          category,
          checked: true,
          exists: true,
        },
        {
          id: generateId(),
          name: `com.apple.nsurlsessiond/${bundleId}`,
          path: `~/Library/Caches/com.apple.nsurlsessiond/${bundleId}`,
          size: Math.floor(Math.random() * 10000000) + 1000000,
          type: "file",
          category,
          checked: true,
          exists: true,
        }
      );
      break;

    case "preferences":
      files.push(
        {
          id: generateId(),
          name: `${bundleId}.plist`,
          path: `~/Library/Preferences/${bundleId}.plist`,
          size: Math.floor(Math.random() * 50000) + 5000,
          type: "file",
          category,
          checked: true,
          exists: true,
        },
        {
          id: generateId(),
          name: `${bundleId}.helper.plist`,
          path: `~/Library/Preferences/${bundleId}.helper.plist`,
          size: Math.floor(Math.random() * 10000) + 1000,
          type: "file",
          category,
          checked: true,
          exists: true,
        }
      );
      break;

    case "launchAgents":
      if (Math.random() > 0.5) {
        files.push({
          id: generateId(),
          name: `${bundleId}.helper.plist`,
          path: `~/Library/LaunchAgents/${bundleId}.helper.plist`,
          size: Math.floor(Math.random() * 5000) + 500,
          type: "file",
          category,
          checked: true,
          exists: true,
        });
      }
      break;
  }

  return files;
};

export const getRandomMockApp = (): AppInfo => {
  return MOCK_APPS[Math.floor(Math.random() * MOCK_APPS.length)];
};

export const getMockAppByName = (name: string): AppInfo => {
  const matched = MOCK_APPS.find(
    (app) => app.name.toLowerCase() === name.toLowerCase()
  );
  if (matched) return matched;

  return {
    name,
    icon: "📦",
    version: "1.0.0",
    bundleId: `com.example.${name.toLowerCase().replace(/\s+/g, "")}`,
    path: `/Applications/${name}.app`,
    size: Math.floor(Math.random() * 500000000) + 100000000,
  };
};

export const scanMockFiles = (
  appInfo: AppInfo,
  category: CategoryType
): Promise<FileItem[]> => {
  return new Promise((resolve) => {
    const delay = 800 + Math.random() * 1200;
    setTimeout(() => {
      resolve(generateMockFiles(appInfo.name, appInfo.bundleId, category));
    }, delay);
  });
};

export const simulateDeleteFile = (
  fileItem: FileItem
): Promise<{ success: boolean; error?: string }> => {
  return new Promise((resolve) => {
    const delay = 300 + Math.random() * 500;
    setTimeout(() => {
      const success = Math.random() > 0.05;
      resolve({
        success,
        error: success ? undefined : "Permission denied",
      });
    }, delay);
  });
};

export const parseMockAppInfo = (fileName: string): AppInfo => {
  const cleanName = fileName.replace(/\.app$/i, "").trim();
  return getMockAppByName(cleanName);
};
