/**
 * AapdaSathi - Main Application Controller & Router
 */

import { DEFAULT_KITS, getEmergencyKits, toggleKitItemPacked, addCustomKitItem, getKitProgress } from "./emergencyKitData.js";
import { DISASTERS_DATA } from "./disasterData.js";
import { sosService, INDIA_EMERGENCY_CONTACTS } from "./sosService.js";
import { mapService, PRESET_CITIES } from "./mapService.js";
import { aiService } from "./aiService.js";
import { profileService } from "./profileService.js";
import { safetyStatusService } from "./safetyStatusService.js";

class AapdaSathiApp {
  constructor() {
    this.currentScreen = "screen-home";
    this.selectedKitId = "general";
    this.selectedDisasterId = "earthquake";
    this.selectedDisasterPhase = "during";
    this.isTorchActive = false;
    this.isSirenActive = false;

    this.init();
  }

  init() {
    this.initClock();
    this.initNavigation();
    this.initHomeScreen();
    this.initSOSModal();
    this.initMapScreen();
    this.initAIScreen();
    this.initKitScreen();
    this.initLearnScreen();
    this.initDisasterDetailScreen();
    this.initSafetyStatusScreen();
    this.initProfileScreen();
    this.initModals();

    // Initial system diagnostics check
    this.updateSystemReadiness();
  }

  /**
   * Status Bar Clock Updater
   */
  initClock() {
    const clock = document.getElementById("statusClock");
    const update = () => {
      const now = new Date();
      let hours = now.getHours();
      let minutes = now.getMinutes();
      const ampm = hours >= 12 ? "" : "";
      hours = hours % 12 || 12;
      clock.textContent = `${hours}:${minutes < 10 ? "0" + minutes : minutes}`;
    };
    update();
    setInterval(update, 30000);
  }

  /**
   * Navigation & Screen Switcher
   */
  initNavigation() {
    // Bottom Nav Tabs
    const navTabs = document.querySelectorAll(".nav-tab-item");
    navTabs.forEach(tab => {
      tab.addEventListener("click", () => {
        const target = tab.getAttribute("data-target");
        this.navigateTo(target);
      });
    });

    // Back to Home buttons on sub-screens
    document.querySelectorAll(".nav-back-home-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        this.navigateTo("screen-home");
      });
    });

    // Quick Action 1: Ask AapdaSathi -> AI Screen
    document.getElementById("quickActionAI").addEventListener("click", () => {
      this.navigateTo("screen-ai");
    });

    // Quick Action 2: Safe Places -> Map Screen
    document.getElementById("quickActionSafePlaces").addEventListener("click", () => {
      this.navigateTo("screen-map");
      setTimeout(() => {
        mapService.initMap("safePlacesMap", (loc) => this.onLocationUpdated(loc));
      }, 100);
    });

    // Quick Action 3: Emergency Kit -> Kit Screen
    document.getElementById("quickActionKit").addEventListener("click", () => {
      this.navigateTo("screen-emergency-kit");
    });

    // Quick Action 4: Learn & Prepare -> Learn Screen
    document.getElementById("quickActionLearn").addEventListener("click", () => {
      this.navigateTo("screen-learn-prepare");
    });

    // View All Quick Actions
    document.getElementById("viewAllQuickActions").addEventListener("click", () => {
      this.navigateTo("screen-learn-prepare");
    });

    // Home Safety Status Card Click -> Safety Status Screen
    document.getElementById("homeSafetyStatusCard").addEventListener("click", () => {
      this.navigateTo("screen-safety-status");
    });

    // Learn more disasters link
    document.getElementById("learnMoreDisastersBtn").addEventListener("click", () => {
      this.navigateTo("screen-learn-prepare");
    });
  }

  navigateTo(screenId) {
    this.currentScreen = screenId;

    // Switch active view
    document.querySelectorAll(".screen-view").forEach(s => s.classList.remove("active"));
    const target = document.getElementById(screenId);
    if (target) {
      target.classList.add("active");
      target.scrollTop = 0;
    }

    // Update bottom nav active state
    document.querySelectorAll(".nav-tab-item").forEach(tab => {
      if (tab.getAttribute("data-target") === screenId) {
        tab.classList.add("active");
      } else {
        tab.classList.remove("active");
      }
    });

    // If Map screen opened, trigger Leaflet resize
    if (screenId === "screen-map") {
      setTimeout(() => {
        mapService.initMap("safePlacesMap", (loc) => this.onLocationUpdated(loc));
        if (mapService.map) mapService.map.invalidateSize();
      }, 150);
    }
  }

  /**
   * Home Screen Components
   */
  initHomeScreen() {
    // Render "Know What To Do" Carousel Cards
    const container = document.getElementById("disastersCarousel");
    container.innerHTML = "";

    const disasters = Object.values(DISASTERS_DATA);
    disasters.forEach(d => {
      const card = document.createElement("div");
      card.className = "disaster-mini-card";
      card.innerHTML = `
        <div class="disaster-mini-avatar" style="background:${d.gradient};">
          ${d.svgIcon}
        </div>
        <span class="disaster-mini-title">${d.name}</span>
      `;
      card.addEventListener("click", () => {
        this.openDisasterDetail(d.id);
      });
      container.appendChild(card);
    });

    // Location Chip click -> Open City Switcher Modal
    document.getElementById("homeLocationSelector").addEventListener("click", () => {
      this.openModal("citySwitcherModal");
    });

    // Notifications Button click -> Open Alerts Drawer
    document.getElementById("openNotificationsBtn").addEventListener("click", () => {
      this.openModal("alertsDrawer");
    });

    // Menu Hamburger Button
    document.getElementById("openMenuBtn").addEventListener("click", () => {
      this.showToast("🛡️ AapdaSathi v1.0 - Ready & Active");
    });
  }

  /**
   * SOS / "Are you in danger?" Modal Handlers
   */
  initSOSModal() {
    const dangerBtn = document.getElementById("dangerSOSMainBtn");
    dangerBtn.addEventListener("click", () => {
      this.openModal("dangerSOSModal");
    });

    document.getElementById("closeDangerModalBtn").addEventListener("click", () => {
      this.closeModal("dangerSOSModal");
    });

    // Option 1: Send Live GPS Location
    document.getElementById("sosOptionSendLocation").addEventListener("click", async () => {
      this.showToast("📍 Acquiring high-precision GPS coordinates...");
      const profile = profileService.getProfile();
      
      try {
        const dispatch = await sosService.dispatchToAuthorities(profile);
        this.showToast(`🚨 ALERT SENT! Ticket: ${dispatch.ticketId}. NDRF & 112 notified!`);
        
        // Also open WhatsApp share option
        setTimeout(() => {
          sosService.shareLocationWhatsApp(profile);
        }, 1000);
      } catch (e) {
        this.showToast("Failed to dispatch location: " + e.message);
      }
    });

    // Option 2: SOS Flashlight & Alarm Siren
    const flashBtn = document.getElementById("sosOptionFlashlightSiren");
    const strobeOverlay = document.getElementById("fullscreenStrobeOverlay");
    
    flashBtn.addEventListener("click", () => {
      this.closeModal("dangerSOSModal");
      
      // Start both Strobe Flashlight & Sound Siren
      sosService.startFlashlight(strobeOverlay);
      sosService.startSiren();
      this.showToast("🚨 SOS FLASH & SIREN ACTIVE! Tap anywhere to stop.");
    });

    // Stop Strobe Flashlight on tap
    document.getElementById("stopStrobeBtn").addEventListener("click", () => {
      sosService.stopFlashlight(strobeOverlay);
      sosService.stopSiren();
      this.showToast("🛑 SOS Signal Deactivated");
    });
    strobeOverlay.addEventListener("click", () => {
      sosService.stopFlashlight(strobeOverlay);
      sosService.stopSiren();
    });

    // Option 3: All Emergency Contacts in India Directory
    document.getElementById("sosOptionIndiaContacts").addEventListener("click", () => {
      this.closeModal("dangerSOSModal");
      this.openEmergencyContactsModal();
    });
  }

  /**
   * Emergency Contacts in India Directory Modal
   */
  openEmergencyContactsModal() {
    this.openModal("emergencyContactsModal");
    this.renderEmergencyContacts();

    const searchInput = document.getElementById("contactsSearchInput");
    searchInput.value = "";
    searchInput.oninput = (e) => {
      this.renderEmergencyContacts(e.target.value);
    };

    document.getElementById("closeContactsModalBtn").onclick = () => {
      this.closeModal("emergencyContactsModal");
    };
  }

  renderEmergencyContacts(filterText = "") {
    const container = document.getElementById("emergencyContactsListContainer");
    container.innerHTML = "";
    const query = filterText.toLowerCase();

    INDIA_EMERGENCY_CONTACTS.forEach(cat => {
      const filtered = cat.items.filter(item => 
        item.name.toLowerCase().includes(query) || 
        item.number.includes(query) || 
        item.desc.toLowerCase().includes(query)
      );

      if (filtered.length > 0) {
        const catHeader = document.createElement("div");
        catHeader.className = "contact-category-title";
        catHeader.textContent = cat.category;
        container.appendChild(catHeader);

        filtered.forEach(contact => {
          const card = document.createElement("div");
          card.className = "emergency-contact-card";
          card.innerHTML = `
            <div class="contact-card-left">
              <span class="contact-icon">${contact.icon}</span>
              <div class="contact-details">
                <div class="contact-name">${contact.name}</div>
                <span class="contact-number-badge">${contact.number}</span>
                <div class="contact-desc">${contact.desc}</div>
              </div>
            </div>
            <a href="tel:${contact.number}" class="contact-call-btn btn-press-effect">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"/></svg>
              <span>Call</span>
            </a>
          `;
          container.appendChild(card);
        });
      }
    });
  }

  /**
   * Safe Places & Map Screen
   */
  initMapScreen() {
    // Category filter chips
    const chips = document.querySelectorAll(".map-filter-chip");
    chips.forEach(chip => {
      chip.addEventListener("click", () => {
        chips.forEach(c => c.classList.remove("active"));
        chip.classList.add("active");
        const category = chip.getAttribute("data-cat");
        mapService.filterCategory(category);
        this.renderSheltersList();
      });
    });

    // Center on User GPS FAB
    document.getElementById("centerUserGPSBtn").addEventListener("click", () => {
      mapService.requestGPS((loc) => this.onLocationUpdated(loc));
      this.showToast("📍 Re-centering on your live GPS location...");
    });

    // Header GPS refresh
    document.getElementById("refreshGPSMapBtn").addEventListener("click", () => {
      mapService.requestGPS((loc) => this.onLocationUpdated(loc));
      this.showToast("🔄 Updating nearby shelters...");
    });
  }

  onLocationUpdated(loc) {
    document.getElementById("currentLocationText").textContent = loc.cityName || "Detected Location";
    this.renderSheltersList();
    this.updateSystemReadiness();
  }

  renderSheltersList() {
    const container = document.getElementById("sheltersCardsList");
    const countBadge = document.getElementById("sheltersCountBadge");
    const places = mapService.getFilteredPlaces();

    countBadge.textContent = `${places.length} Nearby`;
    container.innerHTML = "";

    if (places.length === 0) {
      container.innerHTML = `<div style="text-align:center; padding:20px; color:#64748b; font-size:13px;">No facilities found in this category.</div>`;
      return;
    }

    places.forEach(place => {
      const card = document.createElement("div");
      card.className = "shelter-card";
      card.innerHTML = `
        <div class="shelter-card-top">
          <h4 class="shelter-name">${place.name}</h4>
          <span class="shelter-dist-badge">📍 ${place.distanceKm} km</span>
        </div>
        <div class="shelter-address">
          <span>${place.address}</span>
        </div>
        <div class="shelter-meta-row">
          <span class="shelter-meta-tag green">● ${place.available}</span>
          <span class="shelter-meta-tag blue">${place.type}</span>
        </div>
        <div class="shelter-actions-row">
          <a href="tel:${place.phone}" class="shelter-btn-call btn-press-effect">
            <span>📞 Call</span>
          </a>
          <button class="shelter-btn-navigate btn-press-effect" onclick="window.focusMapPlace('${place.id}')">
            <span>🗺️ View & Navigate</span>
          </button>
        </div>
      `;
      container.appendChild(card);
    });

    // Expose focusPlace to global window
    window.focusMapPlace = (id) => {
      mapService.focusPlace(id);
      window.scrollTo({ top: 0, behavior: "smooth" });
    };
  }

  /**
   * Ask AapdaSathi AI Assistant Screen
   */
  initAIScreen() {
    const input = document.getElementById("chatInputField");
    const sendBtn = document.getElementById("chatSendBtn");
    const voiceBtn = document.getElementById("chatVoiceInputBtn");
    const clearBtn = document.getElementById("clearChatBtn");

    const sendMessage = async (text) => {
      const msg = text || input.value.trim();
      if (!msg) return;

      input.value = "";
      this.appendChatMessage(msg, "user");

      // Show typing indicator
      const typingElem = this.showTypingIndicator();

      try {
        const response = await aiService.processQuery(msg, {
          location: mapService.userLocation.cityName
        });
        typingElem.remove();
        this.appendChatMessage(response, "bot");
      } catch (err) {
        typingElem.remove();
        this.appendChatMessage("I apologize, an error occurred. In an active emergency, please dial 112 immediately!", "bot");
      }
    };

    sendBtn.addEventListener("click", () => sendMessage());
    input.addEventListener("keypress", (e) => {
      if (e.key === "Enter") sendMessage();
    });

    // Voice recognition mic button
    voiceBtn.addEventListener("click", () => {
      if (aiService.isListening) {
        aiService.stopVoiceInput();
        voiceBtn.classList.remove("listening");
      } else {
        voiceBtn.classList.add("listening");
        this.showToast("🎙️ Listening... Speak your emergency question now");
        aiService.startVoiceInput(
          (text) => {
            voiceBtn.classList.remove("listening");
            input.value = text;
            sendMessage(text);
          },
          (err) => {
            voiceBtn.classList.remove("listening");
            this.showToast("Voice input error: " + err);
          },
          () => {
            voiceBtn.classList.remove("listening");
          }
        );
      }
    });

    // Suggestion prompt chips
    document.querySelectorAll(".suggestion-chip").forEach(chip => {
      chip.addEventListener("click", () => {
        const prompt = chip.getAttribute("data-prompt");
        sendMessage(prompt);
      });
    });

    // Clear chat
    clearBtn.addEventListener("click", () => {
      const area = document.getElementById("chatMessagesArea");
      area.innerHTML = "";
      this.appendChatMessage("Conversation reset. How can I assist with your safety today?", "bot");
      this.showToast("Chat history cleared");
    });

    // Global voice speak handler
    window.speakChatMessage = (btn) => {
      const bubble = btn.closest(".chat-bubble");
      const text = bubble.querySelector(".bubble-text").innerText;
      aiService.speakText(text, () => {
        btn.innerHTML = `
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>
          <span>Listen</span>
        `;
      });
      btn.innerHTML = `
        <svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>
        <span>Stop</span>
      `;
    };
  }

  appendChatMessage(text, sender = "bot") {
    const area = document.getElementById("chatMessagesArea");
    const msgDiv = document.createElement("div");
    msgDiv.className = `chat-msg ${sender}-msg`;

    // Convert markdown basic formatting
    const formattedText = text
      .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
      .replace(/\n/g, "<br>");

    if (sender === "bot") {
      msgDiv.innerHTML = `
        <div class="bot-avatar-circle">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="10" rx="2"/><circle cx="12" cy="5" r="2"/><path d="M12 7v4"/></svg>
        </div>
        <div class="chat-bubble">
          <div class="bubble-text">${formattedText}</div>
          <button class="bubble-tts-btn" onclick="window.speakChatMessage(this)">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>
            <span>Listen</span>
          </button>
        </div>
      `;
    } else {
      msgDiv.innerHTML = `
        <div class="chat-bubble">
          <div class="bubble-text">${formattedText}</div>
        </div>
      `;
    }

    area.appendChild(msgDiv);
    area.scrollTop = area.scrollHeight;
  }

  showTypingIndicator() {
    const area = document.getElementById("chatMessagesArea");
    const typing = document.createElement("div");
    typing.className = "typing-indicator";
    typing.innerHTML = `
      <div class="typing-dot"></div>
      <div class="typing-dot"></div>
      <div class="typing-dot"></div>
    `;
    area.appendChild(typing);
    area.scrollTop = area.scrollHeight;
    return typing;
  }

  /**
   * Emergency Kit Screen
   */
  initKitScreen() {
    const tabBtns = document.querySelectorAll(".kit-tab-btn");
    tabBtns.forEach(btn => {
      btn.addEventListener("click", () => {
        tabBtns.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        this.selectedKitId = btn.getAttribute("data-kit");
        this.renderEmergencyKit();
      });
    });

    document.getElementById("openAddKitItemModalBtn").addEventListener("click", () => {
      this.openModal("addKitItemModal");
    });

    document.getElementById("closeAddKitModalBtn").addEventListener("click", () => {
      this.closeModal("addKitItemModal");
    });

    // Add Custom Kit Item Form Submission
    document.getElementById("addKitItemForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("customItemName").value.trim();
      const qty = document.getElementById("customItemQty").value.trim();
      const note = document.getElementById("customItemNote").value.trim();

      if (name) {
        addCustomKitItem(this.selectedKitId, 0, name, qty, note);
        this.closeModal("addKitItemModal");
        this.renderEmergencyKit();
        this.showToast(`✅ Added "${name}" to your Go-Bag!`);
        document.getElementById("addKitItemForm").reset();
      }
    });

    this.renderEmergencyKit();
  }

  renderEmergencyKit() {
    const kits = getEmergencyKits();
    const kit = kits[this.selectedKitId] || kits.general;

    document.getElementById("kitTitleHeading").textContent = kit.title;
    document.getElementById("kitSubtitle").textContent = kit.subtitle;

    const progress = getKitProgress(kit);
    document.getElementById("kitProgressPercent").textContent = `${progress.percentage}%`;
    document.getElementById("kitProgressBarFill").style.width = `${progress.percentage}%`;

    const container = document.getElementById("kitCategoriesContainer");
    container.innerHTML = "";

    kit.categories.forEach(cat => {
      const catBlock = document.createElement("div");
      catBlock.className = "kit-category-block";

      let itemsHtml = "";
      cat.items.forEach(item => {
        itemsHtml += `
          <div class="kit-item-row ${item.packed ? "packed" : ""}" data-item-id="${item.id}">
            <div class="kit-checkbox">
              <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="3.5"><polyline points="20 6 9 17 4 12"/></svg>
            </div>
            <div style="flex:1;">
              <div class="kit-item-title">${item.name} (${item.quantity})</div>
              ${item.note ? `<div class="kit-item-note">${item.note}</div>` : ""}
            </div>
          </div>
        `;
      });

      catBlock.innerHTML = `
        <h4 class="kit-category-header">${cat.name}</h4>
        <div class="kit-items-list">${itemsHtml}</div>
      `;

      // Item Toggle Click
      catBlock.querySelectorAll(".kit-item-row").forEach(row => {
        row.addEventListener("click", () => {
          const itemId = row.getAttribute("data-item-id");
          toggleKitItemPacked(this.selectedKitId, itemId);
          this.renderEmergencyKit();
          this.updateSystemReadiness();
        });
      });

      container.appendChild(catBlock);
    });
  }

  /**
   * Learn & Prepare Screen
   */
  initLearnScreen() {
    const container = document.getElementById("learnDisasterCardsList");
    container.innerHTML = "";

    const disasters = Object.values(DISASTERS_DATA);
    disasters.forEach(d => {
      const card = document.createElement("div");
      card.className = "protocol-card btn-press-effect";
      card.style.cursor = "pointer";
      card.innerHTML = `
        <div style="display:flex; align-items:center; gap:12px;">
          <div style="width:44px; height:44px; border-radius:12px; background:${d.gradient}; color:#fff; display:flex; align-items:center; justify-content:center; flex-shrink:0;">
            ${d.svgIcon}
          </div>
          <div style="flex:1;">
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <h4 class="protocol-card-title" style="font-size:14px;">${d.name} (${d.hindiName})</h4>
              <span style="font-size:10px; font-weight:700; background:#f1f5f9; color:#475569; padding:2px 6px; border-radius:4px;">${d.badge}</span>
            </div>
            <p class="protocol-card-desc" style="font-size:11.5px;">${d.tagline}</p>
          </div>
          <div style="color:#94a3b8;">➔</div>
        </div>
      `;
      card.addEventListener("click", () => {
        this.openDisasterDetail(d.id);
      });
      container.appendChild(card);
    });
  }

  /**
   * Disaster Detail Protocol Screen
   */
  initDisasterDetailScreen() {
    document.getElementById("backFromDisasterDetailBtn").addEventListener("click", () => {
      this.navigateTo("screen-home");
    });

    const phaseTabs = document.querySelectorAll(".disaster-phase-tab");
    phaseTabs.forEach(tab => {
      tab.addEventListener("click", () => {
        phaseTabs.forEach(t => t.classList.remove("active"));
        tab.classList.add("active");
        this.selectedDisasterPhase = tab.getAttribute("data-phase");
        this.renderDisasterDetailContent();
      });
    });

    document.getElementById("playDisasterAudioBtn").addEventListener("click", () => {
      const d = DISASTERS_DATA[this.selectedDisasterId];
      if (d && d.audioTip) {
        aiService.speakText(d.audioTip);
        this.showToast(`📢 Playing ${d.name} Audio Advisory`);
      }
    });
  }

  openDisasterDetail(disasterId) {
    const d = DISASTERS_DATA[disasterId];
    if (!d) return;

    this.selectedDisasterId = disasterId;
    this.selectedDisasterPhase = "during";

    // Set Hero Banner
    document.getElementById("disasterDetailTitle").textContent = `${d.name} Protocol`;
    document.getElementById("disasterHeroBadge").textContent = d.badge;
    document.getElementById("disasterHeroHeading").textContent = `${d.name} (${d.hindiName})`;
    document.getElementById("disasterHeroTagline").textContent = d.tagline;
    document.getElementById("disasterHeroCard").style.background = d.gradient;

    // Reset tabs
    document.querySelectorAll(".disaster-phase-tab").forEach(t => {
      t.classList.toggle("active", t.getAttribute("data-phase") === "during");
    });

    this.renderDisasterDetailContent();
    this.navigateTo("screen-disaster-detail");
  }

  renderDisasterDetailContent() {
    const container = document.getElementById("disasterContentBody");
    const d = DISASTERS_DATA[this.selectedDisasterId];
    if (!d) return;

    container.innerHTML = "";

    if (this.selectedDisasterPhase === "dosdonts") {
      const grid = document.createElement("div");
      grid.className = "dos-donts-grid";

      let dosLi = d.dos.map(item => `<li>${item}</li>`).join("");
      let dontsLi = d.donts.map(item => `<li>${item}</li>`).join("");

      grid.innerHTML = `
        <div class="dos-box">
          <h4 class="dos-title">✅ CRITICAL DOS</h4>
          <ul class="dos-list">${dosLi}</ul>
        </div>
        <div class="donts-box">
          <h4 class="donts-title">❌ DEADLY DON'TS</h4>
          <ul class="donts-list">${dontsLi}</ul>
        </div>
      `;
      container.appendChild(grid);
      return;
    }

    const items = d[this.selectedDisasterPhase] || [];
    items.forEach((step, idx) => {
      const card = document.createElement("div");
      card.className = "protocol-card";
      card.innerHTML = `
        <h4 class="protocol-card-title">${idx + 1}. ${step.title}</h4>
        <p class="protocol-card-desc">${step.desc}</p>
      `;
      container.appendChild(card);
    });

    // Add Emergency Helpline Card
    const helpCard = document.createElement("div");
    helpCard.style.cssText = "margin-top:14px; background:#f8fafc; border:1px solid #e2e8f0; border-radius:12px; padding:12px; display:flex; justify-content:space-between; align-items:center;";
    helpCard.innerHTML = `
      <div>
        <span style="font-size:11px; color:#64748b; font-weight:600;">Emergency Helpline</span>
        <div style="font-size:13.5px; font-weight:800; color:#dc2626;">${d.emergencyHelpline}</div>
      </div>
      <a href="tel:112" class="btn-press-effect" style="background:#16a34a; color:#fff; padding:6px 14px; border-radius:99px; text-decoration:none; font-size:12px; font-weight:700;">📞 Call Now</a>
    `;
    container.appendChild(helpCard);
  }

  /**
   * Safety Status & Offline Cache Screen
   */
  initSafetyStatusScreen() {
    this.renderCachedRegionsList();

    // Cache Map button
    document.getElementById("cacheCurrentMapBtn").addEventListener("click", async () => {
      const btn = document.getElementById("cacheCurrentMapBtn");
      btn.disabled = true;
      btn.innerHTML = `<span>⏳ Caching Map Tiles (35%)...</span>`;

      await safetyStatusService.cacheRegion(
        `${mapService.userLocation.cityName} Emergency Grid`,
        (progress) => {
          btn.innerHTML = `<span>⏳ Caching Map Tiles (${progress}%)...</span>`;
        }
      );

      btn.disabled = false;
      btn.innerHTML = `<span>✅ Offline Map Cached Successfully!</span>`;
      this.renderCachedRegionsList();
      this.showToast("Offline map tiles saved for zero-connectivity emergency navigation!");
      this.updateSystemReadiness();

      setTimeout(() => {
        btn.innerHTML = `
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
          <span>Cache Offline Map for Current Region</span>
        `;
      }, 3000);
    });

    // Test GPS Calibration
    document.getElementById("testGPSCalibrationBtn").addEventListener("click", () => {
      mapService.requestGPS((loc) => {
        this.onLocationUpdated(loc);
        this.showToast(`📍 GPS Calibrated: ±${loc.accuracy}m accuracy at ${loc.cityName}`);
      });
    });
  }

  renderCachedRegionsList() {
    const container = document.getElementById("cachedRegionsList");
    container.innerHTML = "";

    safetyStatusService.cachedRegions.forEach(reg => {
      const item = document.createElement("div");
      item.style.cssText = "display:flex; justify-content:space-between; align-items:center; padding:8px 0; border-bottom:1px solid #f1f5f9; font-size:12px;";
      item.innerHTML = `
        <div style="display:flex; align-items:center; gap:6px;">
          <span style="color:#16a34a;">●</span>
          <strong style="color:#0f172a;">${reg.name}</strong>
        </div>
        <span style="color:#64748b; font-size:11px;">${reg.size}</span>
      `;
      container.appendChild(item);
    });
  }

  /**
   * Personal Profile Screen
   */
  initProfileScreen() {
    const profile = profileService.getProfile();

    // Populate inputs
    document.getElementById("profileName").value = profile.name || "";
    document.getElementById("profileGender").value = profile.gender || "Male";
    document.getElementById("profileBlood").value = profile.bloodGroup || "O+";
    document.getElementById("profilePhone").value = profile.phone || "";
    document.getElementById("profileEmail").value = profile.email || "";
    document.getElementById("profileMedicalNotes").value = profile.medicalConditions || "";

    // Photo avatar display
    this.updateAvatarDisplay(profile.photo, profile.name);

    // Photo file input handler
    document.getElementById("profilePhotoInput").addEventListener("change", async (e) => {
      const file = e.target.files[0];
      if (file) {
        try {
          const photoUrl = await profileService.handlePhotoUpload(file);
          this.updateAvatarDisplay(photoUrl, profile.name);
          this.showToast("📷 Profile photo updated successfully!");
        } catch (err) {
          this.showToast(err.message);
        }
      }
    });

    // Form submission
    document.getElementById("profileForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const updated = {
        name: document.getElementById("profileName").value.trim(),
        gender: document.getElementById("profileGender").value,
        bloodGroup: document.getElementById("profileBlood").value,
        phone: document.getElementById("profilePhone").value.trim(),
        email: document.getElementById("profileEmail").value.trim(),
        medicalConditions: document.getElementById("profileMedicalNotes").value.trim()
      };

      profileService.saveProfile(updated);
      this.updateAvatarDisplay(profileService.profile.photo, updated.name);
      this.showToast("✅ Personal Profile saved successfully!");
      this.updateSystemReadiness();
    });

    // Add Relative contact button
    document.getElementById("addRelativeContactBtn").addEventListener("click", () => {
      const name = prompt("Enter Relative Name:");
      if (!name) return;
      const phone = prompt("Enter Relative Phone Number (+91...):");
      if (!phone) return;
      const relation = prompt("Enter Relationship (e.g. Brother, Spouse, Friend):", "Family");

      profileService.addEmergencyContact(name, phone, relation);
      this.renderEmergencyRelatives();
      this.showToast(`Added ${name} to SOS contacts`);
      this.updateSystemReadiness();
    });

    // Share Medical Card button
    document.getElementById("shareMedicalCardBtn").addEventListener("click", () => {
      const p = profileService.getProfile();
      const summary = `🛡️ *AAPDASATHI MEDICAL EMERGENCY ID*\n👤 Name: ${p.name}\n🩸 Blood Group: ${p.bloodGroup}\n📞 SOS Phone: ${p.phone}\n💊 Medical Notes: ${p.medicalConditions || "None"}\n🚨 Contacts: ${p.emergencyContacts.map(c => `${c.name} (${c.phone})`).join(", ")}`;
      navigator.clipboard.writeText(summary).then(() => {
        this.showToast("📋 Emergency Medical ID copied to clipboard!");
      }).catch(() => {
        alert(summary);
      });
    });

    this.renderEmergencyRelatives();
  }

  updateAvatarDisplay(photoUrl, name = "NP") {
    const img = document.getElementById("profileAvatarImg");
    const fallback = document.getElementById("profileAvatarFallback");
    if (photoUrl) {
      img.src = photoUrl;
      img.style.display = "block";
      fallback.style.display = "none";
    } else {
      img.style.display = "none";
      fallback.style.display = "block";
      const initials = name.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2) || "NP";
      fallback.textContent = initials;
    }
  }

  renderEmergencyRelatives() {
    const container = document.getElementById("emergencyRelativesList");
    container.innerHTML = "";
    const profile = profileService.getProfile();

    (profile.emergencyContacts || []).forEach(contact => {
      const card = document.createElement("div");
      card.style.cssText = "display:flex; justify-content:space-between; align-items:center; background:#ffffff; border:1px solid #e2e8f0; border-radius:10px; padding:8px 12px; margin-bottom:6px;";
      card.innerHTML = `
        <div>
          <div style="font-size:12.5px; font-weight:700; color:#0f172a;">${contact.name} (${contact.relation})</div>
          <div style="font-size:11px; color:#64748b;">${contact.phone}</div>
        </div>
        <button type="button" style="background:none; border:none; color:#ef4444; font-size:14px; cursor:pointer;" onclick="window.removeSOSContact('${contact.id}')">🗑️</button>
      `;
      container.appendChild(card);
    });

    window.removeSOSContact = (id) => {
      profileService.removeEmergencyContact(id);
      this.renderEmergencyRelatives();
      this.updateSystemReadiness();
    };
  }

  /**
   * Modals & City Switcher
   */
  initModals() {
    // Render Preset Cities
    const list = document.getElementById("presetCitiesList");
    list.innerHTML = "";

    PRESET_CITIES.forEach(city => {
      const btn = document.createElement("button");
      btn.className = "btn-press-effect";
      btn.style.cssText = "background:#f8fafc; border:1px solid #e2e8f0; border-radius:10px; padding:10px 12px; text-align:left; font-size:12.5px; font-weight:600; color:#0f172a; cursor:pointer;";
      btn.textContent = city.name;
      btn.addEventListener("click", () => {
        mapService.setCity(city, (loc) => this.onLocationUpdated(loc));
        this.closeModal("citySwitcherModal");
        this.showToast(`📍 Region switched to ${city.name}`);
      });
      list.appendChild(btn);
    });

    document.getElementById("detectGPSCityBtn").addEventListener("click", () => {
      mapService.requestGPS((loc) => this.onLocationUpdated(loc));
      this.closeModal("citySwitcherModal");
    });

    document.getElementById("closeCityModalBtn").addEventListener("click", () => {
      this.closeModal("citySwitcherModal");
    });

    document.getElementById("closeAlertsBtn").addEventListener("click", () => {
      this.closeModal("alertsDrawer");
    });

    // Close on backdrop tap
    document.querySelectorAll(".modal-backdrop").forEach(backdrop => {
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) {
          backdrop.classList.remove("active");
        }
      });
    });
  }

  openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) modal.classList.add("active");
  }

  closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) modal.classList.remove("active");
  }

  /**
   * Overall System Readiness Index Calculator
   */
  updateSystemReadiness() {
    const kits = getEmergencyKits();
    const progress = getKitProgress(kits.general || kits[this.selectedKitId]);
    const profile = profileService.getProfile();
    const readiness = safetyStatusService.calculateSystemReadiness(progress, profile, true);

    const badge = document.getElementById("safetyStatusBadge");
    if (badge) {
      badge.textContent = readiness.badgeText;
      badge.style.background = readiness.badgeColor;
    }

    const diagBadge = document.getElementById("diagBadge");
    if (diagBadge) {
      diagBadge.textContent = readiness.badgeText;
      diagBadge.style.background = readiness.badgeColor;
    }

    const scoreNum = document.getElementById("diagScoreNumber");
    if (scoreNum) {
      scoreNum.textContent = `${readiness.score}%`;
    }
  }

  /**
   * Toast notification helper
   */
  showToast(message) {
    const container = document.getElementById("toastContainer");
    const toast = document.createElement("div");
    toast.className = "toast-msg";
    toast.textContent = message;
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transition = "opacity 0.3s ease";
      setTimeout(() => toast.remove(), 300);
    }, 3500);
  }
}

// Start application on DOM Ready
window.addEventListener("DOMContentLoaded", () => {
  window.app = new AapdaSathiApp();
});
