import { Trash2, RotateCcw, CheckSquare, Square, Info } from "lucide-react";
import { formatFileSize } from "@/utils";

interface ActionBarProps {
  totalFiles: number;
  totalSize: number;
  checkedCount: number;
  checkedSize: number;
  allChecked: boolean;
  isDeleting: boolean;
  isComplete: boolean;
  deletionProgress: number;
  deletionMessage: string;
  onToggleAll: (checked: boolean) => void;
  onDelete: () => void;
  onRescan: () => void;
  onReset: () => void;
}

export const ActionBar = ({
  totalFiles,
  totalSize,
  checkedCount,
  checkedSize,
  allChecked,
  isDeleting,
  isComplete,
  deletionProgress,
  deletionMessage,
  onToggleAll,
  onDelete,
  onRescan,
  onReset,
}: ActionBarProps) => {
  const hasFiles = totalFiles > 0;
  const hasChecked = checkedCount > 0;

  return (
    <div className="sticky bottom-0 z-20 mt-6">
      <div className="bg-bg-card border border-bg-border rounded-lg p-4 shadow-xl shadow-black/20">
        {isDeleting && (
          <div className="mb-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-text-muted">{deletionMessage}</span>
              <span className="text-sm text-accent font-mono">{deletionProgress}%</span>
            </div>
            <div className="h-2 bg-bg-hover rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-accent to-accent-hover transition-all duration-300 ease-out"
                style={{ width: `${deletionProgress}%` }}
              />
            </div>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <Info className="w-4 h-4 text-text-dim" />
              <span className="text-sm text-text-muted">
                共 <span className="text-text font-medium">{totalFiles}</span> 项,
                总计 <span className="text-text font-medium">{formatFileSize(totalSize)}</span>
              </span>
            </div>

            {hasChecked && !isDeleting && (
              <div className="flex items-center gap-2 px-3 py-1 bg-accent-muted rounded">
                <span className="text-sm text-accent">
                  已选 <span className="font-medium">{checkedCount}</span> 项,
                  <span className="font-medium">{formatFileSize(checkedSize)}</span>
                </span>
              </div>
            )}
          </div>

          <div className="flex items-center gap-3">
            {hasFiles && !isDeleting && (
              <>
                <button
                  onClick={() => onToggleAll(!allChecked)}
                  className="flex items-center gap-2 px-4 py-2 bg-bg-hover border border-bg-border rounded text-text text-sm hover:bg-bg-hover/80 transition-colors"
                >
                  {allChecked ? (
                    <CheckSquare className="w-4 h-4 text-accent" />
                  ) : (
                    <Square className="w-4 h-4 text-text-muted" />
                  )}
                  {allChecked ? "取消全选" : "全选"}
                </button>

                <button
                  onClick={onRescan}
                  disabled={isDeleting}
                  className="flex items-center gap-2 px-4 py-2 bg-bg-hover border border-bg-border rounded text-text text-sm hover:bg-bg-hover/80 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <RotateCcw className="w-4 h-4" />
                  重新扫描
                </button>

                <button
                  onClick={onDelete}
                  disabled={!hasChecked || isDeleting}
                  className="
                    flex items-center gap-2 px-5 py-2
                    bg-accent border border-accent rounded
                    text-bg font-medium text-sm
                    hover:bg-accent-hover hover:border-accent-hover
                    disabled:opacity-50 disabled:cursor-not-allowed
                    transition-all duration-200
                  "
                >
                  <Trash2 className="w-4 h-4" />
                  删除选中
                </button>

                <button
                  onClick={onReset}
                  disabled={isDeleting}
                  className="px-4 py-2 text-text-muted text-sm hover:text-text disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  清除
                </button>
              </>
            )}

            {isDeleting && (
              <div className="flex items-center gap-2 px-4 py-2 bg-accent-muted rounded text-accent text-sm">
                <div className="w-4 h-4 border-2 border-accent/30 border-t-accent rounded-full animate-spin" />
                正在删除...
              </div>
            )}

            {isComplete && !isDeleting && (
              <button
                onClick={onReset}
                className="flex items-center gap-2 px-4 py-2 bg-bg-hover border border-bg-border rounded text-text text-sm hover:bg-bg-hover/80 transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                扫描新的 App
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
