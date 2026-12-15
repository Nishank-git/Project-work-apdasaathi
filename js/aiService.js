/**
 * AapdaSathi AI Assistant Service ("Ask AapdaSathi")
 * 
 * =================================================================================
 * 🤖 DEVELOPER INTEGRATION GUIDE: CONNECT YOUR OWN AI MODEL HERE!
 * =================================================================================
 * You can easily plug in Google Gemini, OpenAI, Claude, Groq, or your custom 
 * backend server in the `callExternalAI()` function below.
 * =================================================================================
 */

// Offline Disaster Management Knowledge Base & Heuristic Engine
const OFFLINE_DISASTER_KNOWLEDGE = [
  {
    keywords: ["earthquake", "shaking", "tremor", "bhookamp", "building shaking", "drop cover"],
    title: "🚨 Immediate Earthquake Survival Protocol",
    response: `**URGENT EARTHQUAKE ACTION:**
1. **DROP:** Get down on your hands and knees immediately before the shaking knocks you down.
2. **COVER:** Take cover under a sturdy desk or heavy wooden table. Cover your head and neck with both arms.
3. **HOLD ON:** Hold on to your shelter until shaking completely stops.
4. **DO NOT RUN OUTSIDE** during the shaking. Most injuries occur from falling glass, signs, and masonry bricks.
5. **STAY CLEAR OF:** Windows, exterior walls, and heavy light fixtures.
6. **NEVER USE LIFTS/ELEVATORS.**
7. Once shaking stops, turn off the main gas cylinder and electricity MCB, then evacuate via stairs to open ground.`
  },
  {
    keywords: ["flood", "water rising", "water entering", "baad", "drowning", "submerged"],
    title: "🌊 Critical Flood Emergency Steps",
    response: `**URGENT FLOOD ACTION:**
1. **TURN OFF ELECTRICITY:** Switch off the main MCB breaker immediately to prevent fatal water electrocution.
2. **MOVE TO HIGHER GROUND:** Go to the 1st or 2nd floor, or move to a community pucca shelter.
3. **NEVER WALK OR DRIVE IN WATER:** 6 inches of moving water can sweep an adult; 1-2 feet will float a car.
4. **AVOID WATER CONTACT:** Flood water is mixed with raw sewage, live wires, and displaced reptiles/snakes.
5. **DRINK BOILED WATER ONLY:** Boil for 5-10 minutes or use chlorine tablets.
6. If trapped on a roof, wave a bright cloth or blow an emergency whistle for rescue boats/helicopters.`
  },
  {
    keywords: ["fire", "smoke", "aag", "burning", "cylinder fire", "flame", "trapped in fire"],
    title: "🔥 Urgent Fire & Smoke Escape Guidance",
    response: `**URGENT FIRE ACTION:**
1. **GET LOW & CRAWL:** Toxic smoke and deadly carbon monoxide rise. The coolest, cleanest air is 1-2 feet from the floor.
2. **COVER NOSE & MOUTH:** Use a wet towel or cloth to filter soot particles.
3. **FEEL DOORS BEFORE OPENING:** Use back of hand on the door/handle. If hot, DO NOT OPEN.
4. **IF CLOTHES CATCH FIRE: STOP, DROP & ROLL!** Cover your face with hands and roll on the floor.
5. **DO NOT THROW WATER ON OIL/ELECTRICAL FIRES:** Smother with a damp blanket, baking soda, or use an ABC Fire Extinguisher.
6. **DIAL 101 / 112** as soon as you are in a safe area.`
  },
  {
    keywords: ["gas leak", "lpg", "smell gas", "cylinder leak", "gas smell"],
    title: "⚠️ Dangerous LPG Gas Leak Protocol",
    response: `**DO THIS IMMEDIATELY:**
1. **DO NOT TOUCH ANY ELECTRICAL SWITCHES!** Flipping a light switch ON or OFF produces an invisible spark that can ignite an explosion.
2. **DO NOT USE MATCHES, CANDLES OR MOBILE PHONES** inside the room.
3. **OPEN ALL DOORS & WINDOWS** to allow gas to disperse.
4. **CLOSE REGULATOR VALVE:** Turn off cylinder knob and put the safety cap on.
5. **EVACUATE EVERYONE** out of the house.
6. **DIAL 1906** (All-India 24x7 LPG Emergency Helpline) from outside the house.`
  },
  {
    keywords: ["burn", "scald", "blister", "burned skin", "jal gaya"],
    title: "🩹 Emergency First Aid for Burns",
    response: `**FIRST AID FOR THERMAL BURNS:**
1. **COOL THE BURN:** Hold burned area under gentle, cool running tap water for 10-20 minutes.
2. **DO NOT USE ICE:** Ice damages fragile burnt skin tissue.
3. **DO NOT APPLY TOOTHPASTE, BUTTER OR OIL.**
4. Remove tight rings/watches before swelling begins.
5. Cover gently with sterile non-stick gauze or clean plastic wrap.
6. For burns larger than a palm or on face/joints, go to the nearest Hospital Trauma Centre immediately (Call 108).`
  },
  {
    keywords: ["bleeding", "cut", "wound", "blood", "khun"],
    title: "🩸 Severe Bleeding Control (Stop the Bleed)",
    response: `**TO STOP LIFE-THREATENING BLEEDING:**
1. **DIRECT PRESSURE:** Press firmly on the wound using a clean cloth, sterile gauze, or your bare hands if nothing else is available.
2. **MAINTAIN CONTINUOUS PRESSURE:** Press hard without releasing for at least 5-10 minutes.
3. **DO NOT REMOVE CLOTH:** If blood soaks through, add more cloth on top — do not remove the original clot.
4. **ELEVATE:** Keep the wounded limb raised above heart level if no broken bones.
5. Call 108 or rush to nearest trauma hospital immediately.`
  },
  {
    keywords: ["cpr", "unconscious", "not breathing", "heart attack", "cardiac arrest", "fainted"],
    title: "🫀 Hands-Only CPR for Adults",
    response: `**HANDS-ONLY CPR (100-120 Beats Per Minute):**
1. Check responsiveness: Tap shoulders and shout "Are you OK?".
2. Check for breathing (no normal breathing or only gasping).
3. **CALL 108 / 112 IMMEDIATELY** and request an Ambulance.
4. **POSITION HANDS:** Place the heel of one hand in the center of the chest (between nipples). Place other hand on top and interlock fingers.
5. **PUSH HARD & FAST:** Push down at least 2 inches deep at a rate of 100-120 compressions/min (to the rhythm of song 'Stayin Alive').
6. Allow chest to fully recoil between each compression. Do not stop until paramedics arrive.`
  },
  {
    keywords: ["cyclone", "storm", "hurricane", "toofan", "winds"],
    title: "🌪️ Cyclone & Severe Storm Safety Protocol",
    response: `**CYCLONE SURVIVAL CHECKLIST:**
1. Stay inside the strongest pucca room with no external windows.
2. Disconnect electrical appliances to prevent lightning surges.
3. Keep emergency battery radio tuned to All India Radio / IMD bulletins.
4. **BEWARE THE CALM EYE:** If heavy winds suddenly stop, do NOT go outside. The second half of the storm will return abruptly with ferocious opposite winds.
5. Stay away from glass windows and loose tin roofs.`
  },
  {
    keywords: ["snake", "snakebite", "saamp", "venom"],
    title: "🐍 Emergency Snakebite Management in India",
    response: `**CRITICAL SNAKEBITE DOS & DON'TS:**
1. **IMMOBILIZE THE LIMB:** Keep the bitten limb completely still below heart level (use a splint or sling). Movement spreads venom faster!
2. **REMOVE RINGS/WATCHES/SHOES** before swelling sets in.
3. **RUSH TO NEAREST GOVT HOSPITAL (Call 108):** All district civil hospitals in India stock Polyvalent Anti-Snake Venom (ASV).
4. **DO NOT CUT WOUND, DO NOT SUCK VENOM, DO NOT APPLY TIGHT TOURNIQUET.**
5. Reassure the patient (70% of snakebites are non-venomous or dry bites).`
  }
];

export class AIService {
  constructor() {
    this.speechSynth = window.speechSynthesis || null;
    this.recognition = null;
    this.isListening = false;
    this.isSpeaking = false;
    this.initSpeechRecognition();
  }

  /**
   * Initialize Web Speech Recognition API
   */
  initSpeechRecognition() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      this.recognition = new SpeechRecognition();
      this.recognition.continuous = false;
      this.recognition.interimResults = false;
      this.recognition.lang = "en-IN"; // Supports Indian English, can also switch to 'hi-IN'
    }
  }

  /**
   * Listen for user voice input
   */
  startVoiceInput(onResult, onError, onEnd) {
    if (!this.recognition) {
      if (onError) onError("Voice recognition is not supported in this browser.");
      return;
    }

    this.recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      if (onResult) onResult(transcript);
    };

    this.recognition.onerror = (event) => {
      console.warn("Speech recognition error:", event.error);
      if (onError) onError(event.error);
    };

    this.recognition.onend = () => {
      this.isListening = false;
      if (onEnd) onEnd();
    };

    try {
      this.isListening = true;
      this.recognition.start();
    } catch (e) {
      this.isListening = false;
      if (onError) onError(e.message);
    }
  }

  stopVoiceInput() {
    if (this.recognition && this.isListening) {
      this.recognition.stop();
      this.isListening = false;
    }
  }

  /**
   * Speak text out loud using SpeechSynthesis
   */
  speakText(text, onComplete) {
    if (!this.speechSynth) return;
    this.stopSpeaking();

    // Clean markdown asterisks and hashtags for smooth speech
    const cleanText = text.replace(/[*#_`]/g, "").replace(/\n+/g, ". ");
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.rate = 1.0;
    utterance.pitch = 1.0;
    utterance.lang = "en-IN";

    utterance.onend = () => {
      this.isSpeaking = false;
      if (onComplete) onComplete();
    };

    this.isSpeaking = true;
    this.speechSynth.speak(utterance);
  }

  stopSpeaking() {
    if (this.speechSynth && this.speechSynth.speaking) {
      this.speechSynth.cancel();
      this.isSpeaking = false;
    }
  }

  /**
   * Main AI Responder
   * Checks for developer external API first; otherwise falls back to smart offline disaster heuristics!
   */
  async processQuery(userMessage, context = {}) {
    // 1. Try External AI (Developer API Hook)
    try {
      const externalResponse = await this.callExternalAI(userMessage, context);
      if (externalResponse) {
        return externalResponse;
      }
    } catch (err) {
      console.warn("External AI call failed or not configured, using built-in AapdaSathi emergency engine:", err);
    }

    // 2. Intelligent Built-in Offline Disaster Knowledge Engine
    return this.getOfflineResponse(userMessage, context);
  }

  /**
   * =========================================================================
   * 🛠️ DEVELOPER AI INTEGRATION HOOK:
   * =========================================================================
   * Replace or configure this function with your preferred AI provider!
   * Examples: Google Gemini, OpenAI, Claude, or custom backend.
   */
  async callExternalAI(userPrompt, context = {}) {
    /**
     * EXAMPLE 1: GOOGLE GEMINI API INTEGRATION
     * -------------------------------------------------------------
     * const GEMINI_API_KEY = "YOUR_GEMINI_API_KEY_HERE";
     * if (!GEMINI_API_KEY || GEMINI_API_KEY.includes("YOUR_")) return null;
     * 
     * const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`;
     * const systemPrompt = "You are AapdaSathi AI, an emergency disaster management assistant for India. Give concise, actionable life-saving safety steps.";
     * 
     * const res = await fetch(endpoint, {
     *   method: "POST",
     *   headers: { "Content-Type": "application/json" },
     *   body: JSON.stringify({
     *     contents: [{
     *       parts: [
     *         { text: `${systemPrompt}\nUser Location: ${context.location || "India"}\nQuestion: ${userPrompt}` }
     *       ]
     *     }]
     *   })
     * });
     * const data = await res.json();
     * return data.candidates[0].content.parts[0].text;
     */

    /**
     * EXAMPLE 2: CUSTOM BACKEND API INTEGRATION
     * -------------------------------------------------------------
     * const res = await fetch("/api/ai/ask-aapdasathi", {
     *   method: "POST",
     *   headers: { "Content-Type": "application/json" },
     *   body: JSON.stringify({ prompt: userPrompt, context })
     * });
     * const data = await res.json();
     * return data.reply;
     */

    // Returning null by default falls back to the smart built-in offline engine!
    return null;
  }

  /**
   * Offline Knowledge Matcher
   */
  getOfflineResponse(userMessage, context = {}) {
    const query = userMessage.toLowerCase();

    // Check knowledge base
    for (const item of OFFLINE_DISASTER_KNOWLEDGE) {
      if (item.keywords.some(kw => query.includes(kw))) {
        return item.response;
      }
    }

    // Contextual responses
    if (query.includes("help") || query.includes("sos") || query.includes("emergency") || query.includes("bachao")) {
      return `**🚨 AAPDASATHI EMERGENCY RESPONSE:**
If you are in immediate danger:
1. Tap the **"🚨 I'M IN DANGER"** button on the home screen to send your live GPS location to NDRF & 112.
2. Call **112 (National Emergency Number)** or **108 (Ambulance)** right now.
3. Stay in a safe, structurally stable location.
4. Type your exact situation (e.g. "flood water entering", "earthquake", "fire on 3rd floor", "severe burn") for instant step-by-step guidance.`;
    }

    if (query.includes("kit") || query.includes("bag") || query.includes("essential")) {
      return `**🎒 EMERGENCY GO-BAG ESSENTIALS:**
Every household in India must have a 72-hour survival kit:
- 💧 3-4 Litres Drinking Water per person
- 🥫 Ready-to-eat dry foods (Chana, Almonds, Energy Bars)
- 🩹 First Aid kit with personal prescription medicines
- 🔦 LED Flashlight + High-capacity Power Bank
- 📢 Rescue whistle + Multi-tool knife
- 📄 Waterproof pouch with Aadhaar, ID & Emergency Cash
- Check our **Emergency Kit** tab to inspect and customize your full checklist!`;
    }

    if (query.includes("hospital") || query.includes("shelter") || query.includes("doctor") || query.includes("safe place")) {
      return `**🏥 NEARBY SHELTERS & HOSPITALS:**
You can find all active emergency hospitals, trauma centers, and disaster relief shelters in the **Map** tab.
- Click the **Map** icon below to view distances, available beds, and one-tap GPS navigation!`;
    }

    // Default intelligent disaster assistant reply
    return `**🛡️ AapdaSathi AI Safety Assistant:**
I am here to guide you through any emergency or disaster situation.

You can ask me about:
- **Earthquake, Flood, Fire, Cyclone, Landslide safety steps**
- **First aid for severe bleeding, burns, fractures & CPR**
- **LPG gas leak & chemical hazard protocols**
- **Nearby relief shelters, hospitals & emergency contacts in India**

*In an active life-threatening crisis, always call **112** or tap the **I'm in Danger** SOS button!*`;
  }
}

export const aiService = new AIService();
