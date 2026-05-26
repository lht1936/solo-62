import { useCallback, useRef, useState } from "react";
import { useScannerStore } from "@/store/useScannerStore";
import { isAppBundle, extractAppName } from "@/utils";
import { parseMockAppInfo } from "@/utils/mockData";

interface UseDragDropOptions {
  onAppDropped?: (appName: string) => void;
}

export const useDragDrop = (options: UseDragDropOptions = {}) => {
  const [isDragging, setIsDragging] = useState(false);
  const [isDragOver, setIsDragOver] = useState(false);
  const dragCounter = useRef(0);
  const { setScanState, setAppInfo, reset } = useScannerStore();

  const handleDragEnter = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    dragCounter.current++;
    setIsDragging(true);
    setIsDragOver(true);
    setScanState("dragging");
  }, [setScanState]);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    dragCounter.current--;
    if (dragCounter.current === 0) {
      setIsDragging(false);
      setIsDragOver(false);
      const currentState = useScannerStore.getState().scanState;
      if (currentState === "dragging") {
        setScanState("idle");
      }
    }
  }, [setScanState]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    e.dataTransfer.dropEffect = "copy";
  }, []);

  const handleDrop = useCallback(
    async (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      setIsDragging(false);
      setIsDragOver(false);
      dragCounter.current = 0;

      const files = Array.from(e.dataTransfer.files || []);
      const items = Array.from(e.dataTransfer.items || []);

      if (files.length === 0) {
        setScanState("idle");
        return;
      }

      const droppedFile = files[0];
      const fileName = droppedFile.name;

      if (!isAppBundle(fileName)) {
        alert("请拖入 .app 应用程序文件");
        setScanState("idle");
        return;
      }

      reset();
      setScanState("parsing");

      const appName = extractAppName(fileName);

      try {
        const appInfo = parseMockAppInfo(fileName);
        setAppInfo(appInfo);
        setScanState("scanning");
        options.onAppDropped?.(appName);
      } catch (error) {
        console.error("Failed to parse app info:", error);
        setScanState("error");
      }
    },
    [setScanState, setAppInfo, reset, options]
  );

  const getDragDropProps = () => ({
    onDragEnter: handleDragEnter,
    onDragLeave: handleDragLeave,
    onDragOver: handleDragOver,
    onDrop: handleDrop,
  });

  return {
    isDragging,
    isDragOver,
    getDragDropProps,
  };
};
