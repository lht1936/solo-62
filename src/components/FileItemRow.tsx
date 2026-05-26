import { CheckSquare, Square, File, Folder, Loader2, AlertCircle, CheckCircle } from "lucide-react";
import type { FileItem, CategoryType } from "@/types";
import { formatFileSize, formatPathDisplay } from "@/utils";

interface FileItemRowProps {
  file: FileItem;
  categoryKey: CategoryType;
  onToggle: (fileId: string, category: CategoryType) => void;
}

export const FileItemRow = ({ file, categoryKey, onToggle }: FileItemRowProps) => {
  return (
    <div
      className={`
        group flex items-center gap-3 px-4 py-2.5
        border-b border-bg-border last:border-b-0
        transition-all duration-200
        ${file.deleting ? "bg-accent-muted/30" : "hover:bg-bg-hover/30"}
        ${file.deleted ? "opacity-0 scale-95" : "opacity-100 scale-100"}
      `}
      style={{
        transition: "all 0.2s ease-out, opacity 0.3s ease-out, transform 0.3s ease-out",
      }}
    >
      <button
        onClick={() => onToggle(file.id, categoryKey)}
        disabled={file.deleting}
        className="flex-shrink-0 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {file.deleting ? (
          <Loader2 className="w-4 h-4 text-accent animate-spin" />
        ) : file.error ? (
          <AlertCircle className="w-4 h-4 text-danger" />
        ) : file.checked ? (
          <CheckSquare className="w-4 h-4 text-accent" />
        ) : (
          <Square className="w-4 h-4 text-text-dim group-hover:text-text-muted" />
        )}
      </button>

      {file.type === "directory" ? (
        <Folder className="w-4 h-4 text-text-muted flex-shrink-0" />
      ) : (
        <File className="w-4 h-4 text-text-dim flex-shrink-0" />
      )}

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span
            className={`text-sm truncate ${
              file.checked ? "text-text font-medium" : "text-text"
            }`}
            title={file.name}
          >
            {file.name}
          </span>
          {file.type === "directory" && (
            <span className="text-xs px-1.5 py-0.5 bg-bg-hover rounded text-text-dim">
              目录
            </span>
          )}
          {file.error && (
            <span className="text-xs text-danger" title={file.error}>
              删除失败
            </span>
          )}
          {file.deleted && !file.error && (
            <CheckCircle className="w-3.5 h-3.5 text-success" />
          )}
        </div>
        <div
          className="text-xs text-text-dim truncate font-mono"
          title={file.path}
        >
          {formatPathDisplay(file.path, 50)}
        </div>
      </div>

      <span className="flex-shrink-0 text-sm text-text-muted font-mono">
        {formatFileSize(file.size)}
      </span>
    </div>
  );
};
