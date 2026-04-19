/* ============================================================
   GAME CONFIG — Modern Pastel Edition
   ============================================================ */

const GAME_CONFIG = {
  width: 1280,
  height: 760,
  backgroundColor: '#FEF9F3',  // cream

  // Game flow — Dùng HẾT tất cả audio (không lặp)
  totalQuestions: 16,
  choicesPerQuestion: 4,
  useAllAudioNoRepeat: true,
  maxRetryPasses: 3,
  retryScoreMultiplier: 0.5,

  // CLASSROOM MODE — Teacher-Gated (A1) + Teacher-Approved Next (A2)
  classroomMode: true,          // true = student KHÔNG tự play/next được
  autoPlayOnNewQuestion: false, // Teacher mode: KHÔNG tự play khi câu mới

  // Scoring
  scoring: {
    basePerQuestion:     100,
    replayPenalty:       5,
    wrongPenalty:        25,
    minScorePerQuestion: 0
  },

  // Colors (Phaser hex) — soft pastel
  colors: {
    primary:        0xFF6B8A,     // coral pink
    primarySoft:    0xFFB3C1,
    secondary:      0x4ECDC4,     // mint teal
    secondarySoft:  0xA8EAE5,
    accent:         0xFFD93D,     // sunny yellow
    success:        0x6BCB77,     // leaf green
    danger:         0xF87171,     // soft red

    bg:             0xFEF9F3,     // cream
    bgMid:          0xF3F0FF,     // soft lavender
    bgEnd:          0xE7F5FF,     // sky blue

    cardBg:         0xFFFFFF,
    cardBorder:     0xE2E8F0,
    cardHover:      0xFFF5F7,

    textPrimary:    0x2D3748,
    textSecondary:  0x4A5568,
    textMuted:      0xA0AEC0
  },

  // Animation
  anim: {
    correctFlashDuration: 600,
    wrongShakeDuration:   400,
    playButtonPulse:      1500,
    hoverScale:           1.03
  }
};
