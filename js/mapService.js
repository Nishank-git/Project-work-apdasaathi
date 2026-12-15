/**
 * AapdaSathi Interactive Safe Places, Nearby Shelters & Hospitals Map Service
 * Built with Leaflet.js & OpenStreetMap (Zero API key required)
 */

export const PRESET_CITIES = [
  { name: "Ghaziabad, Uttar Pradesh", lat: 28.6692, lng: 77.4538 },
  { name: "New Delhi, Delhi NCR", lat: 28.6139, lng: 77.2090 },
  { name: "Noida / Greater Noida, UP", lat: 28.5355, lng: 77.3910 },
  { name: "Gurugram, Haryana", lat: 28.4595, lng: 77.0266 },
  { name: "Mumbai, Maharashtra", lat: 19.0760, lng: 72.8777 },
  { name: "Bengaluru, Karnataka", lat: 12.9716, lng: 77.5946 },
  { name: "Kolkata, West Bengal", lat: 22.5726, lng: 88.3639 },
  { name: "Chennai, Tamil Nadu", lat: 13.0827, lng: 80.2707 },
  { name: "Dehradun, Uttarakhand", lat: 30.3165, lng: 78.0322 },
  { name: "Shimla, Himachal Pradesh", lat: 31.1048, lng: 77.1734 },
  { name: "Patna, Bihar", lat: 25.5941, lng: 85.1376 },
  { name: "Bhubaneswar, Odisha", lat: 20.2961, lng: 85.8245 }
];

export class MapService {
  constructor() {
    this.map = null;
    this.userMarker = null;
    this.accuracyCircle = null;
    this.shelterMarkers = [];
    this.currentCategory = "all";
    this.userLocation = {
      lat: 28.6692,
      lng: 77.4538,
      cityName: "Ghaziabad, Uttar Pradesh",
      accuracy: 25
    };
    this.allPlaces = [];
  }

  /**
   * Initialize Leaflet map in container
   */
  initMap(containerId = "safePlacesMap", onLocationUpdated = null) {
    if (this.map) {
      this.map.invalidateSize();
      return;
    }

    const container = document.getElementById(containerId);
    if (!container) return;

    // Default to Ghaziabad center
    this.map = L.map(containerId, {
      zoomControl: true,
      attributionControl: false
    }).setView([this.userLocation.lat, this.userLocation.lng], 14);

    // Standard OpenStreetMap tiles with high reliability
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      subdomains: ["a", "b", "c"]
    }).addTo(this.map);

    // Request GPS permission and update
    this.requestGPS(onLocationUpdated);
  }

  /**
   * Request GPS Permission from User
   */
  requestGPS(onLocationUpdated = null) {
    if (!navigator.geolocation) {
      this.generateNearbyShelters(this.userLocation.lat, this.userLocation.lng);
      this.renderMarkers();
      if (onLocationUpdated) onLocationUpdated(this.userLocation);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        this.userLocation = {
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
          accuracy: Math.round(pos.coords.accuracy),
          cityName: "Live GPS Location"
        };

        // Try reverse geocode to get city name
        this.reverseGeocode(this.userLocation.lat, this.userLocation.lng);

        this.updateUserMarker();
        this.generateNearbyShelters(this.userLocation.lat, this.userLocation.lng);
        this.renderMarkers();

        if (this.map) {
          this.map.setView([this.userLocation.lat, this.userLocation.lng], 14);
        }

        if (onLocationUpdated) onLocationUpdated(this.userLocation);
      },
      (err) => {
        console.warn("GPS Permission not granted, using preset city location:", err.message);
        this.updateUserMarker();
        this.generateNearbyShelters(this.userLocation.lat, this.userLocation.lng);
        this.renderMarkers();
        if (onLocationUpdated) onLocationUpdated(this.userLocation);
      },
      { enableHighAccuracy: true, timeout: 8000 }
    );
  }

  /**
   * Set city manually from selector
   */
  setCity(cityObj, onLocationUpdated = null) {
    this.userLocation = {
      lat: cityObj.lat,
      lng: cityObj.lng,
      cityName: cityObj.name,
      accuracy: 30
    };
    this.updateUserMarker();
    this.generateNearbyShelters(this.userLocation.lat, this.userLocation.lng);
    this.renderMarkers();
    if (this.map) {
      this.map.setView([cityObj.lat, cityObj.lng], 14);
    }
    if (onLocationUpdated) onLocationUpdated(this.userLocation);
  }

  /**
   * Place or update animated User Marker on map
   */
  updateUserMarker() {
    if (!this.map) return;

    if (this.userMarker) {
      this.map.removeLayer(this.userMarker);
    }
    if (this.accuracyCircle) {
      this.map.removeLayer(this.accuracyCircle);
    }

    // Accuracy Circle
    this.accuracyCircle = L.circle([this.userLocation.lat, this.userLocation.lng], {
      radius: Math.max(this.userLocation.accuracy, 80),
      color: "#3b82f6",
      fillColor: "#60a5fa",
      fillOpacity: 0.15,
      weight: 1
    }).addTo(this.map);

    // Custom pulsing pin icon
    const userIcon = L.divIcon({
      className: "user-location-pin",
      html: `<div class="user-pulse-ring"></div><div class="user-pulse-dot"></div>`,
      iconSize: [32, 32],
      iconAnchor: [16, 16]
    });

    this.userMarker = L.marker([this.userLocation.lat, this.userLocation.lng], { icon: userIcon })
      .addTo(this.map)
      .bindPopup(`
        <div style="font-family:sans-serif; text-align:center; padding:4px;">
          <b style="color:#1e40af; font-size:14px;">📍 Your Current Location</b>
          <p style="margin:4px 0 0; font-size:12px; color:#475569;">${this.userLocation.cityName}</p>
          <span style="display:inline-block; margin-top:4px; font-size:11px; background:#eff6ff; color:#1d4ed8; padding:2px 8px; border-radius:10px;">
            Accuracy: ±${this.userLocation.accuracy}m
          </span>
        </div>
      `);
  }

  /**
   * Generate realistic, context-aware emergency safe places around coordinates
   */
  generateNearbyShelters(centerLat, centerLng) {
    // Generate realistic dynamic safe locations relative to current user coords
    const templates = [
      {
        name: "District Multi-Speciality Govt Hospital & Trauma Centre",
        category: "hospital",
        type: "🏥 Hospital & Trauma",
        offsetLat: 0.0075,
        offsetLng: 0.0062,
        capacity: "350 Beds",
        available: "94 Beds Ready",
        phone: "0120-2829000",
        address: "Main Civil Lines Road, Emergency Trauma Block",
        status: "24x7 Open",
        bloodBank: "O+, A+, B+, AB+ Available",
        oxygen: "Full Stock (Liquid O2 Plant)"
      },
      {
        name: "Mahatma Gandhi Community Relief & Cyclone Shelter",
        category: "shelter",
        type: "⛺ Evacuation Shelter",
        offsetLat: -0.0058,
        offsetLng: 0.0084,
        capacity: "1,200 Persons",
        available: "450 Slots Free",
        phone: "1077",
        address: "Sector 14 Community Complex Ground",
        status: "Active Relief Camp",
        foodRation: "Free Community Kitchen (Langar)",
        generator: "24-hr Diesel Power Backup"
      },
      {
        name: "8th Battalion NDRF Rapid Action & Rescue Base",
        category: "ndrf",
        type: "🛡️ NDRF / Disaster Base",
        offsetLat: 0.0135,
        offsetLng: -0.0092,
        capacity: "4 Rescue Boats / 80 Officers",
        available: "Ready for Dispatch",
        phone: "1070",
        address: "Disaster Management Base Camp",
        status: "Deployment Ready",
        equipment: "Flood Inflatable Boats, Concrete Cutters"
      },
      {
        name: "Central Fire & Emergency Rescue Station",
        category: "fire",
        type: "🚒 Fire & Rescue",
        offsetLat: -0.0092,
        offsetLng: -0.0065,
        capacity: "8 Water Tenders & Hydraulic Turntable",
        available: "Active",
        phone: "101",
        address: "Station Road, Gate No 2",
        status: "Emergency Response",
        responseSpeed: "5-7 mins response radius"
      },
      {
        name: "Red Cross & Municipal Emergency Food & Water Hub",
        category: "water",
        type: "💧 Clean Water & Ration Hub",
        offsetLat: 0.0042,
        offsetLng: -0.0078,
        capacity: "50,000 Litres RO Water Reserve",
        available: "Free Distribution",
        phone: "1800-180-1122",
        address: "Town Hall Disaster Supply Point",
        status: "Supply Active",
        amenities: "Purified Water, Baby Milk, Dry Biscuits"
      },
      {
        name: "Sanjay Nagar Combined Super-Speciality Hospital",
        category: "hospital",
        type: "🏥 Govt Hospital",
        offsetLat: -0.0125,
        offsetLng: 0.0118,
        capacity: "200 ICU Beds",
        available: "38 ICU Beds Open",
        phone: "0120-2781400",
        address: "Sector 23 Emergency Corridor",
        status: "24x7 Emergency Room",
        facilities: "Burn Ward, Dialysis, Ambulance Bay"
      }
    ];

    this.allPlaces = templates.map((t, idx) => {
      const lat = centerLat + t.offsetLat;
      const lng = centerLng + t.offsetLng;
      const distanceKm = this.calculateDistance(centerLat, centerLng, lat, lng);

      return {
        id: `place_${idx}`,
        ...t,
        lat,
        lng,
        distanceKm: distanceKm.toFixed(1)
      };
    }).sort((a, b) => parseFloat(a.distanceKm) - parseFloat(b.distanceKm));

    return this.allPlaces;
  }

  /**
   * Render markers on Leaflet map
   */
  renderMarkers() {
    if (!this.map) return;

    // Clear existing shelter markers
    this.shelterMarkers.forEach(m => this.map.removeLayer(m));
    this.shelterMarkers = [];

    const filtered = this.currentCategory === "all" 
      ? this.allPlaces 
      : this.allPlaces.filter(p => p.category === this.currentCategory);

    filtered.forEach(place => {
      let iconColor = "#2563eb";
      let iconEmoji = "📍";

      if (place.category === "hospital") { iconColor = "#dc2626"; iconEmoji = "🏥"; }
      else if (place.category === "shelter") { iconColor = "#16a34a"; iconEmoji = "⛺"; }
      else if (place.category === "ndrf") { iconColor = "#7c3aed"; iconEmoji = "🛡️"; }
      else if (place.category === "fire") { iconColor = "#ea580c"; iconEmoji = "🚒"; }
      else if (place.category === "water") { iconColor = "#0284c7"; iconEmoji = "💧"; }

      const customIcon = L.divIcon({
        className: "custom-shelter-marker",
        html: `<div style="background:${iconColor}; color:#fff; width:34px; height:34px; border-radius:50%; display:flex; align-items:center; justify-content:center; box-shadow:0 3px 10px rgba(0,0,0,0.3); border:2.5px solid #fff; font-size:16px;">${iconEmoji}</div>`,
        iconSize: [34, 34],
        iconAnchor: [17, 17]
      });

      const marker = L.marker([place.lat, place.lng], { icon: customIcon }).addTo(this.map);

      marker.bindPopup(`
        <div class="shelter-map-popup" style="font-family:inherit; min-width:200px; padding:2px;">
          <div style="font-size:11px; font-weight:700; color:${iconColor}; text-transform:uppercase; margin-bottom:2px;">${place.type}</div>
          <h4 style="margin:0 0 4px; font-size:14px; font-weight:700; color:#0f172a;">${place.name}</h4>
          <p style="margin:0 0 6px; font-size:12px; color:#64748b;">${place.address}</p>
          <div style="background:#f1f5f9; padding:6px 8px; border-radius:6px; font-size:12px; margin-bottom:8px;">
            <div style="display:flex; justify-content:space-between; margin-bottom:2px;">
              <span style="color:#475569;">Distance:</span>
              <strong style="color:#0f172a;">${place.distanceKm} km away</strong>
            </div>
            <div style="display:flex; justify-content:space-between;">
              <span style="color:#475569;">Capacity:</span>
              <strong style="color:#16a34a;">${place.available}</strong>
            </div>
          </div>
          <div style="display:flex; gap:6px;">
            <a href="tel:${place.phone}" style="flex:1; text-align:center; background:#2563eb; color:#fff; padding:6px 10px; border-radius:6px; font-size:12px; text-decoration:none; font-weight:600;">📞 Call</a>
            <a href="https://www.google.com/maps/dir/?api=1&destination=${place.lat},${place.lng}" target="_blank" style="flex:1; text-align:center; background:#0f172a; color:#fff; padding:6px 10px; border-radius:6px; font-size:12px; text-decoration:none; font-weight:600;">🗺️ Navigate</a>
          </div>
        </div>
      `);

      this.shelterMarkers.push(marker);
    });
  }

  /**
   * Filter places by category
   */
  filterCategory(category) {
    this.currentCategory = category;
    this.renderMarkers();
    return this.getFilteredPlaces();
  }

  getFilteredPlaces() {
    if (this.currentCategory === "all") return this.allPlaces;
    return this.allPlaces.filter(p => p.category === this.currentCategory);
  }

  /**
   * Fly map to selected place and open popup
   */
  focusPlace(placeId) {
    const place = this.allPlaces.find(p => p.id === placeId);
    if (!place || !this.map) return;

    this.map.flyTo([place.lat, place.lng], 16, { animate: true, duration: 1 });
    
    // Find corresponding marker and trigger popup
    const targetMarker = this.shelterMarkers.find(m => {
      const pos = m.getLatLng();
      return Math.abs(pos.lat - place.lat) < 0.0001 && Math.abs(pos.lng - place.lng) < 0.0001;
    });

    if (targetMarker) {
      setTimeout(() => targetMarker.openPopup(), 600);
    }
  }

  /**
   * Haversine formula to compute distance in km
   */
  calculateDistance(lat1, lon1, lat2, lon2) {
    const R = 6371; // Radius of Earth in km
    const dLat = (lat2 - lat1) * (Math.PI / 180);
    const dLon = (lon2 - lon1) * (Math.PI / 180);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat1 * (Math.PI / 180)) *
        Math.cos(lat2 * (Math.PI / 180)) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  }

  /**
   * Reverse Geocode (approximate or via OpenStreetMap Nominatim)
   */
  async reverseGeocode(lat, lng) {
    try {
      const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=14`, {
        headers: { "User-Agent": "AapdaSathi-Emergency-App/1.0" }
      });
      if (res.ok) {
        const data = await res.json();
        const city = data.address.city || data.address.town || data.address.county || data.address.state_district || "Detected Location";
        const state = data.address.state || "India";
        this.userLocation.cityName = `${city}, ${state}`;
      }
    } catch (e) {
      console.log("Reverse geocode network fallback used");
    }
  }
}

export const mapService = new MapService();
