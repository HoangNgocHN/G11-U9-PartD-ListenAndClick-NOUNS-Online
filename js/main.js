/* ============================================================
   MAIN — Role router + Phaser init
   ============================================================ */

// HIDPI fix
(function enableCrispText() {
  const Factory = Phaser.GameObjects.GameObjectFactory.prototype;
  const _origText = Factory.text;
  const resolution = Math.max(2, window.devicePixelRatio || 1);
  Factory.text = function (x, y, text, style) {
    const t = _origText.call(this, x, y, text, style);
    t.setResolution(resolution);
    return t;
  };
})();

window.addEventListener('load', () => {
  const savedRole = sessionStorage.getItem('lnc-role');
  if (savedRole) {
    startWithRole(savedRole);
    return;
  }
  setupRoleSelector();
});

function setupRoleSelector() {
  document.querySelectorAll('.role-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const role = btn.dataset.role;
      sessionStorage.setItem('lnc-role', role);
      startWithRole(role);
    });
  });
}

function startWithRole(role) {
  document.getElementById('role-selector').classList.add('hidden');

  SYNC.init(role);

  if (role === 'student') {
    startStudent();
  } else if (role === 'teacher') {
    startTeacher();
  }
}

function startStudent() {
  document.getElementById('student-view').classList.remove('hidden');

  // REGISTER SYNC HANDLERS AT STUDENT STARTUP — không đợi GameScene
  // Annotation handlers là DOM-only, không cần Phaser scene ready
  SYNC.on(SYNC.MSG.TEACHER_ANNOTATION, (data) => {
    window.showStudentAnnotation(data.text);
  });
  SYNC.on(SYNC.MSG.TEACHER_CLEAR_ANNO, () => {
    window.clearStudentAnnotations();
  });

  // Update teacher status in header
  SYNC.onPeerOnline(() => {
    const el = document.getElementById('student-teacher-status');
    if (!el) return;
    el.textContent = '🟢 Teacher online';
    el.className = 'status-online';
  });
  SYNC.onPeerOffline(() => {
    const el = document.getElementById('student-teacher-status');
    if (!el) return;
    el.textContent = '⚪ Waiting for teacher';
    el.className = 'status-offline';
  });

  const phaserConfig = {
    type: Phaser.AUTO,
    parent: 'game-container',
    backgroundColor: GAME_CONFIG.backgroundColor,
    scale: {
      mode: Phaser.Scale.FIT,
      autoCenter: Phaser.Scale.CENTER_BOTH,
      width: GAME_CONFIG.width,
      height: GAME_CONFIG.height
    },
    scene: [BootScene, MenuScene, GameScene, ResultScene]
  };

  new Phaser.Game(phaserConfig);
}

// ============================================================
// STANDALONE ANNOTATION FUNCTIONS (DOM-only, no Phaser dependency)
// ============================================================
window.showStudentAnnotation = function (text) {
  const empty   = document.getElementById('notes-empty');
  const current = document.getElementById('notes-current');
  const recent  = document.getElementById('notes-recent');

  if (!current || !recent) return;

  if (empty) empty.classList.add('hidden');

  // Push previous current to recent chips
  if (current.textContent && !current.classList.contains('hidden')) {
    const chip = document.createElement('span');
    chip.className = 'notes-recent-chip';
    chip.textContent = current.textContent;
    recent.insertBefore(chip, recent.firstChild);
    while (recent.children.length > 8) {
      recent.removeChild(recent.lastChild);
    }
  }

  current.textContent = text;
  current.classList.remove('hidden');

  // Re-trigger pop animation
  current.style.animation = 'none';
  void current.offsetWidth;
  current.style.animation = '';
};

window.clearStudentAnnotations = function () {
  const empty   = document.getElementById('notes-empty');
  const current = document.getElementById('notes-current');
  const recent  = document.getElementById('notes-recent');

  if (current) {
    current.textContent = '';
    current.classList.add('hidden');
  }
  if (recent) recent.innerHTML = '';
  if (empty) empty.classList.remove('hidden');
};

function startTeacher() {
  document.getElementById('teacher-view').classList.remove('hidden');

  // Preload audio on teacher side (so teacher can hear for reference)
  if (typeof preloadAllAudio === 'function') {
    preloadAllAudio();
  }

  window.initTeacher();

  // Also play audio locally when teacher clicks play (for teacher reference)
  document.getElementById('t-play-btn').addEventListener('click', () => {
    if (window.teacherState.currentQuestion && typeof audioCache !== 'undefined') {
      const word = window.teacherState.currentQuestion.correctWord;
      const audio = audioCache[word];
      if (audio) {
        try {
          audio.pause();
          audio.currentTime = 0;
          audio.play().catch(() => {});
        } catch (e) {}
      }
    }
  });
}

// Helper for testing — clear cả role và room code
window.resetRole = function () {
  sessionStorage.removeItem('lnc-role');
  sessionStorage.removeItem('lnc-room');
  location.reload();
};
