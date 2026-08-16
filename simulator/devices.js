/**
 * simulator/devices.js — DeviceDeck Expanded Preset Registry
 * Contains 60+ pixel-perfect device presets with explicit User-Agent strings, DPR, and frame specifications.
 */

const UA = {
  IOS_IPHONE: "Mozilla/5.0 (iPhone; CPU iPhone OS 17_4 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.3.1 Mobile/15E148 Safari/604.1",
  IOS_IPAD: "Mozilla/5.0 (iPad; CPU OS 17_4 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.3.1 Mobile/15E148 Safari/604.1",
  ANDROID_SAMSUNG: "Mozilla/5.0 (Linux; Android 14; SM-S928B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.6261.119 Mobile Safari/537.36",
  ANDROID_PIXEL: "Mozilla/5.0 (Linux; Android 14; Pixel 8 Pro) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.6261.119 Mobile Safari/537.36",
  ANDROID_XIAOMI: "Mozilla/5.0 (Linux; Android 14; 23127PN0CC) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.6261.119 Mobile Safari/537.36",
  ANDROID_INFINIX: "Mozilla/5.0 (Linux; Android 13; X6739) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.6261.119 Mobile Safari/537.36",
  ANDROID_HUAWEI: "Mozilla/5.0 (Linux; Android 12; ALN-AL00) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.6261.119 Mobile Safari/537.36",
  ANDROID_ONEPLUS: "Mozilla/5.0 (Linux; Android 14; CPH2581) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.6261.119 Mobile Safari/537.36",
  DESKTOP_MAC: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36",
  DESKTOP_WIN: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36",
};

const DEVICE_BRANDS = [
  { id: "all", name: "All Devices", icon: "📱" },
  { id: "apple", name: "Apple iPhone", icon: "🍎" },
  { id: "samsung", name: "Samsung Galaxy", icon: "🌌" },
  { id: "google", name: "Google Pixel", icon: "🔍" },
  { id: "xiaomi", name: "Xiaomi & Redmi", icon: "🍊" },
  { id: "infinix", name: "Infinix", icon: "⚡" },
  { id: "huawei", name: "Huawei & Honor", icon: "🌸" },
  { id: "oneplus", name: "OnePlus & Oppo", icon: "🔴" },
  { id: "tablets", name: "Tablets", icon: "📟" },
  { id: "desktops", name: "Laptops & Desktops", icon: "🖥️" },
];

const DEVICE_PRESETS = [
  // ─── APPLE IPHONE ───
  { id: "iphone-15-pro-max", name: "iPhone 15 Pro Max", brand: "apple", category: "mobile", width: 430, height: 932, dpr: 3, frameType: "dynamic-island", os: "ios", ua: UA.IOS_IPHONE },
  { id: "iphone-15-pro", name: "iPhone 15 Pro", brand: "apple", category: "mobile", width: 393, height: 852, dpr: 3, frameType: "dynamic-island", os: "ios", ua: UA.IOS_IPHONE },
  { id: "iphone-15-plus", name: "iPhone 15 Plus", brand: "apple", category: "mobile", width: 430, height: 932, dpr: 3, frameType: "dynamic-island", os: "ios", ua: UA.IOS_IPHONE },
  { id: "iphone-15", name: "iPhone 15", brand: "apple", category: "mobile", width: 393, height: 852, dpr: 3, frameType: "dynamic-island", os: "ios", ua: UA.IOS_IPHONE },
  { id: "iphone-14-pro-max", name: "iPhone 14 Pro Max", brand: "apple", category: "mobile", width: 430, height: 932, dpr: 3, frameType: "dynamic-island", os: "ios", ua: UA.IOS_IPHONE },
  { id: "iphone-14-pro", name: "iPhone 14 Pro", brand: "apple", category: "mobile", width: 393, height: 852, dpr: 3, frameType: "dynamic-island", os: "ios", ua: UA.IOS_IPHONE },
  { id: "iphone-14", name: "iPhone 14", brand: "apple", category: "mobile", width: 390, height: 844, dpr: 3, frameType: "notch", os: "ios", ua: UA.IOS_IPHONE },
  { id: "iphone-13-pro-max", name: "iPhone 13 Pro Max", brand: "apple", category: "mobile", width: 428, height: 926, dpr: 3, frameType: "notch", os: "ios", ua: UA.IOS_IPHONE },
  { id: "iphone-13-mini", name: "iPhone 13 Mini", brand: "apple", category: "mobile", width: 375, height: 812, dpr: 3, frameType: "notch", os: "ios", ua: UA.IOS_IPHONE },
  { id: "iphone-12-pro", name: "iPhone 12 Pro", brand: "apple", category: "mobile", width: 390, height: 844, dpr: 3, frameType: "notch", os: "ios", ua: UA.IOS_IPHONE },
  { id: "iphone-se-3", name: "iPhone SE (3rd Gen)", brand: "apple", category: "mobile", width: 375, height: 667, dpr: 2, frameType: "bezel", os: "ios", ua: UA.IOS_IPHONE },
  { id: "iphone-xr", name: "iPhone XR", brand: "apple", category: "mobile", width: 414, height: 896, dpr: 2, frameType: "notch", os: "ios", ua: UA.IOS_IPHONE },
  { id: "iphone-x", name: "iPhone X", brand: "apple", category: "mobile", width: 375, height: 812, dpr: 3, frameType: "notch", os: "ios", ua: UA.IOS_IPHONE },

  // ─── SAMSUNG GALAXY ───
  { id: "galaxy-s24-ultra", name: "Galaxy S24 Ultra", brand: "samsung", category: "mobile", width: 412, height: 916, dpr: 3.5, frameType: "punch-hole-center", os: "android", ua: UA.ANDROID_SAMSUNG },
  { id: "galaxy-s24-plus", name: "Galaxy S24+", brand: "samsung", category: "mobile", width: 384, height: 854, dpr: 3, frameType: "punch-hole-center", os: "android", ua: UA.ANDROID_SAMSUNG },
  { id: "galaxy-s24", name: "Galaxy S24", brand: "samsung", category: "mobile", width: 360, height: 780, dpr: 3, frameType: "punch-hole-center", os: "android", ua: UA.ANDROID_SAMSUNG },
  { id: "galaxy-s23-ultra", name: "Galaxy S23 Ultra", brand: "samsung", category: "mobile", width: 412, height: 915, dpr: 3.5, frameType: "punch-hole-center", os: "android", ua: UA.ANDROID_SAMSUNG },
  { id: "galaxy-s23", name: "Galaxy S23", brand: "samsung", category: "mobile", width: 360, height: 780, dpr: 3, frameType: "punch-hole-center", os: "android", ua: UA.ANDROID_SAMSUNG },
  { id: "galaxy-s22", name: "Galaxy S22", brand: "samsung", category: "mobile", width: 360, height: 780, dpr: 3, frameType: "punch-hole-center", os: "android", ua: UA.ANDROID_SAMSUNG },
  { id: "galaxy-s21-fe", name: "Galaxy S21 FE", brand: "samsung", category: "mobile", width: 360, height: 800, dpr: 3, frameType: "punch-hole-center", os: "android", ua: UA.ANDROID_SAMSUNG },
  { id: "galaxy-z-fold-5", name: "Galaxy Z Fold 5 (Unfolded)", brand: "samsung", category: "mobile", width: 768, height: 904, dpr: 3, frameType: "punch-hole-right", os: "android", ua: UA.ANDROID_SAMSUNG },
  { id: "galaxy-z-flip-5", name: "Galaxy Z Flip 5", brand: "samsung", category: "mobile", width: 360, height: 848, dpr: 3, frameType: "punch-hole-center", os: "android", ua: UA.ANDROID_SAMSUNG },
  { id: "galaxy-a54", name: "Galaxy A54 5G", brand: "samsung", category: "mobile", width: 360, height: 800, dpr: 2.6, frameType: "punch-hole-center", os: "android", ua: UA.ANDROID_SAMSUNG },
  { id: "galaxy-a34", name: "Galaxy A34 5G", brand: "samsung", category: "mobile", width: 360, height: 800, dpr: 2.5, frameType: "notch", os: "android", ua: UA.ANDROID_SAMSUNG },

  // ─── GOOGLE PIXEL ───
  { id: "pixel-8-pro", name: "Google Pixel 8 Pro", brand: "google", category: "mobile", width: 412, height: 915, dpr: 3.5, frameType: "punch-hole-center", os: "android", ua: UA.ANDROID_PIXEL },
  { id: "pixel-8", name: "Google Pixel 8", brand: "google", category: "mobile", width: 412, height: 892, dpr: 3, frameType: "punch-hole-center", os: "android", ua: UA.ANDROID_PIXEL },
  { id: "pixel-7a", name: "Google Pixel 7a", brand: "google", category: "mobile", width: 412, height: 915, dpr: 2.6, frameType: "punch-hole-center", os: "android", ua: UA.ANDROID_PIXEL },
  { id: "pixel-7-pro", name: "Google Pixel 7 Pro", brand: "google", category: "mobile", width: 412, height: 892, dpr: 3.5, frameType: "punch-hole-center", os: "android", ua: UA.ANDROID_PIXEL },
  { id: "pixel-fold", name: "Google Pixel Fold", brand: "google", category: "mobile", width: 840, height: 700, dpr: 3, frameType: "bezel-thin", os: "android", ua: UA.ANDROID_PIXEL },
  { id: "pixel-6a", name: "Google Pixel 6a", brand: "google", category: "mobile", width: 412, height: 915, dpr: 2.6, frameType: "punch-hole-center", os: "android", ua: UA.ANDROID_PIXEL },

  // ─── XIAOMI & REDMI ───
  { id: "xiaomi-14-pro", name: "Xiaomi 14 Pro", brand: "xiaomi", category: "mobile", width: 393, height: 873, dpr: 3.2, frameType: "punch-hole-center", os: "android", ua: UA.ANDROID_XIAOMI },
  { id: "xiaomi-14", name: "Xiaomi 14", brand: "xiaomi", category: "mobile", width: 393, height: 851, dpr: 3, frameType: "punch-hole-center", os: "android", ua: UA.ANDROID_XIAOMI },
  { id: "xiaomi-13-ultra", name: "Xiaomi 13 Ultra", brand: "xiaomi", category: "mobile", width: 393, height: 873, dpr: 3.5, frameType: "punch-hole-center", os: "android", ua: UA.ANDROID_XIAOMI },
  { id: "redmi-note-13-pro-plus", name: "Redmi Note 13 Pro+", brand: "xiaomi", category: "mobile", width: 393, height: 873, dpr: 3, frameType: "punch-hole-center", os: "android", ua: UA.ANDROID_XIAOMI },
  { id: "redmi-note-13-pro", name: "Redmi Note 13 Pro 5G", brand: "xiaomi", category: "mobile", width: 393, height: 873, dpr: 3, frameType: "punch-hole-center", os: "android", ua: UA.ANDROID_XIAOMI },
  { id: "redmi-note-12", name: "Redmi Note 12 4G", brand: "xiaomi", category: "mobile", width: 393, height: 873, dpr: 2.75, frameType: "punch-hole-center", os: "android", ua: UA.ANDROID_XIAOMI },
  { id: "redmi-k70-pro", name: "Redmi K70 Pro", brand: "xiaomi", category: "mobile", width: 393, height: 873, dpr: 3.2, frameType: "punch-hole-center", os: "android", ua: UA.ANDROID_XIAOMI },
  { id: "poco-f5-pro", name: "POCO F5 Pro", brand: "xiaomi", category: "mobile", width: 393, height: 873, dpr: 3.2, frameType: "punch-hole-center", os: "android", ua: UA.ANDROID_XIAOMI },
  { id: "poco-x6-pro", name: "POCO X6 Pro", brand: "xiaomi", category: "mobile", width: 393, height: 873, dpr: 3, frameType: "punch-hole-center", os: "android", ua: UA.ANDROID_XIAOMI },

  // ─── INFINIX ───
  { id: "infinix-gt-10-pro", name: "Infinix GT 10 Pro", brand: "infinix", category: "mobile", width: 393, height: 873, dpr: 2.75, frameType: "punch-hole-center", os: "android", ua: UA.ANDROID_INFINIX },
  { id: "infinix-zero-30-5g", name: "Infinix Zero 30 5G", brand: "infinix", category: "mobile", width: 393, height: 873, dpr: 2.75, frameType: "punch-hole-center", os: "android", ua: UA.ANDROID_INFINIX },
  { id: "infinix-note-40-pro", name: "Infinix Note 40 Pro+", brand: "infinix", category: "mobile", width: 393, height: 873, dpr: 2.75, frameType: "punch-hole-center", os: "android", ua: UA.ANDROID_INFINIX },
  { id: "infinix-note-30-vip", name: "Infinix Note 30 VIP", brand: "infinix", category: "mobile", width: 393, height: 873, dpr: 2.75, frameType: "punch-hole-center", os: "android", ua: UA.ANDROID_INFINIX },
  { id: "infinix-hot-40-pro", name: "Infinix Hot 40 Pro", brand: "infinix", category: "mobile", width: 393, height: 873, dpr: 2.5, frameType: "dynamic-island", os: "android", ua: UA.ANDROID_INFINIX },
  { id: "infinix-smart-8", name: "Infinix Smart 8 Pro", brand: "infinix", category: "mobile", width: 360, height: 800, dpr: 2, frameType: "dynamic-island", os: "android", ua: UA.ANDROID_INFINIX },

  // ─── HUAWEI & HONOR ───
  { id: "huawei-mate-60-pro", name: "Huawei Mate 60 Pro", brand: "huawei", category: "mobile", width: 424, height: 938, dpr: 3.2, frameType: "triple-punch-hole", os: "harmonyos", ua: UA.ANDROID_HUAWEI },
  { id: "huawei-p60-pro", name: "Huawei P60 Pro", brand: "huawei", category: "mobile", width: 393, height: 873, dpr: 3.2, frameType: "punch-hole-center", os: "harmonyos", ua: UA.ANDROID_HUAWEI },
  { id: "huawei-nova-12-pro", name: "Huawei Nova 12 Pro", brand: "huawei", category: "mobile", width: 393, height: 873, dpr: 3, frameType: "pill-hole-left", os: "harmonyos", ua: UA.ANDROID_HUAWEI },
  { id: "honor-magic-6-pro", name: "Honor Magic 6 Pro", brand: "huawei", category: "mobile", width: 424, height: 938, dpr: 3.2, frameType: "pill-hole-center", os: "android", ua: UA.ANDROID_HUAWEI },
  { id: "honor-90", name: "Honor 90 5G", brand: "huawei", category: "mobile", width: 393, height: 873, dpr: 3, frameType: "punch-hole-center", os: "android", ua: UA.ANDROID_HUAWEI },
  { id: "honor-x9b", name: "Honor X9b", brand: "huawei", category: "mobile", width: 393, height: 873, dpr: 2.75, frameType: "punch-hole-center", os: "android", ua: UA.ANDROID_HUAWEI },

  // ─── ONEPLUS, OPPO, REALME, VIVO ───
  { id: "oneplus-12", name: "OnePlus 12", brand: "oneplus", category: "mobile", width: 412, height: 915, dpr: 3.5, frameType: "punch-hole-center", os: "android", ua: UA.ANDROID_ONEPLUS },
  { id: "oneplus-12r", name: "OnePlus 12R", brand: "oneplus", category: "mobile", width: 412, height: 915, dpr: 3.2, frameType: "punch-hole-center", os: "android", ua: UA.ANDROID_ONEPLUS },
  { id: "oneplus-open", name: "OnePlus Open", brand: "oneplus", category: "mobile", width: 784, height: 900, dpr: 3, frameType: "punch-hole-right", os: "android", ua: UA.ANDROID_ONEPLUS },
  { id: "oppo-find-x7-ultra", name: "Oppo Find X7 Ultra", brand: "oneplus", category: "mobile", width: 412, height: 915, dpr: 3.5, frameType: "punch-hole-center", os: "android", ua: UA.ANDROID_ONEPLUS },
  { id: "realme-gt-5-pro", name: "Realme GT 5 Pro", brand: "oneplus", category: "mobile", width: 412, height: 915, dpr: 3.2, frameType: "punch-hole-center", os: "android", ua: UA.ANDROID_ONEPLUS },
  { id: "realme-12-pro-plus", name: "Realme 12 Pro+", brand: "oneplus", category: "mobile", width: 393, height: 873, dpr: 2.75, frameType: "punch-hole-center", os: "android", ua: UA.ANDROID_ONEPLUS },
  { id: "vivo-x100-pro", name: "Vivo X100 Pro", brand: "oneplus", category: "mobile", width: 412, height: 915, dpr: 3.5, frameType: "punch-hole-center", os: "android", ua: UA.ANDROID_ONEPLUS },
  { id: "nothing-phone-2", name: "Nothing Phone (2)", brand: "oneplus", category: "mobile", width: 412, height: 892, dpr: 2.75, frameType: "punch-hole-center", os: "android", ua: UA.ANDROID_ONEPLUS },

  // ─── TABLETS ───
  { id: "ipad-pro-12-9", name: "iPad Pro 12.9\"", brand: "tablets", category: "tablet", width: 1024, height: 1366, dpr: 2, frameType: "tablet-bezel", os: "ios", ua: UA.IOS_IPAD },
  { id: "ipad-pro-11", name: "iPad Pro 11\"", brand: "tablets", category: "tablet", width: 834, height: 1194, dpr: 2, frameType: "tablet-bezel", os: "ios", ua: UA.IOS_IPAD },
  { id: "ipad-air-5", name: "iPad Air (5th Gen)", brand: "tablets", category: "tablet", width: 820, height: 1180, dpr: 2, frameType: "tablet-bezel", os: "ios", ua: UA.IOS_IPAD },
  { id: "ipad-mini-6", name: "iPad Mini (6th Gen)", brand: "tablets", category: "tablet", width: 744, height: 1133, dpr: 2, frameType: "tablet-bezel", os: "ios", ua: UA.IOS_IPAD },
  { id: "galaxy-tab-s9-ultra", name: "Galaxy Tab S9 Ultra", brand: "tablets", category: "tablet", width: 1848, height: 2960, dpr: 2.5, frameType: "tablet-bezel-notch", os: "android", ua: UA.ANDROID_SAMSUNG },
  { id: "galaxy-tab-s9", name: "Galaxy Tab S9", brand: "tablets", category: "tablet", width: 800, height: 1280, dpr: 2, frameType: "tablet-bezel", os: "android", ua: UA.ANDROID_SAMSUNG },
  { id: "xiaomi-pad-6-pro", name: "Xiaomi Pad 6 Pro", brand: "tablets", category: "tablet", width: 800, height: 1280, dpr: 2.5, frameType: "tablet-bezel", os: "android", ua: UA.ANDROID_XIAOMI },
  { id: "huawei-matepad-pro", name: "Huawei MatePad Pro 13.2", brand: "tablets", category: "tablet", width: 960, height: 1440, dpr: 2.5, frameType: "tablet-bezel-notch", os: "harmonyos", ua: UA.ANDROID_HUAWEI },
  { id: "surface-pro-9", name: "Microsoft Surface Pro 9", brand: "tablets", category: "tablet", width: 1368, height: 912, dpr: 2, frameType: "tablet-bezel", os: "windows", ua: UA.DESKTOP_WIN },

  // ─── LAPTOPS & DESKTOPS ───
  { id: "macbook-pro-16", name: "MacBook Pro 16\"", brand: "desktops", category: "desktop", width: 1728, height: 1117, dpr: 2, frameType: "laptop-frame", os: "macos", ua: UA.DESKTOP_MAC },
  { id: "macbook-air-15", name: "MacBook Air 15\"", brand: "desktops", category: "desktop", width: 1710, height: 1080, dpr: 2, frameType: "laptop-frame", os: "macos", ua: UA.DESKTOP_MAC },
  { id: "macbook-air-13", name: "MacBook Air 13\"", brand: "desktops", category: "desktop", width: 1280, height: 800, dpr: 2, frameType: "laptop-frame", os: "macos", ua: UA.DESKTOP_MAC },
  { id: "imac-24", name: "iMac 24\" Retina 4.5K", brand: "desktops", category: "desktop", width: 2240, height: 1260, dpr: 2, frameType: "desktop-frame", os: "macos", ua: UA.DESKTOP_MAC },
  { id: "desktop-fhd", name: "Full HD Monitor (1920×1080)", brand: "desktops", category: "desktop", width: 1920, height: 1080, dpr: 1, frameType: "desktop-frame", os: "windows", ua: UA.DESKTOP_WIN },
  { id: "desktop-2k", name: "2K QHD Display (2560×1440)", brand: "desktops", category: "desktop", width: 2560, height: 1440, dpr: 1, frameType: "desktop-frame", os: "windows", ua: UA.DESKTOP_WIN },
  { id: "desktop-4k", name: "4K UHD Display (3840×2160)", brand: "desktops", category: "desktop", width: 3840, height: 2160, dpr: 1.5, frameType: "desktop-frame", os: "windows", ua: UA.DESKTOP_WIN },
];

if (typeof module !== "undefined" && module.exports) {
  module.exports = { DEVICE_BRANDS, DEVICE_PRESETS };
}
