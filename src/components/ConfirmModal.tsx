import { AlertTriangle, X, Trash2, FileWarning } from "lucide-react";
import { formatFileSize } from "@/utils";
import type { FileItem } from "@/types";
import { useMemo } from "react";

interface ConfirmModalProps {
  isOpen: boolean;
  checkedFiles: FileItem[];
  checkedCount: number;
  checkedSize: number;
  onConfirm: () => void;
  onCancel: () => void;
}

export const ConfirmModal = ({
  isOpen,
  checkedFiles,
  checkedCount,
  checkedSize,
  onConfirm,
  onCancel,
}: ConfirmModalProps) => {
  const previewFiles = useMemo(() => checkedFiles.slice(0, 5), [checkedFiles]);
  const hasMore = checkedFiles.length > 5;

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onCancel}
      />

      <div className="relative w-full max-w-lg bg-bg-card border border-bg-border rounded-lg shadow-2xl animate-in fade-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between px-6 py-4 border-b border-bg-border">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-danger-muted flex items-center justify-center">
              <AlertTriangle className="w-5 h-5 text-danger" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-text">确认删除</h3>
              <p className="text-sm text-text-muted">此操作不可撤销</p>
            </div>
          </div>
          <button
            onClick={onCancel}
            className="p-1.5 rounded hover:bg-bg-hover transition-colors"
          >
            <X className="w-5 h-5 text-text-muted" />
          </button>
        </div>

        <div className="p-6">
          <div className="mb-6 p-4 bg-bg rounded-lg border border-bg-border">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-text-muted">即将删除</span>
              <span className="text-sm font-mono text-danger">
                {checkedCount} 项 · {formatFileSize(checkedSize)}
              </span>
            </div>

            <div className="space-y-2 max-h-48 overflow-y-auto">
              {previewFiles.map((file) => (
                <div
                  key={file.id}
                  className="flex items-center gap-2 text-sm text-text"
                >
                  <FileWarning className="w-4 h-4 text-text-dim flex-shrink-0" />
                  <span className="truncate font-mono text-xs">{file.path}</span>
                </div>
              ))}
              {hasMore && (
                <div className="text-sm text-text-dim pl-6">
                  ...还有 {checkedFiles.length - 5} 项
                </div>
              )}
            </div>
          </div>

          <div className="p-4 bg-danger-muted/30 border border-danger/30 rounded-lg mb-6">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-danger flex-shrink-0 mt-0.5" />
              <div className="text-sm">
                <p className="text-danger font-medium mb-1">警告</p>
                <p className="text-text-muted">
                  删除后这些文件将无法恢复。请确保你已退出相关应用，并确认这些文件不再需要。
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-end gap-3">
            <button
              onClick={onCancel}
              className="px-5 py-2.5 bg-bg-hover border border-bg-border rounded text-text text-sm hover:bg-bg-hover/80 transition-colors"
            >
              取消
            </button>
            <button
              onClick={onConfirm}
              className="
                flex items-center gap-2 px-5 py-2.5
                bg-danger border border-danger rounded
                text-white font-medium text-sm
                hover:bg-danger/90 hover:border-danger/90
                transition-all duration-200
              "
            >
              <Trash2 className="w-4 h-4" />
              确认删除
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
