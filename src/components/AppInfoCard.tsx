import { Copy, Folder, Hash, Package } from "lucide-react";
import type { AppInfo } from "@/types";
import { formatFileSize, copyToClipboard, formatPathDisplay } from "@/utils";
import { useState } from "react";

interface AppInfoCardProps {
  appInfo: AppInfo;
}

export const AppInfoCard = ({ appInfo }: AppInfoCardProps) => {
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const handleCopy = async (text: string, field: string) => {
    const success = await copyToClipboard(text);
    if (success) {
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    }
  };

  const infoItems = [
    {
      icon: <Hash className="w-4 h-4" />,
      label: "Bundle ID",
      value: appInfo.bundleId,
      field: "bundleId",
    },
    {
      icon: <Package className="w-4 h-4" />,
      label: "版本",
      value: appInfo.version,
      field: "version",
    },
    {
      icon: <Folder className="w-4 h-4" />,
      label: "路径",
      value: appInfo.path,
      field: "path",
      showCopy: true,
    },
  ];

  return (
    <div className="bg-bg-card border border-bg-border rounded-lg p-5">
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0 w-16 h-16 rounded-xl bg-bg-hover border border-bg-border flex items-center justify-center text-3xl">
          {appInfo.icon}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-1">
            <h2 className="text-xl font-semibold text-text truncate">
              {appInfo.name}
            </h2>
            <span className="text-sm text-text-muted">
              {formatFileSize(appInfo.size)}
            </span>
          </div>

          <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-3">
            {infoItems.map((item) => (
              <div
                key={item.field}
                className="group flex items-center gap-2 px-3 py-2 bg-bg rounded border border-bg-border"
              >
                <span className="text-text-dim flex-shrink-0">
                  {item.icon}
                </span>
                <div className="flex-1 min-w-0">
                  <div className="text-xs text-text-dim">{item.label}</div>
                  <div
                    className="text-sm text-text truncate font-mono"
                    title={item.value}
                  >
                    {item.field === "path"
                      ? formatPathDisplay(item.value, 30)
                      : item.value}
                  </div>
                </div>
                {item.showCopy && (
                  <button
                    onClick={() => handleCopy(item.value, item.field)}
                    className="flex-shrink-0 p-1 rounded hover:bg-bg-hover transition-colors"
                    title="复制路径"
                  >
                    <Copy
                      className={`w-3.5 h-3.5 transition-colors ${
                        copiedField === item.field
                          ? "text-success"
                          : "text-text-dim group-hover:text-text-muted"
                      }`}
                    />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
