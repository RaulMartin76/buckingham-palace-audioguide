/**
 * Lógica Principal de la Autoguía del Palacio de Buckingham (Soporte Bilingüe & Voces)
 */

const UI_TRANSLATIONS = {
  es: {
    appTitle: "BUCKINGHAM",
    appSubtitle: "Autoguía Oficial • State Rooms",
    offlineReady: "Guía 100% Offline lista • No consume datos en Londres",
    tourHeroTag: "Recorrido Oficial",
    tourHeroTitle: "Salones de Estado Reales",
    tourHeroDesc: "Descubre los secretos, cuadros y anécdotas de la monarquía británica en 13 paradas imprescindibles.",
    statStops: "Paradas",
    statDuration: "Duración",
    statCompleted: "Escuchadas",
    stopViewed: "Vista",
    navItinerary: "Itinerario",
    navKeypad: "Teclado",
    navMap: "Plano",
    navCouple: "Pareja",
    keypadPrompt: "Número de Sala / Parada",
    keypadPlaceholder: "Introduce un número (ej. 1 al 13 o 101 al 113)",
    keypadNotFound: "❌ Número no encontrado (Prueba 1 a 13 o 101 a 113)",
    tabNarrative: "Narración",
    tabHighlights: "¿En qué fijarte?",
    tabCuriosities: "Secretos Reales",
    voiceNarrator: "Voz Narrador",
    voiceSettings: "Ajustes de Voz",
    voiceDesc: "Selecciona y prueba la voz que mejor suene en tu dispositivo:",
    speedNormal: "1.0x (Normal)",
    speedFast: "1.25x (Rápido)",
    coupleSyncTitle: "Modo Pareja: Sincronizar Sala",
    coupleSyncDesc: "¿Tu mujer y tú estáis visitando el palacio juntos? Pulsa este botón para compartirle la parada exacta que estás escuchando.",
    coupleShareBtn: "Compartir Sala Actual",
    coupleChecklistTitle: "Checklist de Salas Visitadas",
    coupleChecklistDesc: "Marca las estancias que ya habéis recorrido para no dejaros ningún rincón histórico:",
    coupleNotesTitle: "Notas & Recuerdos de la Visita",
    coupleNotesDesc: "Escribe aquí impresiones o recuerdos de vuestro viaje (se guardan en tu móvil):",
    coupleNotesPlaceholder: "Ej: Nos encantó la puerta secreta del Salón Blanco y el cuadro de Rembrandt...",
    copiedMsg: "¡Enlace copiado! Pégaselo a tu mujer por WhatsApp para que escuche exactamente esta misma parada:\n\n",
    shareText: "Estoy escuchando la parada de Buckingham Palace:"
  },
  en: {
    appTitle: "BUCKINGHAM",
    appSubtitle: "Official Audio Guide • State Rooms",
    offlineReady: "100% Offline Guide Ready • No roaming data used in London",
    tourHeroTag: "Official Tour",
    tourHeroTitle: "The Royal State Rooms",
    tourHeroDesc: "Discover the secrets, master paintings, and royal history in 13 unmissable stops.",
    statStops: "Stops",
    statDuration: "Duration",
    statCompleted: "Listened",
    stopViewed: "Visited",
    navItinerary: "Tour",
    navKeypad: "Keypad",
    navMap: "Map",
    navCouple: "Couple",
    keypadPrompt: "Room / Stop Number",
    keypadPlaceholder: "Enter a stop number (e.g. 1 to 13 or 101 to 113)",
    keypadNotFound: "❌ Number not found (Try 1 to 13 or 101 to 113)",
    tabNarrative: "Narration",
    tabHighlights: "Look Out For",
    tabCuriosities: "Royal Secrets",
    voiceNarrator: "Guide Voice",
    voiceSettings: "Voice Settings",
    voiceDesc: "Choose and preview the voice that sounds best on your device:",
    speedNormal: "1.0x (Normal)",
    speedFast: "1.25x (Fast)",
    coupleSyncTitle: "Couple Mode: Sync Room",
    coupleSyncDesc: "Visiting together with headphones? Tap here to share your current audio stop with your partner.",
    coupleShareBtn: "Share Current Room",
    coupleChecklistTitle: "Visited Rooms Checklist",
    coupleChecklistDesc: "Check off the state apartments you have visited:",
    coupleNotesTitle: "Travel Notes & Memories",
    coupleNotesDesc: "Jot down your favourite moments from the tour (saved on your phone):",
    coupleNotesPlaceholder: "E.g. The King's secret door in the White Drawing Room was amazing...",
    copiedMsg: "Link copied! Share it with your partner so they can listen to the exact same room:\n\n",
    shareText: "I am listening to Buckingham Palace stop:"
  }
};

class BuckinghamApp {
  constructor() {
    this.language = localStorage.getItem('buckingham_lang') || 'es';
    this.audioEngine = new TourAudioEngine();
    this.audioEngine.setLanguage(this.language);
    
    this.currentStop = BUCKINGHAM_TOUR_DATA[0];
    this.completedStops = JSON.parse(localStorage.getItem('buckingham_completed_stops')) || [];
    this.currentView = 'itinerary';
    this.fontSizeMultiplier = parseFloat(localStorage.getItem('buckingham_font_size')) || 1.0;
    this.keypadInput = '';
    
    this.initElements();
    this.initEventListeners();
    this.initAudioCallbacks();
    this.applyLanguageUI();
    this.renderStopsList();
    this.initPalaceMap();
    this.loadCoupleNotes();
    this.renderCompletedChecklist();
    this.registerServiceWorker();
    this.checkUrlHash();

    this.updateMiniPlayer(this.currentStop);
  }

  t(key) {
    const dict = UI_TRANSLATIONS[this.language] || UI_TRANSLATIONS.es;
    return dict[key] || key;
  }

  initElements() {
    this.viewSections = document.querySelectorAll('.view-section');
    this.navTabBtns = document.querySelectorAll('.nav-tab-btn');

    this.stopsListContainer = document.getElementById('stops-list-container');
    this.statsCompletedEl = document.getElementById('stats-completed');
    this.statsTotalEl = document.getElementById('stats-total');

    this.keypadDisplay = document.getElementById('keypad-number-display');
    this.keypadPreview = document.getElementById('keypad-preview-title');

    this.miniPlayerBar = document.getElementById('mini-player');
    this.miniPlayerTitle = document.getElementById('mini-player-title');
    this.miniPlayerTime = document.getElementById('mini-player-time');
    this.miniProgressFill = document.getElementById('mini-progress-fill');
    this.miniPlayBtn = document.getElementById('btn-mini-play');

    this.modalOverlay = document.getElementById('modal-overlay');
    this.modalStopBadge = document.getElementById('modal-stop-badge');
    this.modalTitle = document.getElementById('modal-room-title');
    this.modalSubtitle = document.getElementById('modal-room-subtitle');
    this.modalPlayBtn = document.getElementById('btn-modal-play');
    this.modalScrubberFill = document.getElementById('modal-scrubber-fill');
    this.modalTimeCurrent = document.getElementById('modal-time-current');
    this.modalTimeTotal = document.getElementById('modal-time-total');
    this.modalSpeedBtn = document.getElementById('btn-speed-toggle');
    this.modalTabNarrative = document.getElementById('tab-pane-narrative');
    this.modalTabHighlights = document.getElementById('tab-pane-highlights');
    this.modalTabCuriosities = document.getElementById('tab-pane-curiosities');

    this.installModal = document.getElementById('install-modal');
    this.voiceModal = document.getElementById('voice-modal');
    this.langToggleBtn = document.getElementById('btn-lang-toggle');
  }

  initEventListeners() {
    // Cambio de idioma
    this.langToggleBtn?.addEventListener('click', () => {
      this.toggleLanguage();
    });

    // Navegación de pestañas inferiores
    this.navTabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const view = btn.getAttribute('data-view');
        this.switchView(view);
      });
    });

    // Teclado numérico
    document.querySelectorAll('.keypad-btn[data-num]').forEach(btn => {
      btn.addEventListener('click', () => {
        const num = btn.getAttribute('data-num');
        this.handleKeypadDigit(num);
      });
    });

    document.getElementById('keypad-btn-clear')?.addEventListener('click', () => {
      this.handleKeypadClear();
    });

    document.getElementById('keypad-btn-enter')?.addEventListener('click', () => {
      this.handleKeypadEnter();
    });

    // Mini Reproductor
    this.miniPlayerBar?.addEventListener('click', (e) => {
      if (!e.target.closest('#btn-mini-play')) {
        this.openStopDetail(this.currentStop);
      }
    });

    this.miniPlayBtn?.addEventListener('click', (e) => {
      e.stopPropagation();
      this.audioEngine.togglePlayPause(this.currentStop);
    });

    // Modal de Detalle
    this.modalPlayBtn?.addEventListener('click', () => {
      this.audioEngine.togglePlayPause(this.currentStop);
    });

    document.getElementById('btn-modal-rewind')?.addEventListener('click', () => {
      this.audioEngine.seekBy(-15);
    });

    document.getElementById('btn-modal-forward')?.addEventListener('click', () => {
      this.audioEngine.seekBy(15);
    });

    // Toggle de Velocidad (Alternar entre 1.0x y 1.25x principalmente)
    this.modalSpeedBtn?.addEventListener('click', () => {
      const currentRate = this.audioEngine.rate;
      let nextRate = 1.0;
      
      if (currentRate === 1.0) {
        nextRate = 1.25;
      } else if (currentRate === 1.25) {
        nextRate = 1.0;
      } else {
        nextRate = 1.0;
      }

      this.audioEngine.setRate(nextRate);
      this.updateSpeedButtonUI();
    });

    // Ajustes de voz
    document.getElementById('btn-open-voice-settings')?.addEventListener('click', () => {
      this.openVoiceSettings();
    });

    document.getElementById('btn-close-voice')?.addEventListener('click', () => {
      this.closeVoiceSettings();
    });

    this.voiceModal?.addEventListener('click', (e) => {
      if (e.target === this.voiceModal) {
        this.closeVoiceSettings();
      }
    });

    // Barra de progreso interactiva (Scrubber)
    const scrubber = document.getElementById('modal-scrubber');
    scrubber?.addEventListener('click', (e) => {
      const rect = scrubber.getBoundingClientRect();
      const clickPos = (e.clientX - rect.left) / rect.width;
      const targetSecs = clickPos * this.audioEngine.totalSeconds;
      this.audioEngine.seekTo(targetSecs);
    });

    // Pestañas del modal
    document.querySelectorAll('.modal-tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.modal-tab-btn').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.modal-tab-pane').forEach(p => p.classList.remove('active'));
        
        btn.classList.add('active');
        const tabId = btn.getAttribute('data-tab');
        const targetPane = document.getElementById(`tab-pane-${tabId}`);
        if (targetPane) targetPane.classList.add('active');
      });
    });

    // Cerrar Modal Detalle
    document.getElementById('btn-close-detail')?.addEventListener('click', () => {
      this.closeStopDetail();
    });

    this.modalOverlay?.addEventListener('click', (e) => {
      if (e.target === this.modalOverlay) {
        this.closeStopDetail();
      }
    });

    // Accesibilidad de fuente
    document.getElementById('btn-font-decrease')?.addEventListener('click', () => {
      this.changeFontSize(-0.1);
    });

    document.getElementById('btn-font-increase')?.addEventListener('click', () => {
      this.changeFontSize(0.1);
    });

    // Compartir con pareja
    document.getElementById('btn-share-current-stop')?.addEventListener('click', () => {
      this.shareCurrentStop();
    });

    // Guía de instalación PWA
    document.getElementById('btn-install-guide')?.addEventListener('click', () => {
      this.openInstallGuide();
    });

    document.getElementById('btn-close-install')?.addEventListener('click', () => {
      this.closeInstallGuide();
    });

    this.installModal?.addEventListener('click', (e) => {
      if (e.target === this.installModal) {
        this.closeInstallGuide();
      }
    });

    // Notas de viaje
    const notesArea = document.getElementById('couple-travel-notes');
    notesArea?.addEventListener('input', () => {
      localStorage.setItem('buckingham_travel_notes', notesArea.value);
    });
  }

  updateSpeedButtonUI() {
    if (this.modalSpeedBtn) {
      const rate = this.audioEngine.rate;
      if (rate === 1.25) {
        this.modalSpeedBtn.textContent = '1.25x ⚡';
        this.modalSpeedBtn.classList.add('active');
      } else {
        this.modalSpeedBtn.textContent = '1.0x';
        this.modalSpeedBtn.classList.remove('active');
      }
    }
  }

  setLanguage(lang) {
    this.language = lang;
    localStorage.setItem('buckingham_lang', this.language);
    this.audioEngine.setLanguage(this.language);
    
    this.applyLanguageUI();
    this.renderStopsList();
    this.renderCompletedChecklist();
    this.updateMiniPlayer(this.currentStop);

    if (this.modalOverlay?.classList.contains('active')) {
      this.openStopDetail(this.currentStop);
    }
  }

  applyLanguageUI() {
    const btnEs = document.getElementById('btn-lang-es');
    const btnEn = document.getElementById('btn-lang-en');

    if (btnEs && btnEn) {
      if (this.language === 'es') {
        btnEs.classList.add('active');
        btnEn.classList.remove('active');
      } else {
        btnEn.classList.add('active');
        btnEs.classList.remove('active');
      }
    }

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      el.textContent = this.t(key);
    });

    document.querySelectorAll('[data-i18n-ph]').forEach(el => {
      const key = el.getAttribute('data-i18n-ph');
      el.setAttribute('placeholder', this.t(key));
    });

    this.updateSpeedButtonUI();
  }

  initAudioCallbacks() {
    this.audioEngine.onProgressCallback = (data) => {
      if (this.miniProgressFill) this.miniProgressFill.style.width = `${data.percent}%`;
      if (this.miniPlayerTime) {
        this.miniPlayerTime.innerHTML = `<span>${data.formattedElapsed}</span><span>${data.formattedTotal}</span>`;
      }
      if (this.modalScrubberFill) this.modalScrubberFill.style.width = `${data.percent}%`;
      if (this.modalTimeCurrent) this.modalTimeCurrent.textContent = data.formattedElapsed;
      if (this.modalTimeTotal) this.modalTimeTotal.textContent = data.formattedTotal;
    };

    this.audioEngine.onStateChangeCallback = (state) => {
      const playIconClass = (state.isPlaying && !state.isPaused) ? 'fa-pause' : 'fa-play';
      
      if (this.miniPlayBtn) this.miniPlayBtn.innerHTML = `<i class="fa-solid ${playIconClass}"></i>`;
      if (this.modalPlayBtn) this.modalPlayBtn.innerHTML = `<i class="fa-solid ${playIconClass}"></i>`;

      document.querySelectorAll('.stop-card').forEach(card => {
        const id = parseInt(card.getAttribute('data-stop-id'));
        if (state.currentStop && id === state.currentStop.id && state.isPlaying && !state.isPaused) {
          card.classList.add('playing');
          card.querySelector('.btn-play-quick').innerHTML = '<i class="fa-solid fa-pause"></i>';
        } else {
          card.classList.remove('playing');
          card.querySelector('.btn-play-quick').innerHTML = '<i class="fa-solid fa-play"></i>';
        }
      });

      if (this.palaceMap && state.currentStop) {
        this.palaceMap.setActiveRoom(state.currentStop.id);
      }

      this.updateSpeedButtonUI();
    };
  }

  initPalaceMap() {
    this.palaceMap = new PalaceMap('palace-map-container', (roomId) => {
      this.selectStop(roomId);
    });
  }

  switchView(viewName) {
    this.currentView = viewName;
    
    this.viewSections.forEach(section => {
      if (section.id === `view-${viewName}`) {
        section.classList.add('active');
      } else {
        section.classList.remove('active');
      }
    });

    this.navTabBtns.forEach(btn => {
      if (btn.getAttribute('data-view') === viewName) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });

    if (viewName === 'map' && this.palaceMap) {
      this.palaceMap.setActiveRoom(this.currentStop.id);
    }
  }

  renderStopsList() {
    if (!this.stopsListContainer) return;

    if (this.statsTotalEl) this.statsTotalEl.textContent = BUCKINGHAM_TOUR_DATA.length;
    if (this.statsCompletedEl) this.statsCompletedEl.textContent = this.completedStops.length;

    const isEn = this.language === 'en';

    this.stopsListContainer.innerHTML = BUCKINGHAM_TOUR_DATA.map(stop => {
      const isCompleted = this.completedStops.includes(stop.id);
      const title = isEn ? stop.nameEn : stop.nameEs;
      const subtitle = isEn ? stop.nameEs : stop.nameEn;
      const location = isEn ? stop.locationEn : stop.locationEs;

      return `
        <div class="stop-card ${isCompleted ? 'completed' : ''}" data-stop-id="${stop.id}" onclick="window.app.openStopDetailById(${stop.id})">
          <div class="stop-number-badge">
            <span>${stop.id < 10 ? '0' + stop.id : stop.id}</span>
            <span class="stop-code-small">#${stop.code}</span>
          </div>
          <div class="stop-info">
            <h4 class="stop-title">${title}</h4>
            <p class="stop-subtitle">${subtitle}</p>
            <div class="stop-meta">
              <span class="stop-tag"><i class="fa-solid fa-clock"></i> ${stop.duration} min</span>
              <span class="stop-tag"><i class="fa-solid fa-location-dot"></i> ${location}</span>
              ${isCompleted ? `<span class="stop-tag" style="color:#2ecc71"><i class="fa-solid fa-circle-check"></i> ${this.t('stopViewed')}</span>` : ''}
            </div>
          </div>
          <button class="btn-play-quick" aria-label="Reproducir parada" onclick="event.stopPropagation(); window.app.togglePlayStop(${stop.id})">
            <i class="fa-solid fa-play"></i>
          </button>
        </div>
      `;
    }).join('');
  }

  selectStop(stopId) {
    const stop = BUCKINGHAM_TOUR_DATA.find(s => s.id === stopId);
    if (stop) {
      this.currentStop = stop;
      this.updateMiniPlayer(stop);
      this.openStopDetail(stop);
    }
  }

  openStopDetailById(stopId) {
    const stop = BUCKINGHAM_TOUR_DATA.find(s => s.id === stopId);
    if (stop) this.openStopDetail(stop);
  }

  togglePlayStop(stopId) {
    const stop = BUCKINGHAM_TOUR_DATA.find(s => s.id === stopId);
    if (stop) {
      this.currentStop = stop;
      this.updateMiniPlayer(stop);
      this.audioEngine.togglePlayPause(stop);
    }
  }

  openStopDetail(stop) {
    this.currentStop = stop;
    this.updateMiniPlayer(stop);

    const isEn = this.language === 'en';
    const title = isEn ? stop.nameEn : stop.nameEs;
    const subtitle = isEn ? `${stop.nameEs} • ${stop.locationEn}` : `${stop.nameEn} • ${stop.locationEs}`;
    const narrative = isEn ? stop.narrativeEn : stop.narrativeEs;
    const highlights = isEn ? stop.highlightsEn : stop.highlightsEs;
    const curiosities = isEn ? stop.curiositiesEn : stop.curiositiesEs;

    if (this.modalStopBadge) this.modalStopBadge.textContent = `${isEn ? 'STOP' : 'PARADA'} ${stop.id} • #${stop.code}`;
    if (this.modalTitle) this.modalTitle.textContent = title;
    if (this.modalSubtitle) this.modalSubtitle.textContent = subtitle;

    if (this.modalTabNarrative) {
      this.modalTabNarrative.innerHTML = narrative;
      this.modalTabNarrative.style.fontSize = `${0.92 * this.fontSizeMultiplier}rem`;
    }

    if (this.modalTabHighlights) {
      this.modalTabHighlights.innerHTML = `
        <ul class="highlights-list">
          ${highlights.map(item => `<li><i class="fa-solid fa-eye"></i> <div>${item}</div></li>`).join('')}
        </ul>
      `;
    }

    if (this.modalTabCuriosities) {
      this.modalTabCuriosities.innerHTML = `
        <ul class="curiosities-list">
          ${curiosities.map(item => `<li><i class="fa-solid fa-crown"></i> <div>${item}</div></li>`).join('')}
        </ul>
      `;
    }

    if (this.modalTimeTotal) this.modalTimeTotal.textContent = stop.duration;
    if (this.modalTimeCurrent) this.modalTimeCurrent.textContent = '0:00';
    if (this.modalScrubberFill) this.modalScrubberFill.style.width = '0%';

    const isThisPlaying = this.audioEngine.isPlaying && !this.audioEngine.isPaused && this.audioEngine.currentStop?.id === stop.id;
    if (this.modalPlayBtn) {
      this.modalPlayBtn.innerHTML = `<i class="fa-solid ${isThisPlaying ? 'fa-pause' : 'fa-play'}"></i>`;
    }

    this.updateSpeedButtonUI();

    if (this.modalOverlay) this.modalOverlay.classList.add('active');
  }

  closeStopDetail() {
    if (this.modalOverlay) this.modalOverlay.classList.remove('active');
  }

  updateMiniPlayer(stop) {
    if (!stop) return;
    const isEn = this.language === 'en';
    const title = isEn ? stop.nameEn : stop.nameEs;

    if (this.miniPlayerTitle) this.miniPlayerTitle.textContent = `${stop.id}. ${title}`;
    if (this.miniPlayerTime) {
      this.miniPlayerTime.innerHTML = `<span>#${stop.code}</span><span>${stop.duration} min</span>`;
    }
  }

  playPreviousStop() {
    const currentIdx = BUCKINGHAM_TOUR_DATA.findIndex(s => s.id === this.currentStop.id);
    if (currentIdx > 0) {
      const prevStop = BUCKINGHAM_TOUR_DATA[currentIdx - 1];
      this.selectStop(prevStop.id);
      this.audioEngine.play(prevStop);
    }
  }

  playNextStop() {
    const currentIdx = BUCKINGHAM_TOUR_DATA.findIndex(s => s.id === this.currentStop.id);
    if (currentIdx < BUCKINGHAM_TOUR_DATA.length - 1) {
      const nextStop = BUCKINGHAM_TOUR_DATA[currentIdx + 1];
      this.selectStop(nextStop.id);
      this.audioEngine.play(nextStop);
    }
  }

  markStopAsCompleted(stopId) {
    if (!this.completedStops.includes(stopId)) {
      this.completedStops.push(stopId);
      localStorage.setItem('buckingham_completed_stops', JSON.stringify(this.completedStops));
      this.renderStopsList();
      this.renderCompletedChecklist();
    }
  }

  handleKeypadDigit(digit) {
    if (this.keypadInput.length >= 3) return;
    this.keypadInput += digit;
    this.updateKeypadDisplay();
  }

  handleKeypadClear() {
    this.keypadInput = '';
    this.updateKeypadDisplay();
  }

  handleKeypadEnter() {
    if (!this.keypadInput) return;
    const num = parseInt(this.keypadInput);
    const stop = BUCKINGHAM_TOUR_DATA.find(s => s.code === this.keypadInput || s.id === num);
    
    if (stop) {
      this.keypadInput = '';
      this.updateKeypadDisplay();
      this.selectStop(stop.id);
      this.audioEngine.play(stop);
    } else {
      if (this.keypadPreview) {
        this.keypadPreview.textContent = this.t('keypadNotFound');
        setTimeout(() => this.updateKeypadDisplay(), 2500);
      }
    }
  }

  updateKeypadDisplay() {
    if (this.keypadDisplay) this.keypadDisplay.textContent = this.keypadInput || '---';

    if (this.keypadPreview) {
      if (!this.keypadInput) {
        this.keypadPreview.textContent = this.t('keypadPlaceholder');
        return;
      }
      const num = parseInt(this.keypadInput);
      const matched = BUCKINGHAM_TOUR_DATA.find(s => s.code === this.keypadInput || s.id === num);
      if (matched) {
        const title = this.language === 'en' ? matched.nameEn : matched.nameEs;
        this.keypadPreview.textContent = `✓ ${matched.id}. ${title}`;
      } else {
        this.keypadPreview.textContent = '...';
      }
    }
  }

  shareCurrentStop() {
    const isEn = this.language === 'en';
    const title = isEn ? this.currentStop.nameEn : this.currentStop.nameEs;
    const url = `${window.location.origin}${window.location.pathname}#stop=${this.currentStop.id}`;
    const text = `${this.t('shareText')} "${title}".`;

    if (navigator.share) {
      navigator.share({ title: `Buckingham: ${title}`, text, url }).catch(() => {});
    } else {
      navigator.clipboard.writeText(url).then(() => {
        alert(`${this.t('copiedMsg')}${url}`);
      });
    }
  }

  loadCoupleNotes() {
    const saved = localStorage.getItem('buckingham_travel_notes');
    const notesArea = document.getElementById('couple-travel-notes');
    if (notesArea && saved) notesArea.value = saved;
  }

  renderCompletedChecklist() {
    const container = document.getElementById('couple-checklist-container');
    if (!container) return;

    const isEn = this.language === 'en';

    container.innerHTML = BUCKINGHAM_TOUR_DATA.map(stop => {
      const done = this.completedStops.includes(stop.id);
      const title = isEn ? stop.nameEn : stop.nameEs;
      return `
        <label style="display:flex; align-items:center; gap:10px; padding:8px 0; border-bottom:1px solid rgba(255,255,255,0.06); font-size:0.85rem; cursor:pointer;">
          <input type="checkbox" ${done ? 'checked' : ''} onchange="window.app.toggleChecklistStop(${stop.id})" style="accent-color:#d4af37; width:18px; height:18px;">
          <span style="${done ? 'text-decoration:line-through; color:var(--text-muted);' : ''}">${stop.id}. ${title}</span>
        </label>
      `;
    }).join('');
  }

  toggleChecklistStop(stopId) {
    if (this.completedStops.includes(stopId)) {
      this.completedStops = this.completedStops.filter(id => id !== stopId);
    } else {
      this.completedStops.push(stopId);
    }
    localStorage.setItem('buckingham_completed_stops', JSON.stringify(this.completedStops));
    this.renderStopsList();
    this.renderCompletedChecklist();
  }

  changeFontSize(delta) {
    this.fontSizeMultiplier = Math.max(0.8, Math.min(1.4, this.fontSizeMultiplier + delta));
    localStorage.setItem('buckingham_font_size', this.fontSizeMultiplier);
    if (this.modalTabNarrative) {
      this.modalTabNarrative.style.fontSize = `${0.92 * this.fontSizeMultiplier}rem`;
    }
  }

  checkUrlHash() {
    const hash = window.location.hash;
    if (hash.startsWith('#stop=')) {
      const id = parseInt(hash.replace('#stop=', ''));
      if (!isNaN(id)) setTimeout(() => this.selectStop(id), 300);
    }
  }

  openInstallGuide() {
    if (this.installModal) this.installModal.classList.add('active');
  }

  closeInstallGuide() {
    if (this.installModal) this.installModal.classList.remove('active');
  }

  // --- SELECTOR DE VOZ CON BOTÓN DE PRUEBA ---
  openVoiceSettings() {
    const listContainer = document.getElementById('available-voices-list');
    if (!listContainer) return;

    const voices = this.audioEngine.getAvailableVoicesForCurrentLang();
    if (voices.length === 0) {
      listContainer.innerHTML = '<p style="color:var(--text-muted); font-size:0.85rem; padding:12px; text-align:center;">Cargando voces del sistema...</p>';
      setTimeout(() => this.openVoiceSettings(), 300);
    } else {
      listContainer.innerHTML = voices.map(v => {
        const isSelected = this.audioEngine.selectedVoice?.voiceURI === v.voiceURI;
        return `
          <div class="voice-select-item ${isSelected ? 'active' : ''}">
            <div style="flex:1; cursor:pointer;" onclick="window.app.selectVoice('${v.voiceURI}')">
              <div style="font-weight:600; font-size:0.85rem; display:flex; align-items:center; gap:6px;">
                ${isSelected ? '<i class="fa-solid fa-circle-check" style="color:var(--gold-primary);"></i>' : ''}
                ${v.name}
              </div>
              <div style="font-size:0.7rem; color:var(--text-muted);">${v.lang} ${v.localService ? '• Voz Local' : '• Online/Natural'}</div>
            </div>
            <button class="btn-voice-test" onclick="window.app.previewVoice('${v.voiceURI}')" title="Probar voz">
              <i class="fa-solid fa-volume-high"></i> Probar
            </button>
          </div>
        `;
      }).join('');
    }

    if (this.voiceModal) this.voiceModal.classList.add('active');
  }

  selectVoice(voiceUri) {
    this.audioEngine.setVoiceByUri(voiceUri);
    this.openVoiceSettings();
  }

  previewVoice(voiceUri) {
    this.audioEngine.previewVoice(voiceUri);
  }

  closeVoiceSettings() {
    if (this.voiceModal) this.voiceModal.classList.remove('active');
  }

  registerServiceWorker() {
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js')
          .then(reg => console.log('✓ Service Worker Offline:', reg.scope))
          .catch(err => console.warn('SW error:', err));
      });
    }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.app = new BuckinghamApp();
});
