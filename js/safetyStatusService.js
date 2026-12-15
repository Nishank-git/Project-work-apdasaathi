/**
 * AapdaSathi Safety Status & Offline Cache Diagnostics Service
 */

const CACHE_STORAGE_KEY = "aapdasathi_cached_maps_v1";

export class SafetyStatusService {
  constructor() {
    this.cachedRegions = this.loadCachedRegions();
  }

  loadCachedRegions() {
    try {
      const saved = localStorage.getItem(CACHE_STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return [
      { name: "Ghaziabad & Delhi NCR Emergency Grid", size: "14.2 MB", date: "2026-08-20", isCached: true },
      { name: "Uttar Pradesh Western Zone Relief Grid", size: "28.5 MB", date: "2026-08-18", isCached: true }
    ];
  }

  saveCachedRegions() {
    try {
      localStorage.setItem(CACHE_STORAGE_KEY, JSON.stringify(this.cachedRegions));
    } catch (e) {}
  }

  /**
   * Simulate caching an offline map region
   */
  async cacheRegion(regionName, onProgress) {
    return new Promise((resolve) => {
      let progress = 0;
      const interval = setInterval(() => {
        progress += 20;
        if (onProgress) onProgress(progress);
        if (progress >= 100) {
          clearInterval(interval);
          const newRegion = {
            name: regionName,
            size: `${(Math.random() * 10 + 12).toFixed(1)} MB`,
            date: new Date().toISOString().split("T")[0],
            isCached: true
          };
          this.cachedRegions.push(newRegion);
          this.saveCachedRegions();
          resolve(newRegion);
        }
      }, 300);
    });
  }

  /**
   * Check battery status if available
   */
  async getBatteryStatus() {
    if ("getBattery" in navigator) {
      try {
        const battery = await navigator.getBattery();
        return {
          level: Math.round(battery.level * 100),
          charging: battery.charging
        };
      } catch (e) {}
    }
    return { level: 88, charging: false };
  }

  /**
   * Check Geolocation Permission state
   */
  async checkLocationPermission() {
    if (navigator.permissions && navigator.permissions.query) {
      try {
        const status = await navigator.permissions.query({ name: "geolocation" });
        return status.state; // 'granted', 'prompt', 'denied'
      } catch (e) {}
    }
    return "prompt";
  }

  /**
   * Compute comprehensive readiness index
   */
  calculateSystemReadiness(kitProgress, profile, isGpsActive = true) {
    let score = 0;
    let max = 100;

    // 1. Kit Readiness (30 pts)
    if (kitProgress && kitProgress.percentage) {
      score += Math.round((kitProgress.percentage / 100) * 30);
    } else {
      score += 20;
    }

    // 2. Offline Maps & Guides Cached (25 pts)
    if (this.cachedRegions.length > 0) {
      score += 25;
    }

    // 3. SOS Contacts Configured (25 pts)
    if (profile.emergencyContacts && profile.emergencyContacts.length >= 2) {
      score += 25;
    } else if (profile.emergencyContacts && profile.emergencyContacts.length === 1) {
      score += 15;
    }

    // 4. Location Access Active (20 pts)
    if (isGpsActive) {
      score += 20;
    }

    return {
      score: Math.min(score, max),
      isReady: score >= 80,
      badgeText: score >= 80 ? "READY" : "PARTIAL",
      badgeColor: score >= 80 ? "#10b981" : "#f59e0b"
    };
  }
}

export const safetyStatusService = new SafetyStatusService();
