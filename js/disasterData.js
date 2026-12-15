/**
 * AapdaSathi Comprehensive Disaster Management & Mitigation Knowledge Base
 * Follows National Disaster Management Authority (NDMA) & SDMA Guidelines
 */

export const DISASTERS_DATA = {
  earthquake: {
    id: "earthquake",
    name: "Earthquake",
    hindiName: "भूकंप",
    tagline: "Drop, Cover, and Hold On! Protect head & neck immediately.",
    color: "#334155",
    gradient: "linear-gradient(135deg, #1e293b 0%, #475569 100%)",
    iconBg: "#f1f5f9",
    iconColor: "#334155",
    badge: "Structural Risk",
    riskLevel: "High Velocity Hazard",
    svgIcon: `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 21h18M5 21V7l7-4 7 4v14M9 10v2M15 10v2M9 16v2M15 16v2M2 14l3-2 3 3 4-4 4 4 3-2 3 2"/></svg>`,
    before: [
      { title: "Secure Heavy Furniture", desc: "Fasten tall bookshelves, water heaters, AC units, and ceiling fans to wall studs with L-brackets." },
      { title: "Identify Safe Spots in Every Room", desc: "Under sturdy desks, interior load-bearing walls, away from glass windows and hanging objects." },
      { title: "Practice 'Drop, Cover, Hold On'", desc: "Conduct regular earthquake evacuation drills with all family members." },
      { title: "Know Main Utility Shutoffs", desc: "Learn how and where to immediately turn off the main electricity breaker and cooking gas (LPG) cylinder valve." }
    ],
    during: [
      { title: "If Indoors: DROP, COVER, HOLD ON", desc: "Drop onto hands and knees. Take cover under a sturdy desk/table. Hold on until shaking completely stops. Cover head and neck with arms if no table is nearby." },
      { title: "Stay AWAY from Glass & Exterior Walls", desc: "Windows, mirrors, glass partitions, and exterior brick façades are the first to shatter and collapse." },
      { title: "DO NOT Use Elevators / Lifts", desc: "Power lines will fail and lifts will get stuck between floors. Always use emergency stairwells only after tremors cease." },
      { title: "If Outdoors: Move to Open Ground", desc: "Move away from buildings, streetlights, overhead high-voltage power cables, and flyovers." },
      { title: "If Driving: Pull Over Safely", desc: "Stop at a clear roadside away from bridges, flyovers, trees, and signboards. Keep seatbelt on inside vehicle until shaking ends." }
    ],
    after: [
      { title: "Check for Gas Leaks Immediately", desc: "If you smell LPG or hear a hissing noise, open windows immediately, do NOT operate any electrical switches or matchsticks, and evacuate." },
      { title: "Expect Severe Aftershocks", desc: "Secondary tremors often trigger collapse of already weakened masonry. Remain alert for hours/days." },
      { title: "Wear Heavy Shoes & Work Gloves", desc: "Never walk barefoot amid broken glass, nails, and concrete shards." },
      { title: "Leave Building if Visible Cracks Appear", desc: "Evacuate high-rises using stairs to designated open assembly zones." }
    ],
    dos: [
      "DROP to your hands and knees before the earthquake knocks you down.",
      "COVER your head and neck with a sturdy pillow, bag, or under heavy wooden furniture.",
      "HOLD ON to your shelter until shaking stops.",
      "Turn off the gas cylinder regulator immediately if accessible.",
      "Use battery torch instead of candles to inspect damage (prevents gas explosion)."
    ],
    donts: [
      "DO NOT run outside during active shaking — falling glass and masonry kill most victims.",
      "DO NOT stand in doorways — modern doors do not provide structural protection.",
      "DO NOT use elevators/lifts under any circumstances.",
      "DO NOT ignite matches, lighters, or light switches until you confirm NO gas leak.",
      "DO NOT spread unverified rumors on social media."
    ],
    emergencyHelpline: "1078 (NDMA) / 112",
    audioTip: "Earthquake alert! Drop down to your knees immediately, cover your head and neck under a sturdy table, and hold on tight until all shaking stops. Do not run outside while ground is shaking."
  },

  flood: {
    id: "flood",
    name: "Flood",
    hindiName: "बाढ़ व जलभराव",
    tagline: "Move to higher ground. Turn off electricity. Never walk or drive in moving flood water!",
    color: "#0284c7",
    gradient: "linear-gradient(135deg, #0369a1 0%, #0284c7 100%)",
    iconBg: "#e0f2fe",
    iconColor: "#0284c7",
    badge: "Water Inundation",
    riskLevel: "Rapid Submersion",
    svgIcon: `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 15c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2M3 19c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2M3 11c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2M12 3l7 6H5l7-6z"/></svg>`,
    before: [
      { title: "Know Elevation & Flood Risk Zone", desc: "Identify nearby elevated municipal shelters, multi-storey community centres, and higher ground routes." },
      { title: "Elevate Electrical Sockets & Valuables", desc: "Move critical electrical appliances, documents, and emergency supplies to upper floors or attics." },
      { title: "Store Clean Drinking Water Reserve", desc: "Municipal tap water gets contaminated rapidly during floods. Store 10-20 litres per family in sealed drums." }
    ],
    during: [
      { title: "Turn Off Main Power Switch (MCB)", desc: "Electrocution in submerged ground water is one of the highest causes of flood fatalities." },
      { title: "Never Walk or Swim in Flowing Water", desc: "Just 6 inches (15 cm) of fast-moving water can knock an adult down. Flood water contains open manholes and sewage." },
      { title: "Never Drive Through Flooded Roads", desc: "Turn Around, Don't Drown! 1-2 feet of water can float cars, SUVs, and sweep them into deep canals." },
      { title: "Move to Highest Room or Roof", desc: "If trapped in building, move to the roof with signaling cloth/whistle. Do not climb into enclosed closed attics without roof exits." }
    ],
    after: [
      { title: "Boil or Chlorinate Drinking Water", desc: "Never drink tap water without boiling for minimum 5-10 minutes or using water purification tablets." },
      { title: "Beware of Snakes and Reptiles", desc: "Displaced venomous snakes (Cobras, Vipers) take refuge in dry homes and mattresses after floods." },
      { title: "Do NOT Turn On Electrical Appliances", desc: "Ensure wiring is thoroughly dried and certified by an electrician before restoring power." }
    ],
    dos: [
      "Evacuate immediately if local authorities issue orange/red flood warnings.",
      "Switch off main electrical fuse / MCB and disconnect inverter batteries.",
      "Keep emergency bag, Aadhaar cards, and medicines in waterproof ziplock bags.",
      "Use bamboo sticks to probe water depth and detect open drains while walking.",
      "Drink only boiled or chlorine-purified water."
    ],
    donts: [
      "DO NOT drive your two-wheeler or car into submerged roads or underpasses.",
      "DO NOT touch fallen electric poles, dangling wires, or submerged transformers.",
      "DO NOT allow children to play or swim in flood water.",
      "DO NOT eat food that has come into direct contact with flood water.",
      "DO NOT ignore official evacuation orders from NDRF and District Administration."
    ],
    emergencyHelpline: "1070 (State Emergency) / 112",
    audioTip: "Flood warning in effect! Switch off main electricity breaker immediately. Move your family to higher floors or nearest relief shelter. Do not drive or walk through flood waters."
  },

  fire: {
    id: "fire",
    name: "Fire & Smoke",
    hindiName: "आग व धुआं",
    tagline: "Stay low, crawl under toxic smoke. If clothes catch fire: Stop, Drop, and Roll!",
    color: "#dc2626",
    gradient: "linear-gradient(135deg, #991b1b 0%, #dc2626 100%)",
    iconBg: "#fee2e2",
    iconColor: "#dc2626",
    badge: "Thermal Hazard",
    riskLevel: "Extreme Toxic Smoke",
    svgIcon: `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2c0 4-4 6-4 10a6 6 0 0012 0c0-4-4-6-4-10z"/><path d="M12 12c0 2-2 3-2 5a3 3 0 006 0c0-2-2-3-2-5z"/></svg>`,
    before: [
      { title: "Install Smoke Alarms & Check Extinguishers", desc: "Keep an ABC type fire extinguisher in the kitchen and verify pressure gauge monthly." },
      { title: "Map 2 Fire Exits from Every Room", desc: "Ensure emergency staircases and balcony grills are never locked or blocked with junk." },
      { title: "Regular LPG Hose & Regulator Inspection", desc: "Replace orange Suraksha LPG hose every 3 years; check for leaks with soapy water, never matches." }
    ],
    during: [
      { title: "Get Low and Crawl Under Smoke", desc: "Toxic gases (carbon monoxide) and hot smoke rise to the ceiling. The cleanest, coolest breathable air is within 1-2 feet of the floor." },
      { title: "Feel Closed Doors with Back of Hand", desc: "If the door handle is hot, DO NOT OPEN IT — fire is on the other side. Use secondary escape route." },
      { title: "Stop, Drop, and Roll if Clothes Catch Fire", desc: "Cover face with hands, drop immediately to floor, and roll back and forth to extinguish flames." },
      { title: "Never Use Elevators / Lifts", desc: "Elevator shafts act as chimneys filling with lethal smoke; power will trip, leaving you trapped." }
    ],
    after: [
      { title: "Cool Burns Under Running Tap Water", desc: "Run cool water over burns for 10-15 minutes. Never apply ice, butter, or toothpaste." },
      { title: "Do NOT Re-enter Burning Building", desc: "Once out, stay out. Inform arriving firefighters of anyone unaccounted for." }
    ],
    dos: [
      "Raise alarm immediately: shout 'FIRE! FIRE!' and dial 101 / 112.",
      "Cover nose and mouth with a wet handkerchief or cloth to filter toxic particulate soot.",
      "Close doors behind you as you evacuate to slow down the fire spread.",
      "Use emergency staircases only.",
      "If trapped in a room, seal gaps under door with wet towels and signal at the window."
    ],
    donts: [
      "DO NOT use elevators during a fire evacuation.",
      "DO NOT stop to collect jewelry, laptops, or belongings.",
      "DO NOT throw water on electrical or hot cooking oil fires (use fire blanket or dry chemical extinguisher).",
      "DO NOT open hot doors.",
      "DO NOT jump from high floors unless instructed by fire rescue inflatable cushions."
    ],
    emergencyHelpline: "101 (Fire Brigade) / 112",
    audioTip: "Fire emergency! Crawl low on hands and knees under the smoke. Cover your face with a wet cloth and evacuate via stairs. Do not use elevators."
  },

  cyclone: {
    id: "cyclone",
    name: "Cyclone & Storm",
    hindiName: "चक्रवात व समुद्री तूफान",
    tagline: "Secure roofs, stay indoors in the strongest central room away from glass.",
    color: "#7c3aed",
    gradient: "linear-gradient(135deg, #5b21b6 0%, #7c3aed 100%)",
    iconBg: "#ede9fe",
    iconColor: "#7c3aed",
    badge: "High Wind Velocity",
    riskLevel: "Category 1-5 Storm",
    svgIcon: `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3a9 9 0 019 9c0 4-3 7-7 8a9 9 0 01-9-9c0-4 3-7 7-8z"/><path d="M12 7a5 5 0 015 5 5 5 0 01-5 5 5 5 0 01-5-5 5 5 0 015-5z"/></svg>`,
    before: [
      { title: "Trim Overhanging Tree Branches", desc: "Prune dead branches near power lines, car parking, and roofs." },
      { title: "Board Up / Tape Glass Windows", desc: "Tape large glass panes diagonally with heavy adhesive tape to reduce flying glass shards." },
      { title: "Charge Phones & Battery Radios", desc: "Coastal cyclones cause severe power and mobile tower outages lasting multiple days." }
    ],
    during: [
      { title: "Stay in the Strongest Central Room", desc: "Remain inside a concrete pucca room with no exterior glass windows." },
      { title: "Beware the 'Eye of the Storm'", desc: "If winds suddenly stop and sky clears, the eye is passing overhead. Violent destructive winds will resume suddenly from the opposite direction." },
      { title: "Disconnect TV Antenna & Power Plugs", desc: "Prevents high-voltage lightning power surges from burning house wiring." }
    ],
    after: [
      { title: "Watch for Dangling Wires & Uprooted Poles", desc: "Do not touch live downed wires or metal fences touching wires." },
      { title: "Avoid Sightseeing at Sea Beache", desc: "Storm surges and massive rogue waves continue for hours after landfall." }
    ],
    dos: [
      "Follow official Indian Meteorological Department (IMD) cyclone bulletins on radio/AapdaSathi.",
      "Anchor loose tin roofs, solar panels, and water tanks with heavy ropes/sandbags.",
      "Store dry ration and drinking water for at least 7 days.",
      "Keep cattle/pets untied so they can escape rising storm surges.",
      "Move to pucca cyclone relief shelters if residing in kuccha/thatched homes."
    ],
    donts: [
      "DO NOT venture out to sea or beaches during cyclone alert warnings.",
      "DO NOT believe or forward social media rumors regarding storm track.",
      "DO NOT park vehicles under large old trees, tin sheds, or advertising hoardings.",
      "DO NOT leave shelter during the temporary calm of the storm eye."
    ],
    emergencyHelpline: "1070 (SDMA) / 112",
    audioTip: "Cyclone landfall imminent! Stay indoors in a safe interior room. Keep battery radio on and do not step outside even if wind temporarily goes calm."
  },

  landslide: {
    id: "landslide",
    name: "Landslide",
    hindiName: "भूस्खलन व मलबे का गिरना",
    tagline: "Watch for cracked slopes and muddy river swells. Evacuate valley paths.",
    color: "#15803d",
    gradient: "linear-gradient(135deg, #14532d 0%, #15803d 100%)",
    iconBg: "#dcfce7",
    iconColor: "#15803d",
    badge: "Geological Hazard",
    riskLevel: "Sudden Slope Failure",
    svgIcon: `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 20l7-10 5 6 3-4 5 8H2z"/><path d="M14 8l2-3 2 3h-4z"/></svg>`,
    before: [
      { title: "Recognize Early Warning Signs", desc: "Doors/windows sticking in frames, new cracks in building plaster, tilting utility poles and trees." },
      { title: "Monitor Sudden Stream Color Change", desc: "Sudden muddying or drying up of hill streams indicates upstream landslide dams that may burst." }
    ],
    during: [
      { title: "Move Out of the Path of Debris Flow", desc: "Evacuate immediately perpendicular to the slide direction towards stable ridgelines." },
      { title: "Curl into a Tight Ball if Trapped", desc: "Protect your skull and chest if mud and rocks begin sliding over your location." }
    ],
    after: [
      { title: "Stay Away from Slide Area", desc: "Secondary landslides commonly occur hours or days after the initial slope collapse." }
    ],
    dos: [
      "Evacuate hill slopes immediately during intense torrential monsoon rainfall.",
      "Listen for unusual sounds like trees cracking, boulders knocking together, or roaring mudflow.",
      "Inform district control room (1077) if you spot fresh hillside tension fissures."
    ],
    donts: [
      "DO NOT construct homes near steep slopes or natural drainage ravines.",
      "DO NOT cross bridges over swollen, mud-choked mountain torrents.",
      "DO NOT return to hill slope buildings until cleared by geologists."
    ],
    emergencyHelpline: "1077 (District Control) / 112",
    audioTip: "Landslide warning in hilly area! If you hear rumbling sounds or see cracks widening on slopes, evacuate immediately towards higher stable ridges."
  },

  tsunami: {
    id: "tsunami",
    name: "Tsunami",
    hindiName: "सुनामी",
    tagline: "Severe undersea quake? Sea receding rapidly? Run to high ground (30m+ height)!",
    color: "#0f766e",
    gradient: "linear-gradient(135deg, #134e4a 0%, #0f766e 100%)",
    iconBg: "#ccfbf1",
    iconColor: "#0f766e",
    badge: "Oceanic Surge",
    riskLevel: "Mega Wave Hazard",
    svgIcon: `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 17c3 0 3-4 6-4s3 4 6 4 3-4 6-4 3 4 4 4M2 12c3 0 3-4 6-4s3 4 6 4 3-4 6-4 3 4 4 4M2 21c3 0 3-2 6-2s3 2 6 2 3-2 6-2 3 2 4 2"/></svg>`,
    before: [
      { title: "Know Coastal Evacuation Routes", desc: "Identify routes leading at least 2 km inland or 30 meters above sea level." }
    ],
    during: [
      { title: "If Sea Recedes Abnormally: RUN INLAND", desc: "A sudden retreat of the ocean exposing fish and sea floor is nature's urgent tsunami warning. The giant wave arrives within 5-15 minutes." },
      { title: "Head for High Ground Immediately", desc: "Climb reinforced concrete multi-storey buildings (3rd floor or higher) if inland escape is cut off." }
    ],
    after: [
      { title: "Wait for Official All-Clear from INCOIS", desc: "Tsunami is a series of waves over several hours; subsequent waves are often much larger than the first." }
    ],
    dos: [
      "Move inland immediately after feeling a strong earthquake on the coast.",
      "Climb to the 3rd floor or roof of concrete buildings if unable to reach high hills.",
      "Stay away from beaches until authorities confirm all waves have subsided."
    ],
    donts: [
      "DO NOT go to the beach to watch the receding water or incoming wave.",
      "DO NOT return to low-lying coastal areas after the first wave passes."
    ],
    emergencyHelpline: "1078 (NDMA / INCOIS) / 112",
    audioTip: "Tsunami alert! If the ocean draws back suddenly, do not wait. Run immediately inland to high ground at least thirty meters above sea level."
  },

  heatwave: {
    id: "heatwave",
    name: "Heatwave",
    hindiName: "अत्यधिक गर्मी व लू",
    tagline: "Stay hydrated with ORS, lemon water & buttermilk. Avoid direct sun from 12 PM - 4 PM.",
    color: "#ea580c",
    gradient: "linear-gradient(135deg, #9a3412 0%, #ea580c 100%)",
    iconBg: "#ffedd5",
    iconColor: "#ea580c",
    badge: "Extreme Temperature",
    riskLevel: "Heat Stroke Risk",
    svgIcon: `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>`,
    before: [
      { title: "Prepare Electrolytes & Traditional Coolers", desc: "Keep ORS, Glucose, Aam Panna, Chaas (Buttermilk), and Coconut water ready at home." }
    ],
    during: [
      { title: "Drink Water Frequently Even if Not Thirsty", desc: "Sip water every 20-30 minutes. Wear light, loose-fitting cotton clothing and cover head." },
      { title: "Identify Heat Stroke Symptoms", desc: "High body temperature (>103°F / 39.4°C), red hot dry skin (no sweating), rapid pulse, dizziness, and confusion." },
      { title: "First Aid for Heat Stroke", desc: "Move patient to shade/AC, apply cold wet towels or ice packs to neck, armpits, and groin. Call 108 immediately." }
    ],
    after: [
      { title: "Gradual Rehydration", desc: "Rehydrate with electrolyte fluids; avoid alcohol, carbonated sodas, and excessive tea/coffee." }
    ],
    dos: [
      "Cover head with cap, umbrella, or cloth when stepping out.",
      "Keep domestic pets in cool shaded areas with plenty of fresh water.",
      "Use curtains and window shades to block direct solar radiation during peak hours."
    ],
    donts: [
      "DO NOT leave infants, children, or pets inside locked parked cars — temperatures reach lethal levels within 10 minutes.",
      "DO NOT perform strenuous physical work in direct sunlight between 12 PM and 4 PM.",
      "DO NOT consume stale roadside cut fruits and unhygienic ice."
    ],
    emergencyHelpline: "108 (Ambulance) / 112",
    audioTip: "Extreme heatwave alert! Stay hydrated, drink ORS and lemon water frequently, and avoid direct exposure to sunlight during afternoon hours."
  },

  chemical: {
    id: "chemical",
    name: "Chemical & Gas Leak",
    hindiName: "गैस रिसाव व रासायनिक खतरा",
    tagline: "Cover nose with wet cloth, move UPWIND and cross-wind away from the plume.",
    color: "#b45309",
    gradient: "linear-gradient(135deg, #78350f 0%, #b45309 100%)",
    iconBg: "#fef3c7",
    iconColor: "#b45309",
    badge: "Toxic Inhalation",
    riskLevel: "Industrial / LPG Leak",
    svgIcon: `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 2v7.31M14 9.3V2M8.5 2h7M14 9.3a6.5 6.5 0 11-4 0M5.52 16h12.96"/></svg>`,
    before: [
      { title: "Know LPG & Industrial Protocols", desc: "Keep 1906 (LPG Leak helpline) saved; inspect gas pipelines and cylinders regularly." }
    ],
    during: [
      { title: "Cover Face with Wetted Cloth / Towel", desc: "Water dissolves and traps water-soluble toxic gases (like Ammonia and Chlorine) and acts as an immediate filter." },
      { title: "Move UPWIND (Against the Wind Direction)", desc: "Observe smoke or flag direction. Never run downwind in the path of the drifting toxic cloud." },
      { title: "Shelter in Place: Seal Windows & Doors", desc: "If trapped indoors, close all windows, doors, and AC vents. Seal gaps with wet bedsheets and duct tape." },
      { title: "For LPG Leaks at Home", desc: "Open all doors and windows. DO NOT flip any electrical light switches or use phones inside the kitchen." }
    ],
    after: [
      { title: "Flush Eyes with Copious Clean Water", desc: "Wash eyes and exposed skin under running water for at least 15 minutes." }
    ],
    dos: [
      "Place a wet towel over your nose and mouth immediately.",
      "Run cross-wind or upwind to get away from the toxic plume.",
      "Turn off the LPG cylinder knob with the safety cap immediately if accessible.",
      "Seek emergency medical treatment at nearest hospital (108) if experiencing burning eyes or throat."
    ],
    donts: [
      "DO NOT turn ON or OFF any electrical switches in a gas leak area (a tiny spark triggers an explosion).",
      "DO NOT run downwind in the direction the wind is blowing the gas cloud.",
      "DO NOT touch leaking chemical containers or liquids with bare hands."
    ],
    emergencyHelpline: "1906 (LPG Emergency) / 112 / 101",
    audioTip: "Gas leak alert! Place a wet cloth over your nose and mouth right now. Move upwind away from the direction the gas is blowing. Do not touch any electrical switches."
  }
};
