import { useCallback } from "react";
import { useScannerStore } from "@/store/useScannerStore";
import type { CategoryType, FileItem, AppInfo } from "@/types";
import { CATEGORY_CONFIGS } from "@/types";
import { scanMockFiles, simulateDeleteFile } from "@/utils/mockData";
import { delay } from "@/utils";

export const useScanner = () => {
  const {
    scanState,
    appInfo,
    categories,
    deletionState,
    showConfirmModal,
    deletionProgress,
    deletionMessage,
    setScanState,
    setDeletionState,
    setCategoryScanning,
    setCategoryProgress,
    setCategoryFiles,
    setFileDeleting,
    setFileDeleted,
    setShowConfirmModal,
    setDeletionProgress,
    setDeletionMessage,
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
  } = useScannerStore();

  const startScan = useCallback(async (appInfoToScan?: AppInfo) => {
    const currentAppInfo = appInfoToScan || useScannerStore.getState().appInfo;
    if (!currentAppInfo) return;

    setScanState("scanning");

    const categoryKeys = CATEGORY_CONFIGS.map((c) => c.key) as CategoryType[];

    for (let i = 0; i < categoryKeys.length; i++) {
      const category = categoryKeys[i];
      setCategoryScanning(category, true);
      setCategoryProgress(category, 0);

      for (let p = 20; p <= 100; p += 20) {
        await delay(150);
        setCategoryProgress(category, p);
      }

      const files = await scanMockFiles(currentAppInfo, category);
      setCategoryFiles(category, files);
    }

    const allScanned = categoryKeys.every(
      (key) => !useScannerStore.getState().categories[key].scanning
    );

    if (allScanned) {
      setScanState("complete");
    }
  }, [setScanState, setCategoryScanning, setCategoryProgress, setCategoryFiles]);

  const startDeletion = useCallback(async () => {
    const filesToDelete = getCheckedFiles();
    if (filesToDelete.length === 0) return;

    setDeletionState("deleting");
    setDeletionProgress(0);
    setShowConfirmModal(false);

    let successCount = 0;
    let errorCount = 0;

    for (let i = 0; i < filesToDelete.length; i++) {
      const file = filesToDelete[i];
      setFileDeleting(file.id, file.category, true);
      setDeletionMessage(`正在删除: ${file.name}`);

      const result = await simulateDeleteFile(file);
      setFileDeleted(file.id, file.category, result.success, result.error);

      if (result.success) {
        successCount++;
      } else {
        errorCount++;
      }

      const progress = Math.round(((i + 1) / filesToDelete.length) * 100);
      setDeletionProgress(progress);
    }

    setDeletionMessage(`完成: 成功删除 ${successCount} 项, 失败 ${errorCount} 项`);
    setDeletionState(errorCount > 0 ? "error" : "success");
  }, [
    getCheckedFiles,
    setDeletionState,
    setDeletionProgress,
    setDeletionMessage,
    setFileDeleting,
    setFileDeleted,
    setShowConfirmModal,
  ]);

  const confirmDeletion = useCallback(() => {
    setShowConfirmModal(true);
    setDeletionState("confirming");
  }, [setShowConfirmModal, setDeletionState]);

  const cancelDeletion = useCallback(() => {
    setShowConfirmModal(false);
    setDeletionState("idle");
  }, [setShowConfirmModal, setDeletionState]);

  const rescan = useCallback(async () => {
    const currentAppInfo = useScannerStore.getState().appInfo;
    if (!currentAppInfo) return;

    const categoryKeys = CATEGORY_CONFIGS.map((c) => c.key);
    for (const category of categoryKeys) {
      setCategoryFiles(category, []);
    }

    setDeletionState("idle");
    setDeletionProgress(0);
    setDeletionMessage("");

    await startScan();
  }, [setCategoryFiles, setDeletionState, setDeletionProgress, setDeletionMessage, startScan]);

  return {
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
  };
};
