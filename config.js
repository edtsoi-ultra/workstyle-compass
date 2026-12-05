/* ============================================================================
   WorkStyle Compass — Configuration & Measurement Parameters (config.js)
   ----------------------------------------------------------------------------
   Muse / Trainer instructions:
   1. Fill CLOUD_API_URL and CLOUD_API_KEY for multi-user cloud deployment.
      Leave blank for local offline browser testing.
   2. Adjust MEASUREMENT_CONFIG ONLY when intentionally revising the instrument.
      Whenever you change thresholds or questions, bump QUESTIONNAIRE_VERSION
      (e.g. "v3.0" -> "v3.1") so Diagnostics isolates old vs new cohorts.
   3. NEVER put any trainer password or secret service key in this file.
   ============================================================================ */
window.WSC_CONFIG = {
  // Cloud backend REST endpoint & public anon key (safe with strict RLS enabled)
  CLOUD_API_URL: "https://ivdagncyytxdtrhivvvx.supabase.co",      // e.g. "https://your-project-id.example.co"
  CLOUD_API_KEY: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Iml2ZGFnbmN5eXR4ZHRyaGl2dnZ4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY0Nzk1NTIsImV4cCI6MjExMjA1NTU1Mn0.TUlZ9MaEkFyns7KSsrwEU2JriIsGRh5BFYW4kJ1qtrU",      // Public anon key only (NEVER service_role key)

  // Questionnaire release version tag (bump whenever items or scoring rules change)
  QUESTIONNAIRE_VERSION: "v3.0",

  // Default fallback batch if no cloud batches exist yet
  DEFAULT_BATCH_CODE: "DEMO-2026",
  DEFAULT_BATCH_TITLE: "開放練習場次 (DEMO-2026)",

  // Locked Circumplex Measurement Parameters (do not auto-tune on small samples)
  MEASUREMENT_CONFIG: {
    // Stage 1 -> Stage 2 Targeted Adaptive Rescue triggers
    SD_THRESHOLD_DEFAULT: 1.20,      // Within-octant SD threshold for non-D scales
    SD_THRESHOLD_D: 1.05,            // Higher sensitivity on D scale per circumplex research
    MAX_RESCUE_OCTANTS: 3,           // Max inconsistent octants rescued (2 extra Likert items each -> max 6)

    // Stage 2 Targeted Continuum Slider triggers
    TIE_Z_DIFF_THRESHOLD: 0.25,      // Top-2 octant Z-score gap triggering tie-breaker slider
    TIGHT_BORDER_TRIGGER_DEG: 5.0,   // Degrees from a 30° region border triggering adjacent slider
    NEAR_CENTER_TRIGGER_RADIUS: 0.30,// Normalized radius below which opposite-axis sliders trigger
    MAX_CONTINUUM_SLIDERS: 3,        // Maximum continuum sliders presented in Stage 2
    CONTINUUM_NUDGE_WEIGHT: 0.25,    // Mean adjustment per slider step (-2..+2)

    // Dot placement & inclination geometry
    RADIUS_NORM_DIVISOR: 4.2,        // Scales 8-vector magnitude into [0.08, 0.95]
    INCLINATION_SLIGHT_MAX: 0.34,    // <= 0.34 = Slight (near centre)
    INCLINATION_STRONG_MIN: 0.66,    // >= 0.66 = Strong (near edge)
    BORDERLINE_NOTICE_DEG: 6.0,      // Show "Borderline" notice on report when within 6° of border

    // 8-Priority Map Shading thresholds
    EXTRA_PRIORITY_MIN_Z: 0.55,      // Minimum within-person Z-score for striped extra priority
    EXTRA_PRIORITY_MIN_MEAN: 3.65,   // Minimum raw octant mean (1-5) for striped extra priority
    MAX_EXTRA_PRIORITIES: 2,         // Max striped extra priorities (3 core + up to 2 extra = max 5)

    // Facilitator Diagnostics sample-size guardrails (read-only)
    DIAGNOSTICS_UNLOCK_N: 15,        // Unlock directional alpha & correlation checks
    DIAGNOSTICS_FULL_N: 30           // Recommended minimum n before considering a v3.1 revision
  }
};
