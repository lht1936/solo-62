import { useEffect, useMemo } from "react";
import { Header } from "@/components/Header";
import { DropZone } from "@/components/DropZone";
import { AppInfoCard } from "@/components/AppInfoCard";
import { CategorySection } from "@/components/CategorySection";
import { ActionBar } from "@/components/ActionBar";
import { ConfirmModal } from "@/components/ConfirmModal";
import { useDragDrop } from "@/hooks/useDragDrop";
import { useScanner } from "@/hooks/useScanner";
import { CATEGORY_CONFIGS, CategoryType } from "@/types";
import { getRandomMockApp } from "@/utils/mockData";
import { useScannerStore } from "@/store/useScannerStore";

export default function Home() {
  const {
    scanState,
    appInfo,
    categories,
    deletionState,
    showConfirmModal,
    deletionProgress,
    deletionMessage,
    startScan,
    startDeletion,
    confirmDeletion,
    cancelDeletion,
    rescan,
    reset,
    getCheckedFiles,
    getCheckedCount,
    getCheckedSize,
    getTotalFiles,
    getTotalSize,
    toggleCategoryExpanded,
    toggleFileChecked,
    toggleAllInCategory,
    toggleAllFiles,
  } = useScanner();

  const setAppInfo = useScannerStore((state) => state.setAppInfo);
  const setScanState = useScannerStore((state) => state.setScanState);

  const { isDragOver, getDragDropProps } = useDragDrop({
    onAppDropped: () => {
      startScan();
    },
  });

  const handleDemoClick = () => {
    reset();
    setScanState("parsing");
    setTimeout(() => {
      const mockApp = getRandomMockApp();
      setAppInfo(mockApp);
      setScanState("scanning");
      startScan();
    }, 500);
  };

  useEffect(() => {
    if (scanState === "scanning" && appInfo) {
      const hasAnyFiles = Object.values(categories).some(
        (cat) => cat.files.length > 0
      );
      if (!hasAnyFiles) {
        startScan();
      }
    }
  }, [scanState, appInfo, categories, startScan]);

  const totalFiles = getTotalFiles();
  const totalSize = getTotalSize();
  const checkedCount = getCheckedCount();
  const checkedSize = getCheckedSize();
  const checkedFiles = getCheckedFiles();

  const allChecked = useMemo(() => {
    if (totalFiles === 0) return false;
    return checkedCount === totalFiles;
  }, [totalFiles, checkedCount]);

  const isScanning = scanState === "scanning" || scanState === "parsing";
  const isComplete = scanState === "complete";
  const isDeleting = deletionState === "deleting";
  const showResults = appInfo && (isScanning || isComplete);

  return (
    <div className="min-h-screen bg-bg">
      <Header />

      <main className="container mx-auto px-6 py-8">
        <div className="max-w-5xl mx-auto">
          {!showResults ? (
            <div className="mt-16">
              <DropZone
                isDragOver={isDragOver}
                isScanning={isScanning}
                scanState={scanState}
                getDragDropProps={getDragDropProps}
                onDemoClick={handleDemoClick}
              />
            </div>
          ) : (
            <div className="space-y-6">
              {appInfo && <AppInfoCard appInfo={appInfo} />}

              <div className="space-y-4">
                {CATEGORY_CONFIGS.map((config) => (
                  <CategorySection
                    key={config.key}
                    categoryKey={config.key as CategoryType}
                    category={categories[config.key as CategoryType]}
                    onToggleExpand={toggleCategoryExpanded}
                    onToggleFile={toggleFileChecked}
                    onToggleAll={toggleAllInCategory}
                  />
                ))}
              </div>

              <ActionBar
                totalFiles={totalFiles}
                totalSize={totalSize}
                checkedCount={checkedCount}
                checkedSize={checkedSize}
                allChecked={allChecked}
                isDeleting={isDeleting}
                isComplete={isComplete}
                deletionProgress={deletionProgress}
                deletionMessage={deletionMessage}
                onToggleAll={toggleAllFiles}
                onDelete={confirmDeletion}
                onRescan={rescan}
                onReset={reset}
              />
            </div>
          )}
        </div>
      </main>

      <ConfirmModal
        isOpen={showConfirmModal}
        checkedFiles={checkedFiles}
        checkedCount={checkedCount}
        checkedSize={checkedSize}
        onConfirm={startDeletion}
        onCancel={cancelDeletion}
      />
    </div>
  );
}
