import { Trash2, Shield, Zap } from "lucide-react";

export const Header = () => {
  return (
    <header className="border-b border-bg-border bg-bg/80 backdrop-blur-sm sticky top-0 z-30">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-accent flex items-center justify-center">
              <Trash2 className="w-5 h-5 text-bg" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-text">AppCleaner Pro</h1>
              <p className="text-xs text-text-muted">彻底卸载，不留残留</p>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 text-sm text-text-muted">
              <Shield className="w-4 h-4 text-success" />
              <span>安全删除</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-text-muted">
              <Zap className="w-4 h-4 text-accent" />
              <span>深度扫描</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
