import { create } from "zustand";

interface UIState {
    isCartDrawerOpen: boolean;
    isCheckoutDrawerOpen: boolean;
    isMobileMenuOpen: boolean;
    toggleCartDrawer: (open?: boolean) => void;
    toggleCheckoutDrawer: (open?: boolean) => void;
    toggleMobileMenu: (open?: boolean) => void;
}

export const useUIStore = create<UIState>((set) => ({
    isCartDrawerOpen: false,
    isCheckoutDrawerOpen: false,
    isMobileMenuOpen: false,
    toggleCartDrawer: (open) =>
        set((state) => ({
            isCartDrawerOpen: open !== undefined ? open : !state.isCartDrawerOpen,
        })),
    toggleCheckoutDrawer: (open) =>
        set((state) => ({
            isCheckoutDrawerOpen:
                open !== undefined ? open : !state.isCheckoutDrawerOpen,
        })),
    toggleMobileMenu: (open) =>
        set((state) => ({
            isMobileMenuOpen: open !== undefined ? open : !state.isMobileMenuOpen,
        })),
}));
