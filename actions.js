(() => {
  'use strict';

  /**
   * Configuración global de la arena.
   */
  const CONFIG = Object.freeze({
    TOTAL_QUESTIONS: 12,
    QUESTION_SECONDS: 15,
    URGENT_THRESHOLD_SEC: 5,
    BASE_POINTS: 100,
    SPEED_MULTIPLIER: 4,
    STREAK_BONUS_STEP: 15,
    TIMER_TICK_MS: 50,
    VICTORY_MIN_CORRECT: 6,
    SOUND_STORAGE_KEY: 'bba_sound_enabled',
    LANG_STORAGE_KEY: 'bba_ui_lang',
  });

  const I18N = Object.freeze({
    es: {
      pageTitle: 'Bolívar Bilingual Arena — Agilidad Bilingüe',
      langSwitcherAria: 'Idioma de la interfaz',
      soundOnLabel: 'Sonido',
      soundOffLabel: 'Silencio',
      soundOnAria: 'Silenciar efectos de sonido',
      soundOffAria: 'Activar efectos de sonido',
      soundTitle: 'Silenciar o activar efectos de sonido',
      heroBadge: 'Entrenamiento Cognitivo · Inglés ↔ Español',
      heroTitle:
        'Domina los <span class="text-neon-cyan">Idioms</span> y el <span class="text-neon-violet">Vocabulario Académico</span>',
      heroDescription:
        'Pon a prueba tu agilidad mental en 12 rondas de alta velocidad. Responde antes de que expire el reloj de 15 segundos, protege tu racha y escala hasta el rango máximo.',
      featureChipsAria: 'Características del desafío',
      chipQuestions: 'Preguntas',
      chipPerRound: 'Por ronda',
      chipMultiplier: 'Multiplicador',
      modeSelectorLabel: 'Elige tu dirección de desafío',
      modeEnEsName: 'Inglés a Español',
      modeEnEsDesc: 'Lee la expresión en inglés y elige su equivalente preciso.',
      modeEsEnName: 'Español a Inglés',
      modeEsEnDesc: 'Lee el concepto en español y selecciona el término exacto.',
      startBtn: 'Comenzar Desafío',
      keyboardHint:
        'Atajos: teclas <kbd>1</kbd>–<kbd>4</kbd> para responder · <kbd>Enter</kbd> para continuar',
      gameScreenAria: 'Arena de juego',
      hudProgress: 'Progreso',
      streakTitle: 'Racha actual',
      hudStreak: 'Racha',
      scoreTitle: 'Puntaje acumulado',
      hudScore: 'Puntos',
      timerTitle: 'Tiempo restante',
      hudTimer: 'Tiempo',
      optionsGridAria: 'Opciones de respuesta',
      directionEnEs: 'Traduce al Español',
      directionEsEn: 'Traduce al Inglés',
      categoryIdiom: 'Idiom',
      categoryAcademic: 'Académico',
      feedbackCorrect: '¡Correcto!',
      feedbackCorrectStreak: (streak) => `¡Correcto! Racha ×${streak}`,
      feedbackWrong: 'Respuesta incorrecta',
      feedbackTimeout: '¡Tiempo agotado!',
      feedbackAnswerPrefix: 'Respuesta correcta:',
      nextQuestion: 'Siguiente Pregunta',
      viewResults: 'Ver Resultados',
      finalScoreLabel: 'Puntaje Total',
      finalAccuracyLabel: 'Precisión',
      finalStreakLabel: 'Mejor Racha',
      breakdownIdioms: 'Expresiones Idiomáticas (Idioms)',
      breakdownAcademic: 'Vocabulario Académico',
      restartBtn: 'Jugar de Nuevo',
      changeModeBtn: 'Cambiar Modo',
      ranks: {
        S: {
          badge: 'Rango S · Leyenda Bilingüe',
          title: '¡Dominio Excepcional!',
          subtitle:
            'Tu precisión y velocidad mental en idioms y vocabulario académico están a nivel sobresaliente.',
        },
        A: {
          badge: 'Rango A · Estratega Académico',
          title: '¡Gran Desempeño en la Arena!',
          subtitle:
            'Manejas con soltura la mayoría de las expresiones. Un par de rondas más y alcanzarás la perfección.',
        },
        B: {
          badge: 'Rango B · Retador en Ascenso',
          title: '¡Buen Avance!',
          subtitle:
            'Tienes una base sólida; repasa las explicaciones de cada ronda para afinar tus reflejos bilingües.',
        },
        C: {
          badge: 'Rango C · Explorador Inicial',
          title: '¡Primer Paso Completado!',
          subtitle:
            'Cada partida fortalece tu memoria bilingüe. Inténtalo de nuevo y supera tu marca anterior.',
        },
      },
    },
    en: {
      pageTitle: 'Bolívar Bilingual Arena — Bilingual Agility',
      langSwitcherAria: 'Interface language',
      soundOnLabel: 'Sound',
      soundOffLabel: 'Muted',
      soundOnAria: 'Mute sound effects',
      soundOffAria: 'Enable sound effects',
      soundTitle: 'Mute or enable sound effects',
      heroBadge: 'Cognitive Training · English ↔ Spanish',
      heroTitle:
        'Master <span class="text-neon-cyan">Idioms</span> &amp; <span class="text-neon-violet">Academic Vocabulary</span>',
      heroDescription:
        'Test your mental agility across 12 high-speed rounds. Answer before the 15-second clock runs out, protect your streak, and climb to the top rank.',
      featureChipsAria: 'Challenge features',
      chipQuestions: 'Questions',
      chipPerRound: 'Per round',
      chipMultiplier: 'Multiplier',
      modeSelectorLabel: 'Choose your challenge direction',
      modeEnEsName: 'English to Spanish',
      modeEnEsDesc: 'Read the English expression and pick its accurate Spanish match.',
      modeEsEnName: 'Spanish to English',
      modeEsEnDesc: 'Read the Spanish concept and select the exact English term.',
      startBtn: 'Start Challenge',
      keyboardHint:
        'Shortcuts: keys <kbd>1</kbd>–<kbd>4</kbd> to answer · <kbd>Enter</kbd> to continue',
      gameScreenAria: 'Game arena',
      hudProgress: 'Progress',
      streakTitle: 'Current streak',
      hudStreak: 'Streak',
      scoreTitle: 'Accumulated score',
      hudScore: 'Score',
      timerTitle: 'Remaining time',
      hudTimer: 'Time',
      optionsGridAria: 'Answer options',
      directionEnEs: 'Translate to Spanish',
      directionEsEn: 'Translate to English',
      categoryIdiom: 'Idiom',
      categoryAcademic: 'Academic',
      feedbackCorrect: 'Correct!',
      feedbackCorrectStreak: (streak) => `Correct! Streak ×${streak}`,
      feedbackWrong: 'Incorrect answer',
      feedbackTimeout: "Time's up!",
      feedbackAnswerPrefix: 'Correct answer:',
      nextQuestion: 'Next Question',
      viewResults: 'View Results',
      finalScoreLabel: 'Total Score',
      finalAccuracyLabel: 'Accuracy',
      finalStreakLabel: 'Best Streak',
      breakdownIdioms: 'Idiomatic Expressions (Idioms)',
      breakdownAcademic: 'Academic Vocabulary',
      restartBtn: 'Play Again',
      changeModeBtn: 'Change Mode',
      ranks: {
        S: {
          badge: 'Rank S · Bilingual Legend',
          title: 'Exceptional Mastery!',
          subtitle:
            'Your accuracy and speed across idioms and academic vocabulary are at an outstanding level.',
        },
        A: {
          badge: 'Rank A · Academic Strategist',
          title: 'Great Arena Performance!',
          subtitle:
            'You command most expressions effortlessly. A couple more rounds and you will hit perfection.',
        },
        B: {
          badge: 'Rank B · Rising Challenger',
          title: 'Solid Progress!',
          subtitle:
            'You have a strong foundation; review each round explanation to sharpen your bilingual reflexes.',
        },
        C: {
          badge: 'Rank C · Early Explorer',
          title: 'First Step Complete!',
          subtitle:
            'Every round strengthens your bilingual recall. Try again and beat your previous score.',
        },
      },
    },
  });

  const SOUND_PRESETS = Object.freeze({
    correct: [
      { freq: 523.25, duration: 0.11, type: 'triangle', gain: 0.14, delay: 0 },
      { freq: 659.25, duration: 0.12, type: 'triangle', gain: 0.15, delay: 0.07 },
      { freq: 783.99, duration: 0.18, type: 'sine', gain: 0.16, delay: 0.14 },
    ],
    wrong: [
      { freq: 230, endFreq: 185, duration: 0.15, type: 'triangle', gain: 0.14, delay: 0 },
      { freq: 180, endFreq: 135, duration: 0.2, type: 'sawtooth', gain: 0.07, delay: 0.12 },
    ],
    timeout: [
      { freq: 587.33, duration: 0.1, type: 'square', gain: 0.06, delay: 0 },
      { freq: 440, duration: 0.1, type: 'square', gain: 0.06, delay: 0.12 },
      { freq: 293.66, endFreq: 220, duration: 0.22, type: 'triangle', gain: 0.12, delay: 0.24 },
    ],
    victory: [
      { freq: 523.25, duration: 0.13, type: 'triangle', gain: 0.14, delay: 0 },
      { freq: 659.25, duration: 0.13, type: 'triangle', gain: 0.15, delay: 0.1 },
      { freq: 783.99, duration: 0.14, type: 'triangle', gain: 0.16, delay: 0.2 },
      { freq: 1046.5, duration: 0.36, type: 'sine', gain: 0.18, delay: 0.3 },
    ],
    toggleOn: [
      { freq: 660, endFreq: 880, duration: 0.08, type: 'sine', gain: 0.1, delay: 0 },
    ],
  });

  const MODES = Object.freeze({
    EN_ES: {
      id: 'EN_ES',
      badge: 'EN → ES',
      directionKey: 'directionEnEs',
    },
    ES_EN: {
      id: 'ES_EN',
      badge: 'ES → EN',
      directionKey: 'directionEsEn',
    },
  });

  /**
   * Banco curado de 12 preguntas para High School:
   * 6 expresiones idiomáticas (Idiom) + 6 vocablos académicos avanzados (Academic).
   */
  const QUESTION_BANK = Object.freeze([
    {
      id: 'idiom-1',
      category: 'Idiom',
      en: 'Burn the midnight oil',
      es: 'Trabajar o estudiar hasta muy tarde en la noche',
      distractorsEs: [
        'Desperdiciar recursos por falta de planificación',
        'Abandonar un proyecto antes de terminarlo',
        'Tomar una decisión impulsiva bajo presión',
      ],
      distractorsEn: [
        'Spill the beans',
        'Throw in the towel',
        'Jump the gun',
      ],
      explanation:
        'Proviene de la época en que se usaban lámparas de aceite; hoy describe trasnochar estudiando o trabajando con intensidad.',
      explanationEn:
        'Originating from the era of oil lamps, it means staying up late studying or working intensely.',
    },
    {
      id: 'idiom-2',
      category: 'Idiom',
      en: 'Bite the bullet',
      es: 'Armarse de valor y afrontar algo difícil',
      distractorsEs: [
        'Evitar una conversación incómoda a toda costa',
        'Celebrar una victoria antes de tiempo',
        'Cambiar de opinión sin dar explicaciones',
      ],
      distractorsEn: [
        'Beat around the bush',
        'Miss the boat',
        'Call it a day',
      ],
      explanation:
        'Significa aceptar una situación inevitable o exigente con determinación, sin seguir postergándola.',
      explanationEn:
        'Means facing an unavoidable or demanding situation with courage instead of putting it off.',
    },
    {
      id: 'idiom-3',
      category: 'Idiom',
      en: 'Hit the nail on the head',
      es: 'Dar exactamente en el clavo',
      distractorsEs: [
        'Cometer un error evidente frente a todos',
        'Exagerar un problema más de lo necesario',
        'Perder el hilo principal de un argumento',
      ],
      distractorsEn: [
        'Bark up the wrong tree',
        'Blow something out of proportion',
        'Go off on a tangent',
      ],
      explanation:
        'Se usa cuando alguien identifica la causa exacta de un problema o expresa una idea con total precisión.',
      explanationEn:
        'Used when someone identifies the exact root of a problem or states an idea with total accuracy.',
    },
    {
      id: 'idiom-4',
      category: 'Idiom',
      en: 'Sit on the fence',
      es: 'Mantenerse indeciso sin tomar postura',
      distractorsEs: [
        'Defender una opinión polémica con firmeza',
        'Asumir toda la responsabilidad de un grupo',
        'Actuar con rapidez ante una emergencia',
      ],
      distractorsEn: [
        'Take a firm stand',
        'Steal the spotlight',
        'Break the ice',
      ],
      explanation:
        'Describe a quien evita elegir un bando o tomar una decisión en un debate o situación dividida.',
      explanationEn:
        'Describes someone who avoids choosing a side or making a decision in a debate or divided issue.',
    },
    {
      id: 'idiom-5',
      category: 'Idiom',
      en: 'Cut corners',
      es: 'Hacer algo a medias para ahorrar esfuerzo o dinero',
      distractorsEs: [
        'Revisar cada detalle con rigor científico',
        'Tomar la ruta más larga para aprender mejor',
        'Invertir más tiempo del planeado en un trabajo',
      ],
      distractorsEn: [
        'Go the extra mile',
        'Dot the i’s and cross the t’s',
        'Burn bridges',
      ],
      explanation:
        'Implica saltarse pasos importantes buscando rapidez o ahorro, sacrificando la calidad del resultado.',
      explanationEn:
        'Implies skipping important steps to save time or money, sacrificing the final quality of the work.',
    },
    {
      id: 'idiom-6',
      category: 'Idiom',
      en: 'A blessing in disguise',
      es: 'Algo que parece malo al inicio pero resulta positivo',
      distractorsEs: [
        'Una promesa atractiva que oculta un engaño',
        'Una oportunidad única que se pierde por descuido',
        'Un problema pequeño que empeora con el tiempo',
      ],
      distractorsEn: [
        'A wolf in sheep’s clothing',
        'The tip of the iceberg',
        'A storm in a teacup',
      ],
      explanation:
        'Expresa que un contratiempo aparente terminó trayendo un beneficio inesperado.',
      explanationEn:
        'Expresses that an apparent setback ended up bringing an unexpected positive outcome.',
    },
    {
      id: 'acad-1',
      category: 'Academic',
      en: 'Ubiquitous',
      es: 'Omnipresente (que está en todas partes)',
      distractorsEs: [
        'Exclusivo de un grupo muy reducido',
        'Carente de fundamento lógico o evidencia',
        'Inestable y difícil de predecir',
      ],
      distractorsEn: [
        'Scarce',
        'Obsolete',
        'Clandestine',
      ],
      explanation:
        'Adjetivo académico frecuente en ensayos sobre tecnología y sociedad para describir algo presente en todo lugar.',
      explanationEn:
        'An academic adjective common in essays on technology and society to describe something found everywhere.',
    },
    {
      id: 'acad-2',
      category: 'Academic',
      en: 'Mitigate',
      es: 'Mitigar o reducir la gravedad de algo',
      distractorsEs: [
        'Intensificar un conflicto deliberadamente',
        'Ignorar los efectos secundarios de un fenómeno',
        'Reemplazar una hipótesis por otra opuesta',
      ],
      distractorsEn: [
        'Exacerbate',
        'Fabricate',
        'Proliferate',
      ],
      explanation:
        'Significa hacer que algo dañino o severo sea menos intenso, como mitigar riesgos o impactos ambientales.',
      explanationEn:
        'Means making something harmful or severe less intense, such as mitigating risks or environmental impact.',
    },
    {
      id: 'acad-3',
      category: 'Academic',
      en: 'Ambiguous',
      es: 'Ambiguo (susceptible de varias interpretaciones)',
      distractorsEs: [
        'Redactado con absoluta claridad y precisión',
        'Respaldado por datos estadísticos sólidos',
        'Repetitivo y excesivamente extenso',
      ],
      distractorsEn: [
        'Explicit',
        'Irrefutable',
        'Concise',
      ],
      explanation:
        'Se aplica a enunciados, textos o resultados que no tienen un único sentido claro y generan duda.',
      explanationEn:
        'Applies to statements, texts, or findings that lack a single clear meaning and leave room for doubt.',
    },
    {
      id: 'acad-4',
      category: 'Academic',
      en: 'Pragmatic',
      es: 'Pragmático (enfocado en soluciones prácticas)',
      distractorsEs: [
        'Basado únicamente en ideales abstractos',
        'Renuente a aceptar cualquier cambio',
        'Impulsado por emociones pasajeras',
      ],
      distractorsEn: [
        'Idealistic',
        'Dogmatic',
        'Apathetic',
      ],
      explanation:
        'Describe un enfoque realista orientado a lo que funciona en la práctica más que a la teoría pura.',
      explanationEn:
        'Describes a realistic approach focused on what works in practice rather than pure theory.',
    },
    {
      id: 'acad-5',
      category: 'Academic',
      en: 'Ephemeral',
      es: 'Efímero (de duración muy breve)',
      distractorsEs: [
        'Permanente a lo largo de generaciones',
        'Complejo y difícil de descifrar',
        'Fundamental para la estructura de un argumento',
      ],
      distractorsEn: [
        'Perpetual',
        'Pivotal',
        'Convoluted',
      ],
      explanation:
        'Proviene del griego y alude a todo aquello que dura muy poco tiempo, como una tendencia pasajera.',
      explanationEn:
        'Derived from Greek, it refers to anything that lasts for a very brief time, like a passing trend.',
    },
    {
      id: 'acad-6',
      category: 'Academic',
      en: 'Corroborate',
      es: 'Corroborar o confirmar con evidencia',
      distractorsEs: [
        'Refutar una teoría mediante contraejemplos',
        'Omitir información relevante en un informe',
        'Especular sin contar con fuentes verificables',
      ],
      distractorsEn: [
        'Refute',
        'Distort',
        'Disregard',
      ],
      explanation:
        'Verbo clave en investigación y análisis crítico que significa respaldar un dato o afirmación con pruebas.',
      explanationEn:
        'A key verb in research and critical analysis meaning to confirm or support a claim with evidence.',
    },
  ]);

  /**
   * Estado central de la partida.
   */
  const state = {
    uiLang: 'es',
    activeScreen: 'start',
    selectedMode: 'EN_ES',
    deck: [],
    currentIndex: 0,
    score: 0,
    correctCount: 0,
    streak: 0,
    maxStreak: 0,
    categoryStats: {
      Idiom: 0,
      Academic: 0,
    },
    isLocked: false,
    timerId: null,
    deadlineMs: 0,
    remainingSec: CONFIG.QUESTION_SECONDS,
    activeQuestion: null,
    lastFeedback: null,
    soundEnabled: true,
  };

  /**
   * Referencias DOM cacheadas.
   */
  const dom = {
    screens: {
      start: document.getElementById('start-screen'),
      game: document.getElementById('game-screen'),
      result: document.getElementById('result-screen'),
    },
    headerModePill: document.getElementById('header-mode-pill'),
    headerModeText: document.getElementById('header-mode-text'),
    langSwitcher: document.getElementById('lang-switcher'),
    langButtons: Array.from(document.querySelectorAll('#lang-switcher .lang-btn')),
    soundToggleBtn: document.getElementById('sound-toggle-btn'),
    soundToggleLabel: document.getElementById('sound-toggle-label'),
    soundIconOn: document.querySelector('#sound-toggle-btn .icon-sound-on'),
    soundIconOff: document.querySelector('#sound-toggle-btn .icon-sound-off'),
    modeButtons: Array.from(document.querySelectorAll('.mode-card')),
    startBtn: document.getElementById('start-btn'),

    questionCounter: document.getElementById('question-counter'),
    quizProgressBar: document.getElementById('quiz-progress-bar'),
    streakPill: document.getElementById('streak-pill'),
    streakValue: document.getElementById('streak-value'),
    scoreValue: document.getElementById('score-value'),
    timerPill: document.getElementById('timer-pill'),
    timerValue: document.getElementById('timer-value'),
    timerBar: document.getElementById('timer-bar'),

    categoryBadge: document.getElementById('category-badge'),
    directionBadge: document.getElementById('direction-badge'),
    questionPrompt: document.getElementById('question-prompt'),
    optionsGrid: document.getElementById('options-grid'),

    feedbackPanel: document.getElementById('feedback-panel'),
    feedbackIcon: document.getElementById('feedback-icon'),
    feedbackStatus: document.getElementById('feedback-status'),
    feedbackPoints: document.getElementById('feedback-points'),
    feedbackAnswerLine: document.getElementById('feedback-answer-line'),
    feedbackExplanation: document.getElementById('feedback-explanation'),
    nextBtn: document.getElementById('next-btn'),
    nextBtnLabel: document.getElementById('next-btn-label'),

    resultRankBadge: document.getElementById('result-rank-badge'),
    resultTitle: document.getElementById('result-title'),
    resultSubtitle: document.getElementById('result-subtitle'),
    finalScore: document.getElementById('final-score'),
    finalAccuracy: document.getElementById('final-accuracy'),
    finalStreak: document.getElementById('final-streak'),
    idiomsScore: document.getElementById('idioms-score'),
    academicScore: document.getElementById('academic-score'),
    restartBtn: document.getElementById('restart-btn'),
    changeModeBtn: document.getElementById('change-mode-btn'),
  };

  /* -------------------------------------------------------------------------- */
  /* Motor de audio (Web Audio API)                                             */
  /* -------------------------------------------------------------------------- */

  const SoundEngine = (() => {
    let audioCtx = null;

    function ensureContext() {
      if (typeof window === 'undefined') return null;
      const AudioCtor = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtor) return null;

      if (!audioCtx) {
        audioCtx = new AudioCtor();
      }
      if (audioCtx.state === 'suspended') {
        audioCtx.resume().catch(() => {});
      }
      return audioCtx;
    }

    function scheduleTone(ctx, note) {
      const startTime = ctx.currentTime + (note.delay || 0);
      const duration = note.duration || 0.12;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = note.type || 'sine';
      osc.frequency.setValueAtTime(note.freq, startTime);
      if (note.endFreq) {
        osc.frequency.exponentialRampToValueAtTime(
          Math.max(20, note.endFreq),
          startTime + duration
        );
      }

      const peak = note.gain || 0.12;
      gain.gain.setValueAtTime(0.0001, startTime);
      gain.gain.linearRampToValueAtTime(peak, startTime + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(startTime);
      osc.stop(startTime + duration + 0.02);
    }

    return {
      unlock() {
        ensureContext();
      },
      play(effectName) {
        if (!state.soundEnabled) return;
        const notes = SOUND_PRESETS[effectName];
        if (!notes) return;

        const ctx = ensureContext();
        if (!ctx) return;
        notes.forEach((note) => scheduleTone(ctx, note));
      },
    };
  })();

  function loadStorageFlag(key, fallback) {
    try {
      const saved = window.localStorage.getItem(key);
      return saved === null ? fallback : saved;
    } catch {
      return fallback;
    }
  }

  function saveStorageValue(key, value) {
    try {
      window.localStorage.setItem(key, String(value));
    } catch {
      // Ignorar restricciones de almacenamiento en contextos privados
    }
  }

  function t() {
    return I18N[state.uiLang] || I18N.es;
  }

  function applyStaticTranslations() {
    const dict = t();
    document.documentElement.lang = state.uiLang;
    document.title = dict.pageTitle;
    dom.langSwitcher.setAttribute('aria-label', dict.langSwitcherAria);

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (typeof dict[key] === 'string') {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.dataset.i18nHtml;
      if (typeof dict[key] === 'string') {
        el.innerHTML = dict[key];
      }
    });

    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const key = el.dataset.i18nAria;
      if (typeof dict[key] === 'string') {
        el.setAttribute('aria-label', dict[key]);
      }
    });

    document.querySelectorAll('[data-i18n-title]').forEach((el) => {
      const key = el.dataset.i18nTitle;
      if (typeof dict[key] === 'string') {
        el.setAttribute('title', dict[key]);
      }
    });
  }

  function updateSoundButtonUI() {
    const dict = t();
    const enabled = state.soundEnabled;
    dom.soundToggleBtn.classList.toggle('is-muted', !enabled);
    dom.soundToggleBtn.setAttribute('aria-pressed', String(enabled));
    dom.soundToggleBtn.setAttribute('aria-label', enabled ? dict.soundOnAria : dict.soundOffAria);
    dom.soundToggleBtn.setAttribute('title', dict.soundTitle);
    dom.soundToggleLabel.textContent = enabled ? dict.soundOnLabel : dict.soundOffLabel;
    dom.soundIconOn.hidden = !enabled;
    dom.soundIconOff.hidden = enabled;
  }

  function toggleSound() {
    state.soundEnabled = !state.soundEnabled;
    saveStorageValue(CONFIG.SOUND_STORAGE_KEY, state.soundEnabled);
    updateSoundButtonUI();
    if (state.soundEnabled) {
      SoundEngine.play('toggleOn');
    }
  }

  function renderQuestionMeta() {
    if (!state.activeQuestion) return;
    const dict = t();
    const isAcademic = state.activeQuestion.item.category === 'Academic';
    dom.categoryBadge.textContent = isAcademic ? dict.categoryAcademic : dict.categoryIdiom;
    dom.categoryBadge.classList.toggle('is-academic', isAcademic);
    dom.directionBadge.textContent = dict[MODES[state.selectedMode].directionKey];
  }

  function setLanguage(lang, persist = true) {
    if (!I18N[lang]) return;
    state.uiLang = lang;
    if (persist) {
      saveStorageValue(CONFIG.LANG_STORAGE_KEY, lang);
    }

    dom.langButtons.forEach((btn) => {
      const isSelected = btn.dataset.lang === lang;
      btn.classList.toggle('is-selected', isSelected);
      btn.setAttribute('aria-pressed', String(isSelected));
    });

    applyStaticTranslations();
    updateSoundButtonUI();

    if (state.activeScreen === 'game' && state.activeQuestion) {
      renderQuestionMeta();
      if (state.lastFeedback) {
        renderFeedbackContent(state.lastFeedback);
      }
    } else if (state.activeScreen === 'result') {
      renderResultsContent();
    }
  }

  /* -------------------------------------------------------------------------- */
  /* Utilidades                                                                 */
  /* -------------------------------------------------------------------------- */

  function shuffleArray(items) {
    const copy = [...items];
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function showScreen(targetKey) {
    state.activeScreen = targetKey;
    Object.entries(dom.screens).forEach(([key, section]) => {
      const isTarget = key === targetKey;
      section.hidden = !isTarget;
      section.classList.toggle('is-active', isTarget);
    });

    const showModePill = targetKey === 'game';
    dom.headerModePill.hidden = !showModePill;
  }

  function buildRoundQuestion(item, modeId) {
    const isEnToEs = modeId === 'EN_ES';
    const prompt = isEnToEs ? item.en : item.es;
    const correctAnswer = isEnToEs ? item.es : item.en;
    const distractors = isEnToEs ? item.distractorsEs : item.distractorsEn;

    const options = shuffleArray([
      { text: correctAnswer, isCorrect: true },
      ...distractors.map((text) => ({ text, isCorrect: false })),
    ]);

    return {
      item,
      prompt,
      correctAnswer,
      options,
    };
  }

  /* -------------------------------------------------------------------------- */
  /* Temporizador de 15 segundos                                                */
  /* -------------------------------------------------------------------------- */

  function stopTimer() {
    if (state.timerId !== null) {
      clearInterval(state.timerId);
      state.timerId = null;
    }
  }

  function updateTimerUI(remainingMs) {
    const totalMs = CONFIG.QUESTION_SECONDS * 1000;
    const clampedMs = Math.max(0, remainingMs);
    const secondsCeil = Math.ceil(clampedMs / 1000);
    const pct = (clampedMs / totalMs) * 100;

    state.remainingSec = clampedMs / 1000;
    dom.timerValue.textContent = `${secondsCeil}s`;
    dom.timerBar.style.width = `${pct}%`;

    const isUrgent = secondsCeil > 0 && secondsCeil <= CONFIG.URGENT_THRESHOLD_SEC;
    dom.timerPill.classList.toggle('is-urgent', isUrgent);
    dom.timerBar.classList.toggle('is-urgent', isUrgent);
  }

  function startTimer() {
    stopTimer();
    const totalMs = CONFIG.QUESTION_SECONDS * 1000;
    state.deadlineMs = Date.now() + totalMs;
    updateTimerUI(totalMs);

    state.timerId = setInterval(() => {
      const remainingMs = state.deadlineMs - Date.now();
      if (remainingMs <= 0) {
        updateTimerUI(0);
        stopTimer();
        handleTimeout();
        return;
      }
      updateTimerUI(remainingMs);
    }, CONFIG.TIMER_TICK_MS);
  }

  /* -------------------------------------------------------------------------- */
  /* Flujo de partida                                                           */
  /* -------------------------------------------------------------------------- */

  function selectMode(modeId) {
    if (!MODES[modeId]) return;
    state.selectedMode = modeId;

    dom.modeButtons.forEach((btn) => {
      const isSelected = btn.dataset.mode === modeId;
      btn.classList.toggle('is-selected', isSelected);
      btn.setAttribute('aria-pressed', String(isSelected));
    });
  }

  function startGame() {
    stopTimer();
    SoundEngine.unlock();
    state.deck = shuffleArray(QUESTION_BANK).slice(0, CONFIG.TOTAL_QUESTIONS);
    state.currentIndex = 0;
    state.score = 0;
    state.correctCount = 0;
    state.streak = 0;
    state.maxStreak = 0;
    state.categoryStats = { Idiom: 0, Academic: 0 };
    state.isLocked = false;
    state.lastFeedback = null;

    dom.headerModeText.textContent = MODES[state.selectedMode].badge;
    updateHudStats();
    showScreen('game');
    renderCurrentQuestion();
  }

  function updateHudStats(popStreak = false) {
    dom.scoreValue.textContent = String(state.score);
    dom.streakValue.textContent = String(state.streak);

    if (popStreak) {
      dom.streakPill.classList.remove('streak-pop');
      // Forzar reflow para reiniciar animación de racha en aciertos seguidos
      void dom.streakPill.offsetWidth;
      dom.streakPill.classList.add('streak-pop');
    }
  }

  function renderCurrentQuestion() {
    const rawItem = state.deck[state.currentIndex];
    const round = buildRoundQuestion(rawItem, state.selectedMode);
    state.activeQuestion = round;
    state.isLocked = false;
    state.lastFeedback = null;

    const humanIndex = state.currentIndex + 1;
    dom.questionCounter.textContent = `${humanIndex} / ${CONFIG.TOTAL_QUESTIONS}`;
    dom.quizProgressBar.style.width = `${(humanIndex / CONFIG.TOTAL_QUESTIONS) * 100}%`;

    renderQuestionMeta();
    dom.questionPrompt.textContent = round.prompt;

    // Resetear feedback
    dom.feedbackPanel.hidden = true;
    dom.feedbackPanel.classList.remove('is-correct', 'is-wrong');

    // Renderizar 4 opciones limpias
    dom.optionsGrid.innerHTML = '';
    round.options.forEach((option, idx) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'option-btn';
      button.dataset.index = String(idx);

      const keyBadge = document.createElement('span');
      keyBadge.className = 'option-key';
      keyBadge.textContent = String(idx + 1);

      const textSpan = document.createElement('span');
      textSpan.className = 'option-text';
      textSpan.textContent = option.text;

      button.append(keyBadge, textSpan);
      button.addEventListener('click', () => handleOptionSelect(idx));
      dom.optionsGrid.appendChild(button);
    });

    startTimer();
  }

  function handleOptionSelect(selectedIndex) {
    if (state.isLocked || !state.activeQuestion) return;

    state.isLocked = true;
    stopTimer();

    const { options, correctAnswer, item } = state.activeQuestion;
    const chosen = options[selectedIndex];
    const isCorrect = Boolean(chosen && chosen.isCorrect);

    let earnedPoints = 0;
    if (isCorrect) {
      state.streak += 1;
      state.maxStreak = Math.max(state.maxStreak, state.streak);
      state.correctCount += 1;
      state.categoryStats[item.category] += 1;

      const speedBonus = Math.round(state.remainingSec * CONFIG.SPEED_MULTIPLIER);
      const streakBonus = (state.streak - 1) * CONFIG.STREAK_BONUS_STEP;
      earnedPoints = CONFIG.BASE_POINTS + speedBonus + streakBonus;
      state.score += earnedPoints;
      updateHudStats(true);
      SoundEngine.play('correct');
    } else {
      state.streak = 0;
      updateHudStats(false);
      SoundEngine.play('wrong');
    }

    paintOptionStates(selectedIndex);
    showFeedback({
      isCorrect,
      isTimeout: false,
      earnedPoints,
      correctAnswer,
      item,
    });
  }

  function handleTimeout() {
    if (state.isLocked || !state.activeQuestion) return;

    state.isLocked = true;
    state.streak = 0;
    updateHudStats(false);
    SoundEngine.play('timeout');

    const { correctAnswer, item } = state.activeQuestion;
    paintOptionStates(-1);
    showFeedback({
      isCorrect: false,
      isTimeout: true,
      earnedPoints: 0,
      correctAnswer,
      item,
    });
  }

  function paintOptionStates(selectedIndex) {
    const buttons = dom.optionsGrid.querySelectorAll('.option-btn');
    const { options } = state.activeQuestion;

    buttons.forEach((btn, idx) => {
      btn.disabled = true;
      const option = options[idx];
      if (option.isCorrect) {
        btn.classList.add('is-correct');
      } else if (idx === selectedIndex) {
        btn.classList.add('is-wrong');
      } else {
        btn.classList.add('is-dimmed');
      }
    });
  }

  function renderFeedbackContent(feedback) {
    const dict = t();
    const { isCorrect, isTimeout, earnedPoints, correctAnswer, item } = feedback;

    dom.feedbackPanel.classList.remove('is-correct', 'is-wrong');
    dom.feedbackPanel.classList.add(isCorrect ? 'is-correct' : 'is-wrong');

    if (isCorrect) {
      dom.feedbackIcon.textContent = '✓';
      dom.feedbackStatus.textContent =
        state.streak >= 3 ? dict.feedbackCorrectStreak(state.streak) : dict.feedbackCorrect;
      dom.feedbackPoints.textContent = `+${earnedPoints} pts`;
      dom.feedbackAnswerLine.innerHTML = '';
      dom.feedbackAnswerLine.hidden = true;
    } else {
      dom.feedbackIcon.textContent = isTimeout ? '⏱' : '✕';
      dom.feedbackStatus.textContent = isTimeout ? dict.feedbackTimeout : dict.feedbackWrong;
      dom.feedbackPoints.textContent = '+0 pts';
      dom.feedbackAnswerLine.hidden = false;
      dom.feedbackAnswerLine.textContent = `${dict.feedbackAnswerPrefix} ${correctAnswer}`;
    }

    dom.feedbackExplanation.textContent =
      state.uiLang === 'en' ? item.explanationEn : item.explanation;
    const isLast = state.currentIndex === CONFIG.TOTAL_QUESTIONS - 1;
    dom.nextBtnLabel.textContent = isLast ? dict.viewResults : dict.nextQuestion;
  }

  function showFeedback(feedback) {
    state.lastFeedback = feedback;
    renderFeedbackContent(feedback);
    dom.feedbackPanel.hidden = false;
  }

  function advanceQuestion() {
    if (!state.isLocked) return;

    if (state.currentIndex + 1 < CONFIG.TOTAL_QUESTIONS) {
      state.currentIndex += 1;
      renderCurrentQuestion();
    } else {
      renderResults();
    }
  }

  function getRankProfile(correctCount) {
    const ranks = t().ranks;
    if (correctCount >= 11) return ranks.S;
    if (correctCount >= 8) return ranks.A;
    if (correctCount >= 5) return ranks.B;
    return ranks.C;
  }

  function renderResultsContent() {
    const accuracyPct = Math.round((state.correctCount / CONFIG.TOTAL_QUESTIONS) * 100);
    const rank = getRankProfile(state.correctCount);

    dom.resultRankBadge.textContent = rank.badge;
    dom.resultTitle.textContent = rank.title;
    dom.resultSubtitle.textContent = rank.subtitle;
    dom.finalScore.textContent = String(state.score);
    dom.finalAccuracy.textContent = `${state.correctCount} / ${CONFIG.TOTAL_QUESTIONS} (${accuracyPct}%)`;
    dom.finalStreak.textContent = String(state.maxStreak);

    dom.idiomsScore.textContent = `${state.categoryStats.Idiom} / 6`;
    dom.academicScore.textContent = `${state.categoryStats.Academic} / 6`;
  }

  function renderResults() {
    stopTimer();
    renderResultsContent();
    showScreen('result');
    if (state.correctCount >= CONFIG.VICTORY_MIN_CORRECT) {
      SoundEngine.play('victory');
    }
  }

  function returnToStart() {
    stopTimer();
    showScreen('start');
  }

  /* -------------------------------------------------------------------------- */
  /* Eventos e inicialización                                                   */
  /* -------------------------------------------------------------------------- */

  function handleKeydown(event) {
    if (dom.screens.game.hidden) return;

    if (!state.isLocked && ['1', '2', '3', '4'].includes(event.key)) {
      const idx = Number(event.key) - 1;
      if (idx >= 0 && idx < 4) {
        event.preventDefault();
        handleOptionSelect(idx);
      }
      return;
    }

    if (state.isLocked && event.key === 'Enter') {
      event.preventDefault();
      advanceQuestion();
    }
  }

  function bindEvents() {
    state.soundEnabled = loadStorageFlag(CONFIG.SOUND_STORAGE_KEY, 'true') !== 'false';
    const savedLang = loadStorageFlag(CONFIG.LANG_STORAGE_KEY, 'es');
    setLanguage(I18N[savedLang] ? savedLang : 'es', false);

    dom.langButtons.forEach((btn) => {
      btn.addEventListener('click', () => setLanguage(btn.dataset.lang));
    });

    dom.modeButtons.forEach((btn) => {
      btn.addEventListener('click', () => selectMode(btn.dataset.mode));
    });

    dom.soundToggleBtn.addEventListener('click', toggleSound);
    dom.startBtn.addEventListener('click', startGame);
    dom.nextBtn.addEventListener('click', advanceQuestion);
    dom.restartBtn.addEventListener('click', startGame);
    dom.changeModeBtn.addEventListener('click', returnToStart);
    document.addEventListener('keydown', handleKeydown);
  }

  bindEvents();
})();
