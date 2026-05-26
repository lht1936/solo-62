import { create } from "zustand";
import type {
  AppInfo,
  CategoryType,
  FileItem,
  ScanCategory,
  ScanState,
  DeletionState,
} from "@/types";
import { createEmptyCategories } from "@/types";

interface ScannerState {
  scanState: ScanState;
  deletionState: DeletionState;
  appInfo: AppInfo | null;
  categories: Record<CategoryType, ScanCategory>;
  showConfirmModal: boolean;
  deletionProgress: number;
  deletionMessage: string;
}

interface ScannerActions {
  setScanState: (state: ScanState) => void;
  setDeletionState: (state: DeletionState) => void;
  setAppInfo: (info: AppInfo | null) => void;
  setCategoryScanning: (category: CategoryType, scanning: boolean) => void;
  setCategoryProgress: (category: CategoryType, progress: number) => void;
  setCategoryFiles: (category: CategoryType, files: FileItem[]) => void;
  toggleCategoryExpanded: (category: CategoryType) => void;
  toggleFileChecked: (fileId: string, category: CategoryType) => void;
  toggleAllInCategory: (category: CategoryType, checked: boolean) => void;
  toggleAllFiles: (checked: boolean) => void;
  setFileDeleting: (fileId: string, category: CategoryType, deleting: boolean) => void;
  setFileDeleted: (fileId: string, category: CategoryType, success: boolean, error?: string) => void;
  setShowConfirmModal: (show: boolean) => void;
  setDeletionProgress: (progress: number) => void;
  setDeletionMessage: (message: string) => void;
  reset: () => void;
  getCheckedFiles: () => FileItem[];
  getCheckedCount: () => number;
  getCheckedSize: () => number;
  getTotalFiles: () => number;
  getTotalSize: () => number;
}

const initialState: ScannerState = {
  scanState: "idle",
  deletionState: "idle",
  appInfo: null,
  categories: createEmptyCategories(),
  showConfirmModal: false,
  deletionProgress: 0,
  deletionMessage: "",
};

export const useScannerStore = create<ScannerState & ScannerActions>((set, get) => ({
  ...initialState,

  setScanState: (state) => set({ scanState: state }),
  setDeletionState: (state) => set({ deletionState: state }),
  setAppInfo: (info) => set({ appInfo: info }),

  setCategoryScanning: (category, scanning) =>
    set((state) => ({
      categories: {
        ...state.categories,
        [category]: {
          ...state.categories[category],
          scanning,
        },
      },
    })),

  setCategoryProgress: (category, progress) =>
    set((state) => ({
      categories: {
        ...state.categories,
        [category]: {
          ...state.categories[category],
          scanProgress: progress,
        },
      },
    })),

  setCategoryFiles: (category, files) =>
    set((state) => ({
      categories: {
        ...state.categories,
        [category]: {
          ...state.categories[category],
          files,
          scanning: false,
          scanProgress: 100,
        },
      },
    })),

  toggleCategoryExpanded: (category) =>
    set((state) => ({
      categories: {
        ...state.categories,
        [category]: {
          ...state.categories[category],
          expanded: !state.categories[category].expanded,
        },
      },
    })),

  toggleFileChecked: (fileId, category) =>
    set((state) => ({
      categories: {
        ...state.categories,
        [category]: {
          ...state.categories[category],
          files: state.categories[category].files.map((f) =>
            f.id === fileId ? { ...f, checked: !f.checked } : f
          ),
        },
      },
    })),

  toggleAllInCategory: (category, checked) =>
    set((state) => ({
      categories: {
        ...state.categories,
        [category]: {
          ...state.categories[category],
          files: state.categories[category].files.map((f) => ({ ...f, checked })),
        },
      },
    })),

  toggleAllFiles: (checked) =>
    set((state) => {
      const categories = { ...state.categories };
      (Object.keys(categories) as CategoryType[]).forEach((key) => {
        categories[key] = {
          ...categories[key],
          files: categories[key].files.map((f) => ({ ...f, checked })),
        };
      });
      return { categories };
    }),

  setFileDeleting: (fileId, category, deleting) =>
    set((state) => ({
      categories: {
        ...state.categories,
        [category]: {
          ...state.categories[category],
          files: state.categories[category].files.map((f) =>
            f.id === fileId ? { ...f, deleting } : f
          ),
        },
      },
    })),

  setFileDeleted: (fileId, category, success, error) =>
    set((state) => ({
      categories: {
        ...state.categories,
        [category]: {
          ...state.categories[category],
          files: state.categories[category].files.map((f) =>
            f.id === fileId ? { ...f, deleting: false, deleted: success, error } : f
          ),
        },
      },
    })),

  setShowConfirmModal: (show) => set({ showConfirmModal: show }),
  setDeletionProgress: (progress) => set({ deletionProgress: progress }),
  setDeletionMessage: (message) => set({ deletionMessage: message }),

  reset: () => set(initialState),

  getCheckedFiles: () => {
    const state = get();
    const files: FileItem[] = [];
    (Object.keys(state.categories) as CategoryType[]).forEach((key) => {
      state.categories[key].files.forEach((f) => {
        if (f.checked && !f.deleted) {
          files.push(f);
        }
      });
    });
    return files;
  },

  getCheckedCount: () => {
    return get().getCheckedFiles().length;
  },

  getCheckedSize: () => {
    return get().getCheckedFiles().reduce((sum, f) => sum + f.size, 0);
  },

  getTotalFiles: () => {
    const state = get();
    let count = 0;
    (Object.keys(state.categories) as CategoryType[]).forEach((key) => {
      count += state.categories[key].files.length;
    });
    return count;
  },

  getTotalSize: () => {
    const state = get();
    let size = 0;
    (Object.keys(state.categories) as CategoryType[]).forEach((key) => {
      state.categories[key].files.forEach((f) => {
        size += f.size;
      });
    });
    return size;
  },
}));
