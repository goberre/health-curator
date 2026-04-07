export interface AdsSettings {
    middleAd: string;
    footerAd: string;
    isActive: boolean;
}

export const DEFAULT_ADS: AdsSettings = {
    middleAd: "",
    footerAd: "",
    isActive: true
};
