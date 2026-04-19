/* ============================================================
   RESULT SCENE — Modern Pastel Edition
   ============================================================ */

class ResultScene extends Phaser.Scene {
  constructor() { super({ key: 'ResultScene' }); }

  init(data) {
    this.score = data.score || 0;
    this.firstTry = data.firstTry || 0;
    this.results = data.results || [];
  }

  create() {
    const W = GAME_CONFIG.width;
    const H = GAME_CONFIG.height;

    this.createBackground();
    this.cameras.main.fadeIn(500, 254, 249, 243);

    this.createTitle(W / 2, 130);

    const stars = this.calculateStars();
    this.drawStars(W / 2, 250, stars);

    this.drawStatsPanel(W / 2, 440);

    this.drawPlayAgainButton(W / 2 - 140, 660);
    this.drawMenuButton(W / 2 + 140, 660);

    if (stars === 3) this.launchConfetti();
  }

  createBackground() {
    const W = GAME_CONFIG.width;
    const H = GAME_CONFIG.height;

    this.add.rectangle(W / 2, H / 2, W, H, 0xFEF9F3);

    // Pastel blobs
    const blobs = [
      { x: W * 0.15, y: H * 0.2, r: 200, color: 0xFFB3C1, alpha: 0.15 },
      { x: W * 0.85, y: H * 0.3, r: 180, color: 0xA8EAE5, alpha: 0.18 },
      { x: W * 0.2, y: H * 0.85, r: 160, color: 0xFFD93D, alpha: 0.12 },
      { x: W * 0.8, y: H * 0.75, r: 220, color: 0xC7B8EA, alpha: 0.12 }
    ];
    blobs.forEach(b => this.add.circle(b.x, b.y, b.r, b.color, b.alpha));
  }

  createTitle(x, y) {
    const stars = this.calculateStars();
    const message = stars === 3 ? 'Outstanding!' :
                    stars === 2 ? 'Well done!' :
                    stars === 1 ? 'Good effort!' :
                                  'Keep practicing!';

    this.add.text(x, y - 30, 'QUIZ COMPLETE', {
      fontFamily: 'Inter, Arial',
      fontSize: '13px',
      fontStyle: '700',
      color: '#A0AEC0',
      letterSpacing: 5
    }).setOrigin(0.5);

    const main = this.add.text(x, y + 10, message, {
      fontFamily: 'Quicksand, Inter, Arial',
      fontSize: '56px',
      fontStyle: '700',
      color: '#2D3748'
    }).setOrigin(0.5);

    this.tweens.add({
      targets: main,
      scale: { from: 0.8, to: 1 },
      duration: 700,
      ease: 'Back.out'
    });
  }

  calculateStars() {
    const max = GAME_CONFIG.totalQuestions * GAME_CONFIG.scoring.basePerQuestion;
    if (this.score >= max * 0.8) return 3;
    if (this.score >= max * 0.5) return 2;
    if (this.score >= max * 0.2) return 1;
    return 0;
  }

  drawStars(x, y, count) {
    const offsets = [-110, 0, 110];
    const C = GAME_CONFIG.colors;

    offsets.forEach((ox, i) => {
      const sx = x + ox;
      const filled = i < count;

      // Star background circle
      const bgColor = filled ? 0xFFD93D : 0xE2E8F0;
      const circle = this.add.circle(sx, y, 42, bgColor, filled ? 0.25 : 0.5);

      // Star shape
      const star = this.add.star(sx, y, 5, 22, 48,
        filled ? C.accent : 0xCBD5E0
      );
      if (filled) star.setStrokeStyle(2, 0xFFFFFF);

      circle.setScale(0);
      star.setScale(0);

      this.tweens.add({
        targets: [circle, star],
        scale: 1,
        duration: 500,
        delay: 300 + i * 200,
        ease: 'Back.out',
        onComplete: () => {
          if (filled) {
            this.softSparkle(sx, y);
            this.tweens.add({
              targets: star,
              angle: { from: -8, to: 8 },
              duration: 2500,
              yoyo: true, repeat: -1,
              ease: 'Sine.inOut'
            });
          }
        }
      });
    });
  }

  softSparkle(x, y) {
    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * Math.PI * 2;
      const p = this.add.image(x, y, 'particle').setTint(0xFFD93D).setScale(0.5);
      this.tweens.add({
        targets: p,
        x: x + Math.cos(angle) * 60,
        y: y + Math.sin(angle) * 60,
        scale: 0, alpha: 0,
        duration: 800,
        onComplete: () => p.destroy()
      });
    }
  }

  drawStatsPanel(x, y) {
    const card = this.add.container(x, y);

    // Soft shadow
    const shadow = this.add.graphics();
    shadow.fillStyle(0x2D3748, 0.08);
    shadow.fillRoundedRect(-340, -100 + 6, 680, 200, 24);
    card.add(shadow);

    // White card
    const bg = this.add.graphics();
    bg.fillStyle(0xFFFFFF, 1);
    bg.fillRoundedRect(-340, -100, 680, 200, 24);
    card.add(bg);

    // Stats
    const maxScore = GAME_CONFIG.totalQuestions * GAME_CONFIG.scoring.basePerQuestion;
    const totalReplays = this.results.reduce((sum, r) => sum + r.replays, 0);
    const totalWrongs = this.results.reduce((sum, r) => sum + r.wrongs, 0);

    const rows = [
      { label: 'Final Score',   value: this.score + ' / ' + maxScore, color: '#FF6B8A', icon: '🎯' },
      { label: 'Perfect Picks', value: this.firstTry + ' / ' + this.results.length, color: '#6BCB77', icon: '✨' },
      { label: 'Total Replays', value: totalReplays.toString(), color: '#4ECDC4', icon: '🔁' },
      { label: 'Wrong Picks',   value: totalWrongs.toString(), color: '#F87171', icon: '❌' }
    ];

    rows.forEach((row, i) => {
      const col = i % 2;
      const rowIdx = Math.floor(i / 2);
      const rx = col === 0 ? -170 : 170;
      const ry = -50 + rowIdx * 70;

      // Icon
      card.add(this.add.text(rx - 90, ry - 8, row.icon, {
        fontSize: '22px'
      }).setOrigin(0.5));

      // Label
      card.add(this.add.text(rx, ry - 15, row.label.toUpperCase(), {
        fontFamily: 'Inter, Arial',
        fontSize: '10px',
        fontStyle: '700',
        color: '#A0AEC0',
        letterSpacing: 2
      }).setOrigin(0.5));

      // Value
      card.add(this.add.text(rx, ry + 12, row.value, {
        fontFamily: 'Inter, Arial',
        fontSize: '24px',
        fontStyle: '700',
        color: row.color
      }).setOrigin(0.5));
    });

    card.setScale(0);
    this.tweens.add({
      targets: card, scale: 1, duration: 500,
      delay: 1000, ease: 'Back.out'
    });
  }

  drawPlayAgainButton(x, y) {
    this.createSoftButton(x, y, 'Play Again', 0xFF6B8A, 0xFFFFFF, () => {
      this.cameras.main.fadeOut(300, 254, 249, 243);
      this.time.delayedCall(300, () => this.scene.start('GameScene'));
    });
  }

  drawMenuButton(x, y) {
    this.createSoftButton(x, y, 'Main Menu', 0xFFFFFF, 0x2D3748, () => {
      this.cameras.main.fadeOut(300, 254, 249, 243);
      this.time.delayedCall(300, () => this.scene.start('MenuScene'));
    }, true);
  }

  createSoftButton(x, y, label, fillColor, textColor, onClick, isOutline) {
    const width = 240;
    const height = 56;

    // Shadow
    const shadow = this.add.graphics();
    if (!isOutline) {
      shadow.fillStyle(fillColor, 0.3);
      shadow.fillRoundedRect(x - width / 2, y - height / 2 + 6, width, height, 28);
    } else {
      shadow.fillStyle(0x2D3748, 0.08);
      shadow.fillRoundedRect(x - width / 2, y - height / 2 + 4, width, height, 28);
    }

    // Main
    const btn = this.add.graphics();
    btn.fillStyle(fillColor, 1);
    btn.fillRoundedRect(x - width / 2, y - height / 2, width, height, 28);
    if (isOutline) {
      btn.lineStyle(2, 0xE2E8F0, 1);
      btn.strokeRoundedRect(x - width / 2, y - height / 2, width, height, 28);
    } else {
      // Inner highlight
      btn.fillStyle(0xFFFFFF, 0.18);
      btn.fillRoundedRect(x - width / 2 + 5, y - height / 2 + 5, width - 10, 20, 24);
    }

    const txt = this.add.text(x, y, label, {
      fontFamily: 'Inter, Arial',
      fontSize: '18px',
      fontStyle: '600',
      color: typeof textColor === 'number' ? '#' + textColor.toString(16).padStart(6, '0') : textColor
    }).setOrigin(0.5);

    // Hit area
    const hit = this.add.rectangle(x, y, width, height, 0xFFFFFF, 0)
      .setInteractive({ useHandCursor: true });

    hit.on('pointerover', () => {
      btn.clear();
      const hoverColor = isOutline ? 0xFEF9F3 : this.darkenColor(fillColor, 0.1);
      btn.fillStyle(hoverColor, 1);
      btn.fillRoundedRect(x - width / 2, y - height / 2, width, height, 28);
      if (isOutline) {
        btn.lineStyle(2, fillColor === 0xFFFFFF ? 0xFF6B8A : fillColor, 1);
        btn.strokeRoundedRect(x - width / 2, y - height / 2, width, height, 28);
      } else {
        btn.fillStyle(0xFFFFFF, 0.2);
        btn.fillRoundedRect(x - width / 2 + 5, y - height / 2 + 5, width - 10, 20, 24);
      }
      this.tweens.add({ targets: txt, scale: 1.06, duration: 150 });
    });

    hit.on('pointerout', () => {
      btn.clear();
      btn.fillStyle(fillColor, 1);
      btn.fillRoundedRect(x - width / 2, y - height / 2, width, height, 28);
      if (isOutline) {
        btn.lineStyle(2, 0xE2E8F0, 1);
        btn.strokeRoundedRect(x - width / 2, y - height / 2, width, height, 28);
      } else {
        btn.fillStyle(0xFFFFFF, 0.18);
        btn.fillRoundedRect(x - width / 2 + 5, y - height / 2 + 5, width - 10, 20, 24);
      }
      this.tweens.add({ targets: txt, scale: 1, duration: 150 });
    });

    hit.on('pointerdown', onClick);
  }

  darkenColor(hex, amount) {
    const r = (hex >> 16) & 0xff;
    const g = (hex >> 8) & 0xff;
    const b = hex & 0xff;
    return (Math.round(r * (1 - amount)) << 16) |
           (Math.round(g * (1 - amount)) << 8) |
            Math.round(b * (1 - amount));
  }

  launchConfetti() {
    const W = GAME_CONFIG.width;
    // Soft pastel confetti
    const colors = [0xFF6B8A, 0xFFB3C1, 0x4ECDC4, 0xA8EAE5, 0xFFD93D, 0xC7B8EA];

    for (let i = 0; i < 60; i++) {
      this.time.delayedCall(i * 50, () => {
        const x = Phaser.Math.Between(0, W);
        const p = this.add.rectangle(x, -20,
          Phaser.Math.Between(8, 14), Phaser.Math.Between(8, 14),
          Phaser.Utils.Array.GetRandom(colors));
        p.setAngle(Phaser.Math.Between(0, 360));
        p.setAlpha(0.85);

        this.tweens.add({
          targets: p,
          y: GAME_CONFIG.height + 30,
          angle: '+=' + Phaser.Math.Between(180, 540),
          duration: Phaser.Math.Between(2500, 4500),
          ease: 'Cubic.in',
          onComplete: () => p.destroy()
        });
      });
    }
  }
}
