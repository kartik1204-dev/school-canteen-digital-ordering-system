import { create } from 'zustand';

interface UiState {
  selectedSnackId: string | null;
  isOrderModalOpen: boolean;
  openOrderModal: (snackId: string) => void;
  closeOrderModal: () => void;
}

export const useUiStore = create<UiState>((set) => ({
  selectedSnackId: null,
  isOrderModalOpen: false,
  openOrderModal: (snackId) => set({ selectedSnackId: snackId, isOrderModalOpen: true }),
  closeOrderModal: () => set({ selectedSnackId: null, isOrderModalOpen: false }),
}));