/**
 * Motor de Audio para la Autoguía del Palacio de Buckingham
 * Reproducción de Audios de Estudio en MP3 (ES y EN 100% nativos)
 */

class TourAudioEngine {
  constructor() {
    this.audioElement = new Audio();
    this.currentStop = null;
    this.isPlaying = false;
    this.isPaused = false;
    
    this.language = localStorage.getItem('buckingham_lang') || 'es';
    this.rate = parseFloat(localStorage.getItem('buckingham_audio_rate')) || 1.0;
    
    this.elapsedSeconds = 0;
    this.totalSeconds = 0;
    this.onProgressCallback = null;
    this.onStateChangeCallback = null;

    this.setupAudioListeners();
    this.initMediaSession();
  }

  setupAudioListeners() {
    this.audioElement.addEventListener('loadedmetadata', () => {
      if (this.audioElement.duration && !isNaN(this.audioElement.duration)) {
        this.totalSeconds = Math.floor(this.audioElement.duration);
        this.notifyProgress();
      }
    });

    this.audioElement.addEventListener('timeupdate', () => {
      this.elapsedSeconds = Math.floor(this.audioElement.currentTime);
      this.notifyProgress();
    });

    this.audioElement.addEventListener('play', () => {
      this.isPlaying = true;
      this.isPaused = false;
      this.notifyStateChange();
    });

    this.audioElement.addEventListener('pause', () => {
      this.isPaused = true;
      this.notifyStateChange();
    });

    this.audioElement.addEventListener('ended', () => {
      this.isPlaying = false;
      this.isPaused = false;
      this.elapsedSeconds = this.totalSeconds;
      this.notifyProgress();
      this.notifyStateChange();
      
      if (window.app && window.app.markStopAsCompleted && this.currentStop) {
        window.app.markStopAsCompleted(this.currentStop.id);
      }
    });

    this.audioElement.addEventListener('error', (e) => {
      console.warn('Audio playback error:', e);
    });
  }

  setLanguage(lang) {
    this.language = lang;
    localStorage.setItem('buckingham_lang', lang);
    
    if (this.isPlaying && this.currentStop) {
      const cur = this.elapsedSeconds;
      this.stop(false);
      this.play(this.currentStop, cur);
    } else {
      this.notifyStateChange();
    }
  }

  setRate(newRate) {
    this.rate = Math.max(0.8, Math.min(1.5, newRate));
    localStorage.setItem('buckingham_audio_rate', this.rate);
    this.audioElement.playbackRate = this.rate;
    this.notifyStateChange();
  }

  initMediaSession() {
    if ('mediaSession' in navigator) {
      navigator.mediaSession.setActionHandler('play', () => this.resume());
      navigator.mediaSession.setActionHandler('pause', () => this.pause());
      navigator.mediaSession.setActionHandler('seekbackward', () => this.seekBy(-15));
      navigator.mediaSession.setActionHandler('seekforward', () => this.seekBy(15));
      navigator.mediaSession.setActionHandler('previoustrack', () => {
        if (window.app && window.app.playPreviousStop) window.app.playPreviousStop();
      });
      navigator.mediaSession.setActionHandler('nexttrack', () => {
        if (window.app && window.app.playNextStop) window.app.playNextStop();
      });
    }
  }

  updateMediaSessionMetadata(stop) {
    if ('mediaSession' in navigator && stop) {
      const isEn = this.language === 'en';
      const title = isEn ? `${stop.code}. ${stop.nameEn}` : `${stop.code}. ${stop.nameEs}`;
      const artist = isEn ? 'Buckingham Palace Audio Guide' : 'Palacio de Buckingham Autoguía';

      navigator.mediaSession.metadata = new MediaMetadata({
        title: title,
        artist: artist,
        album: 'State Rooms Tour',
        artwork: [
          { src: './icons/icon.svg', sizes: '512x512', type: 'image/svg+xml' }
        ]
      });
    }
  }

  play(stop, startOffsetSeconds = 0) {
    if (!stop) return;

    // Si es la misma parada y estaba pausada
    if (this.currentStop && this.currentStop.id === stop.id && this.isPaused) {
      this.resume();
      return;
    }

    this.currentStop = stop;
    
    // Determinar la ruta de archivo MP3 según idioma
    const audioPath = this.language === 'en' ? `audio/en/${stop.id}.mp3` : `audio/es/${stop.id}.mp3`;

    this.audioElement.src = audioPath;
    this.audioElement.playbackRate = this.rate;
    this.audioElement.currentTime = startOffsetSeconds;

    const durationParts = stop.duration.split(':');
    this.totalSeconds = parseInt(durationParts[0]) * 60 + parseInt(durationParts[1]);
    this.elapsedSeconds = startOffsetSeconds;

    this.updateMediaSessionMetadata(stop);

    this.audioElement.play().then(() => {
      this.isPlaying = true;
      this.isPaused = false;
      this.notifyStateChange();
    }).catch(err => {
      console.warn('Play error:', err);
    });

    this.notifyStateChange();
  }

  pause() {
    this.audioElement.pause();
    this.isPaused = true;
    this.notifyStateChange();
  }

  resume() {
    this.audioElement.play().then(() => {
      this.isPaused = false;
      this.isPlaying = true;
      this.notifyStateChange();
    }).catch(() => {});
  }

  togglePlayPause(stop) {
    if (this.isPlaying && !this.isPaused && (!stop || stop.id === this.currentStop?.id)) {
      this.pause();
    } else if (this.isPlaying && this.isPaused && (!stop || stop.id === this.currentStop?.id)) {
      this.resume();
    } else {
      this.play(stop || this.currentStop);
    }
  }

  stop(triggerCallback = true) {
    this.audioElement.pause();
    this.audioElement.currentTime = 0;
    this.isPlaying = false;
    this.isPaused = false;
    this.elapsedSeconds = 0;

    if ('mediaSession' in navigator) {
      navigator.mediaSession.playbackState = 'none';
    }

    if (triggerCallback) {
      this.notifyStateChange();
      this.notifyProgress();
    }
  }

  seekBy(seconds) {
    if (!this.currentStop) return;
    let target = this.elapsedSeconds + seconds;
    target = Math.max(0, Math.min(this.totalSeconds, target));
    this.seekTo(target);
  }

  seekTo(seconds) {
    if (!this.currentStop) return;
    this.elapsedSeconds = seconds;
    this.audioElement.currentTime = seconds;
    this.notifyProgress();
  }

  notifyProgress() {
    if (typeof this.onProgressCallback === 'function') {
      const dur = this.totalSeconds || 1;
      const pct = Math.min(100, Math.max(0, (this.elapsedSeconds / dur) * 100));
      this.onProgressCallback({
        elapsed: this.elapsedSeconds,
        total: this.totalSeconds,
        percent: pct,
        formattedElapsed: this.formatTime(this.elapsedSeconds),
        formattedTotal: this.formatTime(this.totalSeconds)
      });
    }
  }

  notifyStateChange() {
    if (typeof this.onStateChangeCallback === 'function') {
      this.onStateChangeCallback({
        isPlaying: this.isPlaying,
        isPaused: this.isPaused,
        currentStop: this.currentStop,
        rate: this.rate,
        language: this.language
      });
    }
  }

  formatTime(totalSecs) {
    const secs = Math.floor(totalSecs || 0);
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  }
}
