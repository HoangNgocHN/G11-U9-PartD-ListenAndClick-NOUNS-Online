/* ============================================================
   MENU SCENE — Modern pastel start screen
   ============================================================ */

class MenuScene extends Phaser.Scene {
  constructor() { super({ key: 'MenuScene' }); }

  create() {
    const W = GAME_CONFIG.width;
    const H = GAME_CONFIG.height;

    this.createBackground();
    this.createHeroIcon(W / 2, 180);
    this.createTitle(W / 2, 310);
    this.createInstructions(W / 2, 430);
    this.createStartButton(W / 2, 640);
  }

  createBackground() {
    const W = GAME_CONFIG.width;
    const H = GAME_CONFIG.height;
    this.add.rectangle(W / 2, H / 2, W, H, 0xFEF9F3);

    // Soft pastel circles (large, blurred feel via low opacity)
    const blobs = [
      { x: W * 0.15, y: H * 0.2, r: 200, color: 0xFFB3C1, alpha: 0.25 },
      { x: W * 0.85, y: H * 0.3, r: 180, color: 0xA8EAE5, alpha: 0.3 },
      { x: W * 0.2, y: H * 0.8, r: 160, color: 0xFFD93D, alpha: 0.2 },
      { x: W * 0.8, y: H * 0.75, r: 220, color: 0xC7B8EA, alpha: 0.2 }
    ];

    blobs.forEach(b => {
      const circle = this.add.circle(b.x, b.y, b.r, b.color, b.alpha);
      this.tweens.add({
        targets: circle,
        y: b.y + 30,
        duration: 4000 + Math.random() * 2000,
        yoyo: true,
        repeat: -1,
        ease: 'Sine.inOut'
      });
    });
  }

  createHeroIcon(x, y) {
    // Headphones emoji with soft circle behind
    const bg = this.add.circle(x, y, 60, 0xFFFFFF, 1);
    bg.setStrokeStyle(0);

    // Soft shadow
    const shadow = this.add.circle(x, y + 3, 60, 0x000000, 0.05);
    shadow.setDepth(-1);

    const icon = this.add.text(x, y, '🎧', {
      fontSize: '72px'
    }).setOrigin(0.5);

    this.tweens.add({
      targets: [bg, icon],
      scale: { from: 0.9, to: 1 },
      duration: 600,
      ease: 'Back.out'
    });

    this.tweens.add({
      targets: icon,
      y: y - 5,
      duration: 2000,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.inOut'
    });
  }

  createTitle(x, y) {
    // Main title - clean typography
    const title = this.add.text(x, y, 'Listen & Click', {
      fontFamily: 'Quicksand, Inter, Arial',
      fontSize: '56px',
      fontStyle: '700',
      color: '#2D3748'
    }).setOrigin(0.5);

    // Subtitle
    const subtitle = this.add.text(x, y + 55, 'Unit 9 · Social Issues · Audio Vocabulary Quiz', {
      fontFamily: 'Inter, Arial',
      fontSize: '16px',
      fontStyle: '500',
      color: '#718096',
      letterSpacing: 2
    }).setOrigin(0.5);

    this.tweens.add({
      targets: [title, subtitle],
      alpha: { from: 0, to: 1 },
      y: '+=0',
      duration: 600,
      ease: 'Cubic.out'
    });
  }

  createInstructions(x, y) {
    // Clean card with instructions
    const card = this.add.graphics();
    card.fillStyle(0xFFFFFF, 1);
    card.fillRoundedRect(x - 300, y - 80, 600, 160, 20);
    // Soft shadow
    const shadow = this.add.graphics();
    shadow.fillStyle(0x2D3748, 0.06);
    shadow.fillRoundedRect(x - 298, y - 76, 596, 160, 20);
    shadow.setDepth(-1);

    // Title
    this.add.text(x, y - 55, 'HOW IT WORKS', {
      fontFamily: 'Inter, Arial',
      fontSize: '12px',
      fontStyle: '700',
      color: '#FF6B8A',
      letterSpacing: 4
    }).setOrigin(0.5);

    const lines = [
      { icon: '🔊', text: 'Press Play to hear the English definition' },
      { icon: '🎯', text: 'Pick one of 4 words that matches' },
      { icon: '🔁', text: 'Replay if needed — each costs 5 points' }
     
    ];

    lines.forEach((line, i) => {
      const rowY = y - 25 + i * 28;
      this.add.text(x - 250, rowY, line.icon, {
        fontSize: '20px'
      }).setOrigin(0, 0.5);

      this.add.text(x - 215, rowY, line.text, {
        fontFamily: 'Inter, Arial',
        fontSize: '15px',
        fontStyle: '500',
        color: '#4A5568'
      }).setOrigin(0, 0.5);
    });
  }

  createStartButton(x, y) {
    const C = GAME_CONFIG.colors;

    // Shadow
    const shadow = this.add.graphics();
    shadow.fillStyle(C.primary, 0.3);
    shadow.fillRoundedRect(x - 130 + 2, y - 28 + 6, 260, 56, 28);

    // Main button
    const btn = this.add.rectangle(x, y, 260, 56, C.primary)
      .setStrokeStyle(0)
      .setInteractive({ useHandCursor: true });

    // Rounded via graphics
    const btnG = this.add.graphics();
    btnG.fillStyle(C.primary, 1);
    btnG.fillRoundedRect(x - 130, y - 28, 260, 56, 28);
    btn.setAlpha(0); // hide rectangle, use graphics

    // Inner highlight
    btnG.fillStyle(0xFFFFFF, 0.15);
    btnG.fillRoundedRect(x - 125, y - 25, 250, 20, 24);

    const txt = this.add.text(x, y, 'Start Quiz', {
      fontFamily: 'Inter, Arial',
      fontSize: '20px',
      fontStyle: '600',
      color: '#FFFFFF',
      letterSpacing: 1
    }).setOrigin(0.5);

    // Subtle pulse
    const pulseTargets = { scale: 1 };
    this.tweens.add({
      targets: pulseTargets,
      scale: { from: 1, to: 1.03 },
      duration: 1200,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.inOut',
      onUpdate: () => {
        txt.setScale(pulseTargets.scale);
      }
    });

    // Invisible hit area (covers rounded btn)
    const hit = this.add.rectangle(x, y, 260, 56, 0xFFFFFF, 0)
      .setInteractive({ useHandCursor: true });

    hit.on('pointerover', () => {
      btnG.clear();
      btnG.fillStyle(0xE55777, 1);  // darker coral
      btnG.fillRoundedRect(x - 130, y - 28, 260, 56, 28);
      btnG.fillStyle(0xFFFFFF, 0.2);
      btnG.fillRoundedRect(x - 125, y - 25, 250, 20, 24);
      this.tweens.add({ targets: txt, scale: 1.08, duration: 150 });
    });

    hit.on('pointerout', () => {
      btnG.clear();
      btnG.fillStyle(C.primary, 1);
      btnG.fillRoundedRect(x - 130, y - 28, 260, 56, 28);
      btnG.fillStyle(0xFFFFFF, 0.15);
      btnG.fillRoundedRect(x - 125, y - 25, 250, 20, 24);
    });

    hit.on('pointerdown', () => {
      this.cameras.main.fadeOut(400, 254, 249, 243);
      this.time.delayedCall(400, () => this.scene.start('GameScene'));
    });

    // Fly in animation
    [btnG, txt, shadow, hit].forEach(obj => {
      obj.setAlpha(0);
    });
    this.tweens.add({
      targets: [btnG, txt, shadow, hit],
      alpha: 1,
      duration: 500,
      delay: 400,
      ease: 'Cubic.out'
    });
  }
}
