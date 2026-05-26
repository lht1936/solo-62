import { Package, Upload, ArrowRight } from "lucide-react";

interface DropZoneProps {
  isDragOver: boolean;
  isScanning: boolean;
  scanState: string;
  getDragDropProps: () => Record<string, unknown>;
  onDemoClick: () => void;
}

export const DropZone = ({
  isDragOver,
  isScanning,
  scanState,
  getDragDropProps,
  onDemoClick,
}: DropZoneProps) => {
  return (
    <div
      {...(getDragDropProps() as React.HTMLAttributes<HTMLDivElement>)}
      className={`
        relative flex flex-col items-center justify-center
        min-h-[280px] p-8 rounded-lg border-2
        transition-all duration-300 ease-out
        ${isDragOver
          ? "border-accent bg-accent-muted scale-[1.01]"
          : "border-dashed border-bg-border bg-bg-card hover:border-bg-hover"
        }
        ${isScanning ? "cursor-wait" : "cursor-pointer"}
      `}
    >
      <div
        className={`
          absolute inset-0 rounded-lg overflow-hidden
          ${isDragOver ? "opacity-100" : "opacity-0"}
          transition-opacity duration-300
          pointer-events-none
        `}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent" />
      </div>

      <div className="relative z-10 flex flex-col items-center text-center">
        <div
          className={`
            w-20 h-20 mb-6 rounded-xl
            flex items-center justify-center
            bg-bg-hover border border-bg-border
            transition-all duration-300
            ${isDragOver ? "bg-accent-muted border-accent scale-110" : ""}
          `}
        >
          {isScanning ? (
            <div className="relative">
              <Package className="w-10 h-10 text-accent animate-pulse" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-12 h-12 border-2 border-accent/30 border-t-accent rounded-full animate-spin" />
              </div>
            </div>
          ) : (
            <Upload
              className={`w-10 h-10 transition-transform duration-300 ${
                isDragOver ? "text-accent -translate-y-1" : "text-text-muted"
              }`}
            />
          )}
        </div>

        <h3 className="text-xl font-semibold text-text mb-2">
          {scanState === "parsing"
            ? "正在解析应用信息..."
            : scanState === "scanning"
            ? "正在扫描关联文件..."
            : isDragOver
            ? "释放以开始扫描"
            : "拖入 App 开始扫描"}
        </h3>

        <p className="text-text-muted text-sm mb-6 max-w-md">
          将 .app 应用程序拖放到此处，自动扫描
          <br />
          ~/Library 下的关联残留文件
        </p>

        <div className="flex items-center gap-3">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDemoClick();
            }}
            disabled={isScanning}
            className="
              group flex items-center gap-2 px-5 py-2.5
              bg-bg-hover border border-bg-border rounded
              text-text text-sm font-medium
              hover:bg-accent hover:border-accent hover:text-bg
              disabled:opacity-50 disabled:cursor-not-allowed
              transition-all duration-200
            "
          >
            <span>尝试演示数据</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>

        <div className="mt-8 flex items-center gap-2 text-xs text-text-dim">
          <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
          <span>支持 Application Support / Caches / Preferences / LaunchAgents</span>
        </div>
      </div>
    </div>
  );
};
