/**
 * AapdaSathi Emergency Kit Configuration & Storage Manager
 * 
 * NOTE FOR DEVELOPERS: You can easily add, edit, or customize default items 
 * for any disaster directly in the DEFAULT_KITS object below!
 */

export const DEFAULT_KITS = {
  general: {
    id: "general",
    title: "Basic Emergency Go-Bag",
    subtitle: "Essential survival kit for any sudden disaster (72-hour survival)",
    disaster: "All Disasters",
    badgeColor: "#3b82f6",
    categories: [
      {
        name: "💧 Water & Hydration",
        items: [
          { id: "gen_water_1", name: "Drinking Water Bottles (3-4 Litres per person/day)", quantity: "3-4 Litres", mandatory: true, packed: true, note: "Keep in sturdy, sealed containers" },
          { id: "gen_water_2", name: "Water Purification Tablets or Portable Filter", quantity: "1 Strip / 1 Unit", mandatory: true, packed: true, note: "Chlorine or Halazone tablets" },
          { id: "gen_water_3", name: "Electrolyte Powders / ORS Packets", quantity: "6-8 Packets", mandatory: true, packed: false, note: "Essential to prevent dehydration" }
        ]
      },
      {
        name: "🥫 Food & Nutrition (Ready-to-Eat)",
        items: [
          { id: "gen_food_1", name: "High-Calorie Energy Bars & Dry Fruits (Almonds, Raisins)", quantity: "1 Box / 500g", mandatory: true, packed: true, note: "No cooking required" },
          { id: "gen_food_2", name: "Non-perishable canned food & roasted gram (Chana)", quantity: "3 Days supply", mandatory: true, packed: false, note: "Check expiry dates every 6 months" },
          { id: "gen_food_3", name: "Manual Can Opener & Disposable Utensils", quantity: "1 Set", mandatory: false, packed: false, note: "Stainless steel or tough plastic" }
        ]
      },
      {
        name: "🩹 First Aid & Medicines",
        items: [
          { id: "gen_med_1", name: "Complete First Aid Box (Bandages, Gauze, Antiseptic, Micropore tape)", quantity: "1 Kit", mandatory: true, packed: true, note: "Include Betadine & Burnol ointment" },
          { id: "gen_med_2", name: "Personal Prescription Medications (7-day emergency reserve)", quantity: "7 Days supply", mandatory: true, packed: false, note: "BP, Diabetes, Inhalers, etc." },
          { id: "gen_med_3", name: "Pain Relief (Paracetamol/Ibuprofen) & Antihistamines", quantity: "1 Strip each", mandatory: true, packed: true, note: "Basic OTC medications" }
        ]
      },
      {
        name: "🔦 Lighting, Power & Tools",
        items: [
          { id: "gen_tool_1", name: "High-Beam LED Flashlight with extra batteries", quantity: "1-2 Units", mandatory: true, packed: true, note: "Waterproof torch preferred" },
          { id: "gen_tool_2", name: "High-Capacity Power Bank (10,000mAh+) & Charging Cables", quantity: "1 Unit", mandatory: true, packed: false, note: "Keep charged at all times" },
          { id: "gen_tool_3", name: "Emergency High-Decibel Whistle", quantity: "1 Per Person", mandatory: true, packed: true, note: "Used to signal rescue teams if trapped" },
          { id: "gen_tool_4", name: "Multi-Tool Swiss Army Knife / Plier", quantity: "1 Unit", mandatory: false, packed: false, note: "For cutting ropes, opening cans, basic repairs" },
          { id: "gen_tool_5", name: "Waterproof Matchbox / Lighter & Emergency Candles", quantity: "1 Pack", mandatory: false, packed: true, note: "Keep in zip-lock pouch" }
        ]
      },
      {
        name: "📄 Documents, Cash & Communication",
        items: [
          { id: "gen_doc_1", name: "Waterproof Pouch with Aadhaar, Voter ID, Insurance & Property papers", quantity: "All originals/copies", mandatory: true, packed: false, note: "Also keep encrypted digital copies" },
          { id: "gen_doc_2", name: "Emergency Cash (Small currency notes: ₹50, ₹100, ₹500)", quantity: "₹2,000 - ₹5,000", mandatory: true, packed: false, note: "ATMs and online UPI will not work in power outage" },
          { id: "gen_doc_3", name: "Laminated Emergency Contact List (Family, Doctor, NDRF)", quantity: "1 Card", mandatory: true, packed: true, note: "Written on paper if phone battery dies" }
        ]
      },
      {
        name: "🧥 Warmth, Clothing & Sanitation",
        items: [
          { id: "gen_wear_1", name: "Emergency Mylar Space Thermal Blanket", quantity: "2 Units", mandatory: true, packed: true, note: "Reflects 90% body heat, lightweight" },
          { id: "gen_wear_2", name: "Sturdy Shoes & Rain Poncho / Jacket", quantity: "1 Set per person", mandatory: true, packed: false, note: "Protect feet against glass/debris" },
          { id: "gen_wear_3", name: "Hand Sanitizer, Wet Wipes & N95 Dust Masks", quantity: "1 Pack each", mandatory: true, packed: true, note: "Prevents infection & toxic dust inhalation" }
        ]
      }
    ]
  },
  flood: {
    id: "flood",
    title: "Flood & Heavy Inundation Kit",
    subtitle: "Supplies for monsoon waterlogging, flash floods & cyclones",
    disaster: "Flood & Waterlogging",
    badgeColor: "#0284c7",
    categories: [
      {
        name: "🌊 Water Safety & Flotation",
        items: [
          { id: "fld_1", name: "Inflatable Life Jackets / Buoyancy Vests", quantity: "1 Per person", mandatory: true, packed: false, note: "Vital for non-swimmers and children" },
          { id: "fld_2", name: "Heavy Duty Dry Bags (Waterproof Backpacks)", quantity: "2 Bags", mandatory: true, packed: true, note: "Keeps phone, medicines, and food 100% dry" },
          { id: "fld_3", name: "Sturdy Nylon Climbing Rope (20-30 Meters)", quantity: "1 Bundle", mandatory: true, packed: false, note: "To anchor family members or pull across currents" }
        ]
      },
      {
        name: "🥾 Protection & Footwear",
        items: [
          { id: "fld_4", name: "High-Ankle Rubber Gumboots (Water boots)", quantity: "1 Pair", mandatory: true, packed: false, note: "Prevents snake bites and sewage infection" },
          { id: "fld_5", name: "Waterproof LED Headlamp (Hands-Free)", quantity: "1 Unit", mandatory: true, packed: true, note: "Frees up hands for climbing or wading" },
          { id: "fld_6", name: "Mosquito Repellent Cream (Odomos) & Anti-fungal Powder", quantity: "2 Tubes", mandatory: true, packed: true, note: "High risk of vector-borne diseases in floodwaters" }
        ]
      },
      {
        name: "💧 Water Purification & Disinfection",
        items: [
          { id: "fld_7", name: "Chlorine Disinfection Tablets (Halazone / Aquatabs)", quantity: "2 Strips", mandatory: true, packed: true, note: "Flood water is heavily contaminated with sewage" },
          { id: "fld_8", name: "Bleach powder or Dettol liquid", quantity: "1 Small Bottle", mandatory: false, packed: false, note: "For surface cleaning after water recedes" }
        ]
      }
    ]
  },
  earthquake: {
    id: "earthquake",
    title: "Earthquake Survival Kit",
    subtitle: "Supplies for structural tremors, building evacuation & debris rescue",
    disaster: "Earthquake & Building Collapse",
    badgeColor: "#475569",
    categories: [
      {
        name: "🪖 Head & Physical Protection",
        items: [
          { id: "eq_1", name: "Hard Hat / Safety Helmet", quantity: "1 Per person", mandatory: true, packed: false, note: "Guards head against falling ceiling plaster, brick & glass" },
          { id: "eq_2", name: "Heavy Duty Leather Work Gloves", quantity: "2 Pairs", mandatory: true, packed: true, note: "Protect hands when moving sharp rubble" },
          { id: "eq_3", name: "Safety Goggles / Eye Protection Glasses", quantity: "2 Pairs", mandatory: true, packed: true, note: "Blocks airborne cement and concrete dust" }
        ]
      },
      {
        name: "📢 Signaling & Escape Tools",
        items: [
          { id: "eq_4", name: "High-Decibel Rescue Whistle (Pealess design)", quantity: "1 Per Person", mandatory: true, packed: true, note: "Preserves your voice while trapped under rubble" },
          { id: "eq_5", name: "Mini Crowbar or Pry Bar", quantity: "1 Unit", mandatory: false, packed: false, note: "To pry jammed doors or window frames open" },
          { id: "eq_6", name: "Gas Shutoff Wrench / Adjustable Spanner", quantity: "1 Unit", mandatory: true, packed: false, note: "To quickly shut off main LPG cylinder / gas pipeline" }
        ]
      },
      {
        name: "😷 Dust & Respiratory Protection",
        items: [
          { id: "eq_7", name: "N95 / N99 Particulate Respirator Masks", quantity: "10 Masks", mandatory: true, packed: true, note: "Critical to avoid inhaling hazardous silica dust" },
          { id: "eq_8", name: "Emergency Glow Sticks (Chemical Light Sticks)", quantity: "4 Sticks", mandatory: true, packed: true, note: "Safe light source where gas leak may cause sparks" }
        ]
      }
    ]
  },
  cyclone: {
    id: "cyclone",
    title: "Cyclone & Severe Storm Kit",
    subtitle: "Supplies for extreme wind gusts, storm surges & power grid collapse",
    disaster: "Cyclone & Storm Surge",
    badgeColor: "#7c3aed",
    categories: [
      {
        name: "📻 Weather Monitoring & Power",
        items: [
          { id: "cyc_1", name: "Battery Powered / Hand Crank AM/FM Radio", quantity: "1 Unit", mandatory: true, packed: true, note: "To receive All India Radio / IMD cyclone bulletins" },
          { id: "cyc_2", name: "Extra D / AA Batteries in sealed pack", quantity: "2 Packs", mandatory: true, packed: true, note: "Power grids often stay down for 5-10 days" },
          { id: "cyc_3", name: "Solar Powered Lantern / Emergency Light", quantity: "1 Unit", mandatory: true, packed: false, note: "Rechargeable during daytime" }
        ]
      },
      {
        name: "🏠 Home Structural Securing",
        items: [
          { id: "cyc_4", name: "Heavy Duty Duct Tape & Tarpaulin Sheet (Plastic Sheet)", quantity: "2 Rolls / 1 Tarp", mandatory: true, packed: true, note: "To tape glass windows (X pattern) and cover roof leaks" },
          { id: "cyc_5", name: "Heavy Sandbags / Anchor Ties", quantity: "As needed", mandatory: false, packed: false, note: "Secure tin sheets and solar panels" }
        ]
      }
    ]
  },
  fire: {
    id: "fire",
    title: "Fire & Smoke Escape Kit",
    subtitle: "Supplies for residential, kitchen & high-rise fire emergencies",
    disaster: "Urban & High-Rise Fire",
    badgeColor: "#dc2626",
    categories: [
      {
        name: "🧯 Fire Fighting & Smoke Escape",
        items: [
          { id: "fire_1", name: "Fire Extinguisher (ABC Dry Powder Type, 2kg+)", quantity: "1-2 Units", mandatory: true, packed: true, note: "Effective for solid, liquid, and electrical fires" },
          { id: "fire_2", name: "Fire Escape Smoke Hood / Filter Mask", quantity: "1 Per person", mandatory: true, packed: false, note: "Filters carbon monoxide and toxic smoke for 15-30 mins" },
          { id: "fire_3", name: "Fire Resistant Fiberglass Blanket (1.2m x 1.8m)", quantity: "1-2 Blankets", mandatory: true, packed: true, note: "To smother cooking oil fires or wrap person to escape" }
        ]
      },
      {
        name: "🩹 Burn Treatment First Aid",
        items: [
          { id: "fire_4", name: "Burn Free Gel / Hydrogel Dressings", quantity: "3 Packs", mandatory: true, packed: true, note: "Instant cooling and pain relief without sticking" },
          { id: "fire_5", name: "Sterile Non-Adherent Gauze Pads", quantity: "5 Packs", mandatory: true, packed: true, note: "To cover 1st and 2nd degree burns safely" }
        ]
      }
    ]
  }
};

const STORAGE_KEY = "aapdasathi_emergency_kits_data_v1";

/**
 * Load user's emergency kit data from LocalStorage or initialize with defaults.
 */
export function getEmergencyKits() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      return JSON.parse(saved);
    }
  } catch (e) {
    console.error("Error reading emergency kits from storage:", e);
  }
  // Initialize default clone
  const initial = JSON.parse(JSON.stringify(DEFAULT_KITS));
  saveEmergencyKits(initial);
  return initial;
}

/**
 * Save updated kit data to LocalStorage
 */
export function saveEmergencyKits(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (e) {
    console.error("Error saving emergency kits:", e);
  }
}

/**
 * Toggle an item's packed status
 */
export function toggleKitItemPacked(kitId, itemId) {
  const kits = getEmergencyKits();
  if (!kits[kitId]) return null;

  for (const cat of kits[kitId].categories) {
    for (const item of cat.items) {
      if (item.id === itemId) {
        item.packed = !item.packed;
        saveEmergencyKits(kits);
        return { kits, item };
      }
    }
  }
  return null;
}

/**
 * Add a custom item to a kit category
 */
export function addCustomKitItem(kitId, categoryIndex, itemName, quantity, note) {
  const kits = getEmergencyKits();
  if (!kits[kitId] || !kits[kitId].categories[categoryIndex]) return false;

  const newItem = {
    id: `custom_${Date.now()}`,
    name: itemName,
    quantity: quantity || "1 Unit",
    mandatory: false,
    packed: true,
    note: note || "Custom item added by user"
  };

  kits[kitId].categories[categoryIndex].items.push(newItem);
  saveEmergencyKits(kits);
  return newItem;
}

/**
 * Calculate completion metrics for a kit
 */
export function getKitProgress(kit) {
  let total = 0;
  let packed = 0;
  let mandatoryTotal = 0;
  let mandatoryPacked = 0;

  for (const cat of kit.categories) {
    for (const item of cat.items) {
      total++;
      if (item.packed) packed++;
      if (item.mandatory) {
        mandatoryTotal++;
        if (item.packed) mandatoryPacked++;
      }
    }
  }

  const percentage = total > 0 ? Math.round((packed / total) * 100) : 0;
  return {
    total,
    packed,
    mandatoryTotal,
    mandatoryPacked,
    percentage,
    isReady: mandatoryTotal === mandatoryPacked && mandatoryTotal > 0
  };
}
