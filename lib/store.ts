import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Product } from '@/types';
import { PRODUCTS as INITIAL_PRODUCTS } from './products';

interface AdConfig {
    enabled: boolean;
    script: string; // Custom HTML/Script for the ad
}

interface MarketingScripts {
    metaPixel: string;
    daangnPixel: string;
    globalHead: string;
}

interface AppState {
    products: Product[];
    adConfig: AdConfig;
    marketingScripts: MarketingScripts;

    // Actions
    addProduct: (product: Product) => void;
    addProducts: (products: Product[]) => void;
    updateProduct: (id: string, updates: Partial<Product>) => void;
    deleteProduct: (id: string) => void;
    updateAdConfig: (config: Partial<AdConfig>) => void;
    updateMarketingScripts: (scripts: Partial<MarketingScripts>) => void;
    setProducts: (products: Product[]) => void;
    resetProducts: () => void;
}

export const useAppStore = create<AppState>()(
    persist(
        (set) => ({
            products: INITIAL_PRODUCTS,
            adConfig: {
                enabled: true,
                script: "", // Empty means use placeholder
            },
            marketingScripts: {
                metaPixel: "",
                daangnPixel: "",
                globalHead: "",
            },

            addProduct: (product) => set((state) => ({
                products: [...state.products, product]
            })),

            addProducts: (newProducts) => set((state) => ({
                products: [...state.products, ...newProducts]
            })),

            updateProduct: (id, updates) => set((state) => ({
                products: state.products.map((p) =>
                    p.id === id ? { ...p, ...updates } : p
                ),
            })),

            deleteProduct: (id) => set((state) => ({
                products: state.products.filter((p) => p.id !== id),
            })),

            updateAdConfig: (config) => set((state) => ({
                adConfig: { ...state.adConfig, ...config },
            })),

            updateMarketingScripts: (scripts) => set((state) => ({
                marketingScripts: { ...state.marketingScripts, ...scripts },
            })),

            setProducts: (products) => set({ products }),

            resetProducts: () => set({ products: INITIAL_PRODUCTS }),
        }),
        {
            name: 'dr-curator-storage', // key in localStorage
        }
    )
);
