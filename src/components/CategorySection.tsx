import { ChevronDown, ChevronRight, Loader2, Folder, CheckSquare, Square } from "lucide-react";
import type { ScanCategory, CategoryType } from "@/types";
import { formatFileSize } from "@/utils";
import { FileItemRow } from "./FileItemRow";

interface CategorySectionProps {
  categoryKey: CategoryType;
  category: ScanCategory;
  onToggleExpand: (category: CategoryType) => void;
  onToggleFile: (fileId: string, category: CategoryType) => void;
  onToggleAll: (category: CategoryType, checked: boolean) => void;
}

export const CategorySection = ({
  categoryKey,
  category,
  onToggleExpand,
  onToggleFile,
  onToggleAll,
}: CategorySectionProps) => {
  const checkedCount = category.files.filter((f) => f.checked && !f.deleted).length;
  const totalSize = category.files
    .filter((f) => !f.deleted)
    .reduce((sum, f) => sum + f.size, 0);
  const allChecked =
    category.files.length > 0 &&
    category.files.filter((f) => !f.deleted).every((f) => f.checked);
  const someChecked =
    category.files.length > 0 &&
    category.files.filter((f) => !f.deleted).some((f) => f.checked) &&
    !allChecked;

  const hasVisibleFiles = category.files.some((f) => !f.deleted);

  return (
    <div className="bg-bg-card border border-bg-border rounded-lg overflow-hidden">
      <div
        className="flex items-center justify-between px-4 py-3 cursor-pointer hover:bg-bg-hover/50 transition-colors"
        onClick={() => onToggleExpand(categoryKey)}
      >
        <div className="flex items-center gap-3">
          <button
            onClick={(e) => {
              e.stopPropagation();
              if (category.files.length > 0) {
                onToggleAll(categoryKey, !allChecked);
              }
            }}
            disabled={category.scanning || category.files.length === 0}
            className="flex-shrink-0 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {category.scanning ? (
              <Loader2 className="w-4 h-4 text-accent animate-spin" />
            ) : allChecked ? (
              <CheckSquare className="w-4 h-4 text-accent" />
            ) : someChecked ? (
              <CheckSquare className="w-4 h-4 text-accent opacity-60" />
            ) : (
              <Square className="w-4 h-4 text-text-dim" />
            )}
          </button>

          <Folder
            className={`w-4 h-4 ${
              category.scanning ? "text-accent animate-pulse" : "text-text-muted"
            }`}
          />

          <div className="flex items-center gap-2">
            <span className="font-medium text-text">{category.name}</span>
            {category.files.length > 0 && (
              <span className="text-xs px-1.5 py-0.5 bg-bg-hover rounded text-text-muted">
                {category.files.filter((f) => !f.deleted).length} 项
              </span>
            )}
          </div>

          {category.scanning && (
            <div className="flex items-center gap-2">
              <div className="w-24 h-1.5 bg-bg-hover rounded-full overflow-hidden">
                <div
                  className="h-full bg-accent transition-all duration-300 ease-out"
                  style={{ width: `${category.scanProgress}%` }}
                />
              </div>
              <span className="text-xs text-accent animate-pulse">扫描中...</span>
            </div>
          )}
        </div>

        <div className="flex items-center gap-4">
          {totalSize > 0 && (
            <span className="text-sm text-text-muted">
              {formatFileSize(totalSize)}
            </span>
          )}
          {checkedCount > 0 && (
            <span className="text-xs px-2 py-0.5 bg-accent-muted text-accent rounded">
              已选 {checkedCount}
            </span>
          )}
          {category.expanded ? (
            <ChevronDown className="w-4 h-4 text-text-muted" />
          ) : (
            <ChevronRight className="w-4 h-4 text-text-muted" />
          )}
        </div>
      </div>

      <div
        className={`
          overflow-hidden transition-all duration-300 ease-in-out
          ${category.expanded && hasVisibleFiles ? "max-h-[600px]" : "max-h-0"}
        `}
      >
        <div className="border-t border-bg-border">
          {category.files
            .filter((f) => !f.deleted)
            .map((file) => (
              <FileItemRow
                key={file.id}
                file={file}
                categoryKey={categoryKey}
                onToggle={onToggleFile}
              />
            ))}
        </div>
      </div>

      {category.expanded &&
        !category.scanning &&
        category.files.filter((f) => !f.deleted).length === 0 && (
          <div className="border-t border-bg-border px-4 py-6 text-center text-text-dim text-sm">
            未找到关联文件
          </div>
        )}
    </div>
  );
};
