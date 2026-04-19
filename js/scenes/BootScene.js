/* ============================================================
   BOOT SCENE — Create modern pastel textures + preload audio
   ============================================================ */

class BootScene extends Phaser.Scene {
  constructor() { super({ key: 'BootScene' }); }

  preload() {
    this.createChoiceTextures();
    this.createPlayButtonTexture();
    this.createReplayButtonTexture();
    this.createParticleTexture();

    preloadAllAudio();

    // Loading screen
    const W = GAME_CONFIG.width;
    const H = GAME_CONFIG.height;
    this.add.rectangle(W / 2, H / 2, W, H, 0xFEF9F3);

    // Animated loading dots
    const loadText = this.add.text(W / 2, H / 2 - 20, 'Loading audio', {
      fontFamily: 'Inter, Arial',
      fontSize: '28px',
      fontStyle: '600',
      color: '#2D3748'
    }).setOrigin(0.5);

    const dots = this.add.text(W / 2 + 110, H / 2 - 20, '...', {
      fontFamily: 'Inter, Arial',
      fontSize: '28px',
      fontStyle: '600',
      color: '#FF6B8A'
    }).setOrigin(0, 0.5);

    this.tweens.add({
      targets: dots,
      alpha: { from: 0.3, to: 1 },
      duration: 500,
      yoyo: true,
      repeat: -1
    });

    // Headphones emoji centered above
    const icon = this.add.text(W / 2, H / 2 - 80, '🎧', {
      fontSize: '72px'
    }).setOrigin(0.5);

    this.tweens.add({
      targets: icon,
      scale: { from: 1, to: 1.1 },
      duration: 1000,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.inOut'
    });
  }

  create() {
    // Classroom mode: skip menu, go straight to game (teacher controls everything)
    const nextScene = GAME_CONFIG.classroomMode ? 'GameScene' : 'MenuScene';
    this.time.delayedCall(500, () => {
      this.scene.start(nextScene);
    });
  }

  // ========== CHOICE TEXTURES — White cards with soft shadow ==========
  createChoiceTextures() {
    const C = GAME_CONFIG.colors;
    const W = 480;
    const H = 90;

    // Normal: white with subtle gray border
    this.makeChoice('choiceNormal', W, H, 0xFFFFFF, C.cardBorder, 1.5);

    // Hover: white with primary border + subtle shadow
    this.makeChoice('choiceHover', W, H, 0xFFFFFF, C.primary, 2.5);

    // Correct: soft green tint
    this.makeChoice('choiceCorrect', W, H, 0xE8F5E9, C.success, 3);

    // Wrong: soft red tint
    this.makeChoice('choiceWrong', W, H, 0xFFEBEE, C.danger, 3);

    // Disabled: gray muted
    this.makeChoice('choiceDisabled', W, H, 0xF7FAFC, 0xCBD5E0, 1);
  }

  makeChoice(name, width, height, bgColor, borderColor, borderWidth) {
    const g = this.add.graphics();

    // Fill
    g.fillStyle(bgColor, 1);
    g.fillRoundedRect(0, 0, width, height, 16);

    // Border
    g.lineStyle(borderWidth, borderColor, 1);
    g.strokeRoundedRect(0, 0, width, height, 16);

    g.generateTexture(name, width, height);
    g.destroy();
  }

  // ========== PLAY BUTTON — coral gradient circle ==========
  createPlayButtonTexture() {
    const size = 180;
    const C = GAME_CONFIG.colors;

    // Soft outer glow
    const glowG = this.add.graphics();
    for (let i = 6; i >= 0; i--) {
      glowG.fillStyle(C.primary, 0.04 + (i * 0.02));
      glowG.fillCircle(size / 2 + 30, size / 2 + 30, size / 2 + 30 - i * 4);
    }
    glowG.generateTexture('playGlow', size + 60, size + 60);
    glowG.destroy();

    // Main button
    const g = this.add.graphics();

    // Gradient-like effect (2 circles)
    g.fillStyle(0xFFB3C1, 1);
    g.fillCircle(size / 2, size / 2, size / 2);

    g.fillStyle(C.primary, 1);
    g.fillCircle(size / 2, size / 2 + 3, size / 2 - 6);

    // Inner highlight (glass effect)
    g.fillStyle(0xFFFFFF, 0.25);
    g.fillEllipse(size / 2, size / 2 - 20, size - 40, size / 2 - 20);

    // Play triangle (white)
    g.fillStyle(0xFFFFFF, 1);
    const cx = size / 2 + 10;
    const cy = size / 2;
    const trSize = 38;
    g.fillTriangle(
      cx - trSize / 2, cy - trSize,
      cx - trSize / 2, cy + trSize,
      cx + trSize, cy
    );

    g.generateTexture('playButton', size, size);
    g.destroy();
  }

  // ========== REPLAY BUTTON — mint teal circle ==========
  createReplayButtonTexture() {
    const size = 72;
    const C = GAME_CONFIG.colors;

    const g = this.add.graphics();

    // Outer soft glow
    g.fillStyle(C.secondary, 0.12);
    g.fillCircle(size / 2, size / 2, size / 2 + 6);

    // Main mint gradient
    g.fillStyle(C.secondarySoft, 1);
    g.fillCircle(size / 2, size / 2, size / 2);
    g.fillStyle(C.secondary, 1);
    g.fillCircle(size / 2, size / 2 + 2, size / 2 - 4);

    // Highlight
    g.fillStyle(0xFFFFFF, 0.25);
    g.fillEllipse(size / 2, size / 2 - 10, size - 20, size / 2 - 10);

    g.generateTexture('replayButton', size, size);
    g.destroy();
  }

  createParticleTexture() {
    const g = this.add.graphics();
    g.fillStyle(0xFFFFFF, 1);
    g.fillCircle(6, 6, 5);
    g.generateTexture('particle', 12, 12);
    g.destroy();
  }
}

// ============== AUDIO PRELOAD ==============
const audioCache = {};

function preloadAllAudio() {
  VOCABULARY.forEach(entry => {
    const audio = new Audio(getAudioPath(entry));
    audio.preload = 'auto';
    audio.load();
    audioCache[entry.word] = audio;
  });
}

function playWordAudio(word, onEnd) {
  const audio = audioCache[word];
  if (!audio) return;
  try {
    audio.pause();
    audio.currentTime = 0;
  } catch (e) {}
  const onEndHandler = () => {
    audio.removeEventListener('ended', onEndHandler);
    if (onEnd) onEnd();
  };
  audio.addEventListener('ended', onEndHandler);
  audio.play().catch(err => {
    console.warn('Audio play failed:', err);
    if (onEnd) onEnd();
  });
}

function stopAllAudio() {
  Object.values(audioCache).forEach(a => {
    try { a.pause(); a.currentTime = 0; } catch (e) {}
  });
}
