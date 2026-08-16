/**
 * devices.js
 * Central registry of all device presets, organized by category.
 * Each device has: id, name, width, height, category, and optional userAgent.
 */

const DEVICE_PRESETS = {
  mobile: [
    // iPhones
    { id: "iphone-15-pro-max", name: "iPhone 15 Pro Max", width: 430, height: 932, category: "mobile" },
    { id: "iphone-15-pro", name: "iPhone 15 Pro", width: 393, height: 852, category: "mobile" },
    { id: "iphone-15", name: "iPhone 15", width: 393, height: 852, category: "mobile" },
    { id: "iphone-14-pro-max", name: "iPhone 14 Pro Max", width: 430, height: 932, category: "mobile" },
    { id: "iphone-14-pro", name: "iPhone 14 Pro", width: 393, height: 852, category: "mobile" },
    { id: "iphone-14", name: "iPhone 14", width: 390, height: 844, category: "mobile" },
    { id: "iphone-13-mini", name: "iPhone 13 Mini", width: 375, height: 812, category: "mobile" },
    { id: "iphone-se-3", name: "iPhone SE (3rd Gen)", width: 375, height: 667, category: "mobile" },
    { id: "iphone-12", name: "iPhone 12", width: 390, height: 844, category: "mobile" },
    { id: "iphone-x", name: "iPhone X", width: 375, height: 812, category: "mobile" },
    // Samsung Galaxy S Series
    { id: "galaxy-s24-ultra", name: "Galaxy S24 Ultra", width: 412, height: 916, category: "mobile" },
    { id: "galaxy-s24", name: "Galaxy S24", width: 360, height: 780, category: "mobile" },
    { id: "galaxy-s23", name: "Galaxy S23", width: 360, height: 780, category: "mobile" },
    { id: "galaxy-s21", name: "Galaxy S21", width: 360, height: 800, category: "mobile" },
    { id: "galaxy-s20", name: "Galaxy S20", width: 360, height: 800, category: "mobile" },
    // Samsung Galaxy A/Z Series
    { id: "galaxy-a54", name: "Galaxy A54", width: 360, height: 780, category: "mobile" },
    { id: "galaxy-z-fold-5", name: "Galaxy Z Fold 5 (folded)", width: 344, height: 730, category: "mobile" },
    { id: "galaxy-z-flip-5", name: "Galaxy Z Flip 5", width: 360, height: 700, category: "mobile" },
    // Google Pixel
    { id: "pixel-8-pro", name: "Google Pixel 8 Pro", width: 412, height: 916, category: "mobile" },
    { id: "pixel-8", name: "Google Pixel 8", width: 393, height: 851, category: "mobile" },
    { id: "pixel-7", name: "Google Pixel 7", width: 412, height: 915, category: "mobile" },
    { id: "pixel-6a", name: "Google Pixel 6a", width: 360, height: 780, category: "mobile" },
    // OnePlus / Others
    { id: "oneplus-12", name: "OnePlus 12", width: 412, height: 917, category: "mobile" },
    { id: "moto-g-power", name: "Moto G Power", width: 360, height: 800, category: "mobile" },
    { id: "xiaomi-14", name: "Xiaomi 14", width: 393, height: 851, category: "mobile" },
  ],

  tablet: [
    // iPad
    { id: "ipad-pro-13", name: "iPad Pro 13\"", width: 1024, height: 1366, category: "tablet" },
    { id: "ipad-pro-11", name: "iPad Pro 11\"", width: 834, height: 1194, category: "tablet" },
    { id: "ipad-air-5", name: "iPad Air (5th Gen)", width: 820, height: 1180, category: "tablet" },
    { id: "ipad-mini-6", name: "iPad Mini (6th Gen)", width: 744, height: 1133, category: "tablet" },
    { id: "ipad-10", name: "iPad (10th Gen)", width: 820, height: 1180, category: "tablet" },
    { id: "ipad-9", name: "iPad (9th Gen)", width: 768, height: 1024, category: "tablet" },
    // Samsung Tablets
    { id: "galaxy-tab-s9-ultra", name: "Galaxy Tab S9 Ultra", width: 1848, height: 2960, category: "tablet" },
    { id: "galaxy-tab-s9", name: "Galaxy Tab S9", width: 800, height: 1280, category: "tablet" },
    { id: "galaxy-tab-s8", name: "Galaxy Tab S8", width: 800, height: 1280, category: "tablet" },
    { id: "galaxy-tab-a8", name: "Galaxy Tab A8", width: 800, height: 1280, category: "tablet" },
    // Others
    { id: "surface-pro-9", name: "Surface Pro 9", width: 1368, height: 912, category: "tablet" },
    { id: "kindle-fire-hd-10", name: "Kindle Fire HD 10", width: 800, height: 1280, category: "tablet" },
  ],

  laptop: [
    // MacBooks
    { id: "macbook-pro-16", name: "MacBook Pro 16\"", width: 1728, height: 1117, category: "laptop" },
    { id: "macbook-pro-14", name: "MacBook Pro 14\"", width: 1512, height: 982, category: "laptop" },
    { id: "macbook-air-15", name: "MacBook Air 15\"", width: 1710, height: 1080, category: "laptop" },
    { id: "macbook-air-13", name: "MacBook Air 13\"", width: 1280, height: 800, category: "laptop" },
    { id: "macbook-12", name: "MacBook 12\"", width: 1280, height: 800, category: "laptop" },
    // Windows Laptops
    { id: "surface-laptop-5", name: "Surface Laptop 5", width: 1504, height: 1004, category: "laptop" },
    { id: "dell-xps-15", name: "Dell XPS 15", width: 1920, height: 1200, category: "laptop" },
    { id: "dell-xps-13", name: "Dell XPS 13", width: 1920, height: 1200, category: "laptop" },
    { id: "hp-spectre-x360", name: "HP Spectre x360 14\"", width: 1920, height: 1280, category: "laptop" },
    { id: "lenovo-thinkpad-x1", name: "Lenovo ThinkPad X1 Carbon", width: 1920, height: 1200, category: "laptop" },
    { id: "lg-gram-17", name: "LG Gram 17\"", width: 2560, height: 1600, category: "laptop" },
    { id: "asus-zenbook-pro", name: "ASUS ZenBook Pro 16\"", width: 1920, height: 1200, category: "laptop" },
    { id: "laptop-hd", name: "Generic Laptop HD", width: 1366, height: 768, category: "laptop" },
    { id: "laptop-fhd", name: "Generic Laptop FHD", width: 1920, height: 1080, category: "laptop" },
  ],

  desktop: [
    // iMac
    { id: "imac-27", name: "iMac 27\" 5K", width: 2560, height: 1440, category: "desktop" },
    { id: "imac-24", name: "iMac 24\" M3", width: 2240, height: 1260, category: "desktop" },
    // Studio / Pro Display
    { id: "apple-pro-display-xdr", name: "Apple Pro Display XDR", width: 6016, height: 3384, category: "desktop" },
    { id: "apple-studio-display", name: "Apple Studio Display", width: 2560, height: 1440, category: "desktop" },
    // Common Desktop Resolutions
    { id: "desktop-fhd", name: "Full HD (1920×1080)", width: 1920, height: 1080, category: "desktop" },
    { id: "desktop-2k", name: "2K QHD (2560×1440)", width: 2560, height: 1440, category: "desktop" },
    { id: "desktop-4k", name: "4K UHD (3840×2160)", width: 3840, height: 2160, category: "desktop" },
    { id: "desktop-ultrawide", name: "Ultrawide (3440×1440)", width: 3440, height: 1440, category: "desktop" },
    { id: "desktop-super-ultrawide", name: "Super Ultrawide (5120×1440)", width: 5120, height: 1440, category: "desktop" },
    // Monitors
    { id: "dell-u4021qw", name: "Dell U4021QW 40\" Curved", width: 5120, height: 2160, category: "desktop" },
    { id: "samsung-odyssey-g9", name: "Samsung Odyssey G9 49\"", width: 5120, height: 1440, category: "desktop" },
    { id: "lg-ultrafine-5k", name: "LG UltraFine 5K", width: 5120, height: 2880, category: "desktop" },
    { id: "asus-rog-swift-4k", name: "ASUS ROG Swift 4K 27\"", width: 3840, height: 2160, category: "desktop" },
    { id: "desktop-hd", name: "HD Ready (1280×720)", width: 1280, height: 720, category: "desktop" },
  ],
};

// Flatten all devices into a single array for easy lookup
const ALL_DEVICES = Object.values(DEVICE_PRESETS).flat();

// Expose to global scope (used by content.js)
window.__DeviceDeck_PRESETS__ = DEVICE_PRESETS;
window.__DeviceDeck_ALL__ = ALL_DEVICES;
