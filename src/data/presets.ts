import { Preset, RenderState, PresetCategory } from '../types';
import { getDefaultKVLayout } from '../utils/kvLayoutTemplates';
import { DEFAULT_AUDIO_CONFIG } from '../utils/audioAnalyzer';
import { DEFAULT_DYNAMIC_THICKNESS_CONFIG } from '../utils/wave';
export type { PresetCategory };

// The logo shown on first load (before any preset is picked) — same asset as src/assets/default-
// assets.svg, embedded here as both raw XML (for aspect-ratio-correct SDF rasterization) and a data
// URL (for the <img> the SDF generator rasterizes from), matching exactly what a user's own SVG
// upload produces via TextPanel's handleSvgMaskUpload. maskScale stays at the neutral default (1)
// for the same reason a fresh upload does — see that function's doc comment.
const DEFAULT_LOGO_SVG_XML = `<svg width="2835" height="1553" viewBox="0 0 2835 1553" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M1025 1359.85C859.017 1293.95 742.44 1146.99 693.88 990.29C690.327 974.202 679.668 940.016 676.622 924.547C674.592 910.624 668.67 872.107 666.47 857.72C656.149 753.768 663.086 646.413 693.711 545.555C742.271 388.854 858.679 241.743 1024.83 176C969.334 205.082 919.928 243.6 878.475 287.841C597.607 580.051 641.429 1156.12 1024.83 1360L1025 1359.85Z" fill="#077BF5"/>
<path d="M870 1535.8C611.652 1450.31 430.203 1259.66 354.621 1056.38C349.091 1035.51 332.499 991.155 327.759 971.087C324.599 953.026 315.382 903.057 311.958 884.394C295.894 749.537 306.691 610.266 354.358 479.423C429.94 276.135 611.125 85.2887 869.737 -1.08245e-08C783.357 37.7277 706.459 87.6969 641.938 145.091C204.774 524.174 272.982 1271.5 869.737 1536L870 1535.8Z" fill="#077BF5"/>
<path d="M1029 1190C792.908 1079.05 744.148 741.727 853.732 519.831C893.276 444.889 953.263 379.25 1029 346C958.96 387.864 905.006 454.192 870.321 528.445C775.817 748.618 815.026 1059.24 1029 1190Z" fill="#077BF5"/>
<path d="M1814.53 161.366C1982.18 232.104 2098.31 385.848 2145.14 548.591C2148.5 565.276 2158.78 600.782 2161.63 616.82C2163.47 631.242 2168.87 671.15 2170.87 686.055C2179.69 793.669 2170.92 904.528 2138.17 1008.3C2086.3 1169.51 1965.62 1319.73 1795.68 1385.06C1852.56 1355.88 1903.39 1316.84 1946.24 1271.77C2236.41 974.158 2201.12 378.009 1814.7 161.209L1814.53 161.366Z" fill="#077BF5"/>
<path d="M2096.9 103.531C2316.43 180.772 2468.5 348.65 2529.83 526.353C2534.22 544.573 2547.69 583.342 2551.42 600.855C2553.83 616.603 2560.9 660.18 2563.52 676.455C2575.07 793.962 2563.58 915.013 2520.7 1028.32C2452.78 1204.35 2294.75 1368.38 2072.23 1439.72C2146.7 1407.85 2213.27 1365.23 2269.37 1316.01C2649.34 991.044 2603.13 340.09 2097.13 103.359L2096.9 103.531Z" fill="#077BF5"/>
<path d="M1807 341C2047.18 455.498 2096.78 803.613 1985.3 1032.61C1945.07 1109.95 1884.05 1177.69 1807 1212C1878.25 1168.8 1933.14 1100.35 1968.43 1023.72C2064.57 796.502 2024.68 475.944 1807 341Z" fill="#077BF5"/>
<path d="M458 1515C228.997 1425.63 76.3749 1216.19 25.8698 999.479C-23.8051 780.636 -5.12504 542.617 109.722 342.324C186.518 211.595 306.761 96.0322 458 38C318.523 111.198 211.701 227.388 142.931 357.49C75.4063 488.094 47.1788 632.736 47.7323 776.5C42.6126 1063.15 175.171 1366.22 458 1515Z" fill="#077BF5"/>
<path d="M2306 1.26362e-05C2570.5 93.9655 2746.79 314.185 2805.12 542.048C2862.5 772.151 2840.92 1022.42 2708.27 1233.02C2619.57 1370.47 2480.68 1491.98 2306 1553C2467.1 1476.04 2590.48 1353.87 2669.91 1217.07C2747.9 1079.75 2780.51 927.662 2779.87 776.5C2785.78 475.099 2632.67 156.433 2306 1.26362e-05Z" fill="#077BF5"/>
</svg>
`;
const DEFAULT_LOGO_SVG_DATA_URL =
  'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjgzNSIgaGVpZ2h0PSIxNTUzIiB2aWV3Qm94PSIwIDAgMjgzNSAxNTUzIiBmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgo8cGF0aCBkPSJNMTAyNSAxMzU5Ljg1Qzg1OS4wMTcgMTI5My45NSA3NDIuNDQgMTE0Ni45OSA2OTMuODggOTkwLjI5QzY5MC4zMjcgOTc0LjIwMiA2NzkuNjY4IDk0MC4wMTYgNjc2LjYyMiA5MjQuNTQ3QzY3NC41OTIgOTEwLjYyNCA2NjguNjcgODcyLjEwNyA2NjYuNDcgODU3LjcyQzY1Ni4xNDkgNzUzLjc2OCA2NjMuMDg2IDY0Ni40MTMgNjkzLjcxMSA1NDUuNTU1Qzc0Mi4yNzEgMzg4Ljg1NCA4NTguNjc5IDI0MS43NDMgMTAyNC44MyAxNzZDOTY5LjMzNCAyMDUuMDgyIDkxOS45MjggMjQzLjYgODc4LjQ3NSAyODcuODQxQzU5Ny42MDcgNTgwLjA1MSA2NDEuNDI5IDExNTYuMTIgMTAyNC44MyAxMzYwTDEwMjUgMTM1OS44NVoiIGZpbGw9IiMwNzdCRjUiLz4KPHBhdGggZD0iTTg3MCAxNTM1LjhDNjExLjY1MiAxNDUwLjMxIDQzMC4yMDMgMTI1OS42NiAzNTQuNjIxIDEwNTYuMzhDMzQ5LjA5MSAxMDM1LjUxIDMzMi40OTkgOTkxLjE1NSAzMjcuNzU5IDk3MS4wODdDMzI0LjU5OSA5NTMuMDI2IDMxNS4zODIgOTAzLjA1NyAzMTEuOTU4IDg4NC4zOTRDMjk1Ljg5NCA3NDkuNTM3IDMwNi42OTEgNjEwLjI2NiAzNTQuMzU4IDQ3OS40MjNDNDI5Ljk0IDI3Ni4xMzUgNjExLjEyNSA4NS4yODg3IDg2OS43MzcgLTEuMDgyNDVlLTA4Qzc4My4zNTcgMzcuNzI3NyA3MDYuNDU5IDg3LjY5NjkgNjQxLjkzOCAxNDUuMDkxQzIwNC43NzQgNTI0LjE3NCAyNzIuOTgyIDEyNzEuNSA4NjkuNzM3IDE1MzZMODcwIDE1MzUuOFoiIGZpbGw9IiMwNzdCRjUiLz4KPHBhdGggZD0iTTEwMjkgMTE5MEM3OTIuOTA4IDEwNzkuMDUgNzQ0LjE0OCA3NDEuNzI3IDg1My43MzIgNTE5LjgzMUM4OTMuMjc2IDQ0NC44ODkgOTUzLjI2MyAzNzkuMjUgMTAyOSAzNDZDOTU4Ljk2IDM4Ny44NjQgOTA1LjAwNiA0NTQuMTkyIDg3MC4zMjEgNTI4LjQ0NUM3NzUuODE3IDc0OC42MTggODE1LjAyNiAxMDU5LjI0IDEwMjkgMTE5MFoiIGZpbGw9IiMwNzdCRjUiLz4KPHBhdGggZD0iTTE4MTQuNTMgMTYxLjM2NkMxOTgyLjE4IDIzMi4xMDQgMjA5OC4zMSAzODUuODQ4IDIxNDUuMTQgNTQ4LjU5MUMyMTQ4LjUgNTY1LjI3NiAyMTU4Ljc4IDYwMC43ODIgMjE2MS42MyA2MTYuODJDMjE2My40NyA2MzEuMjQyIDIxNjguODcgNjcxLjE1IDIxNzAuODcgNjg2LjA1NUMyMTc5LjY5IDc5My42NjkgMjE3MC45MiA5MDQuNTI4IDIxMzguMTcgMTAwOC4zQzIwODYuMyAxMTY5LjUxIDE5NjUuNjIgMTMxOS43MyAxNzk1LjY4IDEzODUuMDZDMTg1Mi41NiAxMzU1Ljg4IDE5MDMuMzkgMTMxNi44NCAxOTQ2LjI0IDEyNzEuNzdDMjIzNi40MSA5NzQuMTU4IDIyMDEuMTIgMzc4LjAwOSAxODE0LjcgMTYxLjIwOUwxODE0LjUzIDE2MS4zNjZaIiBmaWxsPSIjMDc3QkY1Ii8+CjxwYXRoIGQ9Ik0yMDk2LjkgMTAzLjUzMUMyMzE2LjQzIDE4MC43NzIgMjQ2OC41IDM0OC42NSAyNTI5LjgzIDUyNi4zNTNDMjUzNC4yMiA1NDQuNTczIDI1NDcuNjkgNTgzLjM0MiAyNTUxLjQyIDYwMC44NTVDMjU1My44MyA2MTYuNjAzIDI1NjAuOSA2NjAuMTggMjU2My41MiA2NzYuNDU1QzI1NzUuMDcgNzkzLjk2MiAyNTYzLjU4IDkxNS4wMTMgMjUyMC43IDEwMjguMzJDMjQ1Mi43OCAxMjA0LjM1IDIyOTQuNzUgMTM2OC4zOCAyMDcyLjIzIDE0MzkuNzJDMjE0Ni43IDE0MDcuODUgMjIxMy4yNyAxMzY1LjIzIDIyNjkuMzcgMTMxNi4wMUMyNjQ5LjM0IDk5MS4wNDQgMjYwMy4xMyAzNDAuMDkgMjA5Ny4xMyAxMDMuMzU5TDIwOTYuOSAxMDMuNTMxWiIgZmlsbD0iIzA3N0JGNSIvPgo8cGF0aCBkPSJNMTgwNyAzNDFDMjA0Ny4xOCA0NTUuNDk4IDIwOTYuNzggODAzLjYxMyAxOTg1LjMgMTAzMi42MUMxOTQ1LjA3IDExMDkuOTUgMTg4NC4wNSAxMTc3LjY5IDE4MDcgMTIxMkMxODc4LjI1IDExNjguOCAxOTMzLjE0IDExMDAuMzUgMTk2OC40MyAxMDIzLjcyQzIwNjQuNTcgNzk2LjUwMiAyMDI0LjY4IDQ3NS45NDQgMTgwNyAzNDFaIiBmaWxsPSIjMDc3QkY1Ii8+CjxwYXRoIGQ9Ik00NTggMTUxNUMyMjguOTk3IDE0MjUuNjMgNzYuMzc0OSAxMjE2LjE5IDI1Ljg2OTggOTk5LjQ3OUMtMjMuODA1MSA3ODAuNjM2IC01LjEyNTA0IDU0Mi42MTcgMTA5LjcyMiAzNDIuMzI0QzE4Ni41MTggMjExLjU5NSAzMDYuNzYxIDk2LjAzMjIgNDU4IDM4QzMxOC41MjMgMTExLjE5OCAyMTEuNzAxIDIyNy4zODggMTQyLjkzMSAzNTcuNDlDNzUuNDA2MyA0ODguMDk0IDQ3LjE3ODggNjMyLjczNiA0Ny43MzIzIDc3Ni41QzQyLjYxMjYgMTA2My4xNSAxNzUuMTcxIDEzNjYuMjIgNDU4IDE1MTVaIiBmaWxsPSIjMDc3QkY1Ii8+CjxwYXRoIGQ9Ik0yMzA2IDEuMjYzNjJlLTA1QzI1NzAuNSA5My45NjU1IDI3NDYuNzkgMzE0LjE4NSAyODA1LjEyIDU0Mi4wNDhDMjg2Mi41IDc3Mi4xNTEgMjg0MC45MiAxMDIyLjQyIDI3MDguMjcgMTIzMy4wMkMyNjE5LjU3IDEzNzAuNDcgMjQ4MC42OCAxNDkxLjk4IDIzMDYgMTU1M0MyNDY3LjEgMTQ3Ni4wNCAyNTkwLjQ4IDEzNTMuODcgMjY2OS45MSAxMjE3LjA3QzI3NDcuOSAxMDc5Ljc1IDI3ODAuNTEgOTI3LjY2MiAyNzc5Ljg3IDc3Ni41QzI3ODUuNzggNDc1LjA5OSAyNjMyLjY3IDE1Ni40MzMgMjMwNiAxLjI2MzYyZS0wNVoiIGZpbGw9IiMwNzdCRjUiLz4KPC9zdmc+Cg==';

export const BASE_DEFAULT_STATE: RenderState = {
  previewQuality: 'auto',
  font: {
    text: '',
    fontFamily: 'Space Grotesk',
    fontSize: 140,
    fontWeight: 700,
    letterSpacing: 4,
    lineHeight: 0.95,
    textAlign: 'center',
    invertText: false,
    maskMode: 'svg_mask',
    maskSvgXml: DEFAULT_LOGO_SVG_XML,
    maskSvgDataUrl: DEFAULT_LOGO_SVG_DATA_URL,
    maskSvgName: 'default-assets.svg',
    maskScaleX: 1,
    maskScaleY: 1,
    maskScale: 1
  },
  grid: {
    gridType: 'square',
    density: 10,
    minRadius: 1,
    maxRadius: 5.5,
    dotShape: 'wave_ripple',
    sdfThreshold: 0.5,
    sdfSoftness: 0.8,
    hideBackgroundDots: true,
    asciiCharset: '0 1 + - * / . :',
    asciiFontSize: 14,
    asciiVariableSize: true,
    asciiDistribution: 'grid'
  },
  wave: {
    mode: 'stable',
    pattern: 'circular',
    waveType: 'pulse',
    waveSpeed: 0.8,
    waveFrequency: 1.2,
    waveAmplitude: 0.85,
    waveSoftness: 0.35,
    frequencyThickness: 1.0,
    radialThickness: 0.0,
    emphasizeWavefront: false,
    wavefrontEmphasis: 0.7,
    wavefrontArcLength: 1.0,
    wavefrontCurveWidth: 1.2,
    wavefrontStyle: 'concentric_arcs',
    wavefrontMatchDotStyle: false,
    wavefrontMaxTextDist: 0,
    originX: 0.5,
    originY: 0.5,
    secondaryOriginX: 0.3,
    secondaryOriginY: 0.7,
    followMouse: false,
    linearAngle: 45,
    vectorDistortion: 0.8,
    blendBack: 0.8,
    frequencyVariation: 0.0,
    amplitudeVariation: 0.0,
    sizeRandomness: 0.0,
    randomSeed: 42,
    soundReactivity: 0.0,
    soundSensitivity: 1.2,
    soundReactionBand: 'all',
    dynamicThickness: { ...DEFAULT_DYNAMIC_THICKNESS_CONFIG }
  },
  style: {
    theme: 'dark_radar',
    dotColor: '#00f0ff',
    bgColor: '#0a0d14',
    accentColor: '#38bdf8',
    enableColorGradient: true,
    gradientColor: '#82c5f8',
    vignette: true,
    uniformColorBrightness: false,
    showRadarGrid: false,
    radarGridOpacity: 0.25,
    showEmitterHandle: false,
    visualStyle: 'dot_matrix',
    extrusionDepth: 16,
    extrusionAngle: 120,
    extrusionLightIntensity: 0.7,
    constellationMaxDistance: 50,
    constellationShowLabels: true,
    showConnections: false,
    vortexTwist: 1.2,
    pixelArtScale: 16,
    editorialHeadlineOffsetX: 0,
    editorialHeadlineOffsetY: 0,
    editorialHeadlineScale: 1.0,
    editorialHeadlineColor: '#ffffff',
    editorialHeadlineOpacity: 1.0,
    editorialLayerOrder: 'behind_wave'
  },
  compositionMode: 'full_molecule',
  activeVisualStyle: 'dot_matrix',
  // Text Layer A (generative Effect Text) is visible by default, matching every existing preset's
  // current appearance. Text Layer B (independent Original Text / KV Layout) is disabled by default
  // so it has zero effect until a user explicitly enables it from the Text Layout controls.
  showEffectText: true,
  kvLayout: { ...getDefaultKVLayout('without_ui', 'clean_focus'), enabled: false },
  isPlaying: true,
  time: 0,
  // Audio Reactivity is OFF by default for every existing preset (item 1/10) — enabling it is an
  // explicit user action from the Audio Reactivity panel.
  audio: { ...DEFAULT_AUDIO_CONFIG },
  audioActive: false
};

// Redesign — the original Kinetic preset set, temporarily hidden from every PresetStrip view (see
// `hidden` below) in favor of a newer curated 13-preset set per explicit instruction. Left completely
// intact — code, data, ids — so nothing here needs to change if these are ever brought back.
const LEGACY_KINETIC_PRESETS: Preset[] = [
  // 01 — GLOBAL PULSE
  {
    id: 'global_pulse',
    name: '01. Global Pulse',
    category: 'News',
    description: 'Radial dot grid in a deep thermal palette — a heavy pulsing wavefront ripples outward through the letterforms with multi-color nodes.',
    formulaDescription: 'Radial dot field; a thick inward-biased pulse wave propagates from center, dots form the text and shift through a multi-color palette as the wave passes.',
    compositionMode: 'full_molecule',
    defaultVisualStyle: 'dot_matrix',
    tags: ['Globe', 'Concentric', 'Full Molecule', 'Circular Nodes', 'Pulse'],
    // Redesign V1-B — one of the pitch deck's curated presets (spec section 6.2, row 1).
    pinned: true,
    quickControls: ['font.text', 'style.theme', 'grid.density', 'wave.waveSpeed', 'wave.waveAmplitude', 'grid.maxRadius'],
    // Hard-set from the test team's own live-tuned state (exported via the HISTORY tab's "Copy
    // Current Settings" button) — radial grid, heavier wavefront, thermal palette with multi-color.
    config: {
      compositionMode: 'full_molecule',
      activeVisualStyle: 'dot_matrix',
      font: {
        text: 'NEVO',
        fontFamily: 'Space Grotesk',
        fontSize: 140,
        fontWeight: 700,
        letterSpacing: 4,
        lineHeight: 0.95,
        textAlign: 'center',
        invertText: false,
        maskMode: 'text',
        maskScale: 2,
        maskScaleX: 2,
        maskScaleY: 2
      },
      grid: {
        gridType: 'radial',
        density: 11,
        minRadius: 2.3,
        maxRadius: 9.2,
        dotShape: 'circle',
        sdfThreshold: 0.52,
        sdfSoftness: 0.8,
        hideBackgroundDots: true
      },
      wave: {
        mode: 'stable',
        pattern: 'circular',
        waveType: 'pulse',
        waveSpeed: 0.9,
        waveFrequency: 0.7,
        waveAmplitude: 0.85,
        waveSoftness: 0.7,
        frequencyThickness: 2.05,
        radialThickness: -0.65,
        emphasizeWavefront: false,
        originX: 0.5,
        originY: 0.5,
        vectorDistortion: 0.8,
        blendBack: 0.8,
        frequencyVariation: 0.0,
        amplitudeVariation: 0.0,
        sizeRandomness: 0.0,
        randomSeed: 101,
        soundReactivity: 0.0
      },
      style: {
        theme: 'thermal',
        visualStyle: 'dot_matrix',
        dotColor: '#e013fb',
        bgColor: '#180029',
        accentColor: '#f43f5e',
        enableColorGradient: true,
        gradientColor: '#818cf8',
        vignette: true,
        uniformColorBrightness: true,
        showRadarGrid: false,
        radarGridOpacity: 0.18,
        showEmitterHandle: false,
        enableMultiColor: true,
        multiColorPalette: ['#10b981', '#ef4444', '#06b6d4', '#f59e0b', '#8b5cf6'],
        multiColorDistribution: 'gradient_based'
      }
    }
  },

  // 02 — BREAKING SIGNAL
  // Redesigned: modular vertical strip field (fragmented transmission / scanning motion) layered
  // over crisp editorial typography, instead of the previous particle-burst molecule look.
  {
    id: 'breaking_signal',
    name: '02. Breaking Signal',
    category: 'News',
    description: 'Typography radial ripple — editorial paragraph text broken into colored character blocks, rippling outward from the center in concentric waves.',
    formulaDescription: 'Paragraph text word-wrapped into fixed-width character cells, each colored from the palette and displaced by the same circular/pulse ripple engine used across the app.',
    compositionMode: 'typography_ripple',
    defaultVisualStyle: 'modular_pixel',
    tags: ['Ripple', 'Typography', 'Editorial', 'Broadcast'],
    config: {
      compositionMode: 'typography_ripple',
      activeVisualStyle: 'modular_pixel',
      showEffectText: false,
      font: {
        text: 'BREAKING\nSIGNAL',
        fontFamily: 'Anton',
        fontSize: 160,
        fontWeight: 400,
        letterSpacing: 3,
        lineHeight: 0.9,
        textAlign: 'center',
        invertText: false
      },
      grid: {
        gridType: 'square',
        density: 10,
        minRadius: 1.5,
        maxRadius: 7.0,
        dotShape: 'circle',
        sdfThreshold: 0.5,
        sdfSoftness: 0.75,
        hideBackgroundDots: false,
        typographyRipple: {
          text:
            'SIGNAL LOST IN THE BROADCAST SEQUENCE OF THIS DISRUPTED TRANSMISSION. THE NETWORK REROUTES EVERY FREQUENCY THROUGH LAYERS OF INTERFERENCE AS EDITORIAL DESKS RACE TO CONFIRM THE SOURCE.\n\nAcross every channel, fragmented signals rebuild themselves into a single verified broadcast, carrying the story forward before the next disruption arrives.',
          fontFamily: 'Times New Roman',
          fontSize: 29,
          textColor: '#FFFFFF',
          blockWidth: 16,
          blockHeight: 32,
          lineHeight: 42,
          marginX: 90,
          paragraphGap: 55,
          verticalPulseStrength: 18,
          blockScaleAmount: 0.08
        }
      },
      wave: {
        mode: 'flow',
        pattern: 'circular',
        waveType: 'pulse',
        waveSpeed: 0.5,
        waveFrequency: 0.8,
        waveAmplitude: 1.0,
        waveSoftness: 0.35,
        frequencyThickness: 1.4,
        vectorDistortion: 1.1,
        blendBack: 0.0,
        originX: 0.5,
        originY: 0.5,
        frequencyVariation: 0.0,
        amplitudeVariation: 0.0,
        sizeRandomness: 0.0,
        randomSeed: 202,
        soundReactivity: 0.0
      },
      style: {
        theme: 'swiss_editorial',
        visualStyle: 'modular_pixel',
        dotColor: '#c9e21b',
        bgColor: '#f7f6f2',
        accentColor: '#1c1c1e',
        enableColorGradient: false,
        gradientColor: '#fb7185',
        vignette: false,
        uniformColorBrightness: true,
        showRadarGrid: false,
        radarGridOpacity: 0.2,
        showEmitterHandle: false,
        enableMultiColor: true,
        multiColorPalette: ['#c7aa20', '#9ba8c2', '#ea148c', '#f3a000', '#b4ed00', '#0d78de', '#ef3f32', '#252a29', '#a49b56'],
        multiColorDistribution: 'palette_list'
      }
    }
  },

  // 03 — ENCODED REALITY
  {
    id: 'encoded_reality',
    name: '03. Encoded Reality',
    category: 'Technology',
    description: 'Structured digital matrix grid where cryptographic binary characters are modulated by passing waves.',
    formulaDescription: 'Dense algorithmic grid of ASCII characters & binary digits ("0 1 + - * / . :") deformed by spatial wave interference vectors.',
    compositionMode: 'full_molecule',
    defaultVisualStyle: 'ascii_flow',
    tags: ['ASCII Molecule', 'Binary', 'Encryption', 'Tech Matrix'],
    // Redesign V1-B — one of the pitch deck's curated presets (spec section 6.2, row 2).
    pinned: true,
    quickControls: ['font.text', 'style.theme', 'grid.density', 'wave.waveSpeed', 'wave.waveFrequency'],
    // Hard-set from the user's own live-tuned state (exported via the HISTORY tab's "Copy Current
    // Settings" button) — a denser, finer ASCII flow with a circular in-phase ripple.
    config: {
      compositionMode: 'full_molecule',
      activeVisualStyle: 'ascii_flow',
      font: {
        text: 'DIGITAL\nWORLD',
        fontFamily: 'JetBrains Mono',
        fontSize: 135,
        fontWeight: 800,
        letterSpacing: 4,
        lineHeight: 0.95,
        textAlign: 'center',
        invertText: false,
        maskMode: 'text'
      },
      grid: {
        gridType: 'square',
        density: 16,
        minRadius: 3,
        maxRadius: 10,
        dotShape: 'ascii',
        sdfThreshold: 0.48,
        sdfSoftness: 0.8,
        hideBackgroundDots: false,
        asciiCharset: '0 1 2 3 4 5 6 7 8 9 + - * / . : % $',
        asciiFontSize: 11,
        asciiVariableSize: true,
        asciiDistribution: 'flow'
      },
      wave: {
        mode: 'flow',
        pattern: 'circular',
        waveType: 'sine',
        waveSpeed: 0.85,
        waveFrequency: 1.3,
        waveAmplitude: 0.95,
        waveSoftness: 0.4,
        vectorDistortion: 1.4,
        blendBack: 0.78,
        originX: 0.35,
        originY: 0.45,
        secondaryOriginX: 0.68,
        secondaryOriginY: 0.55,
        linearAngle: 45,
        frequencyVariation: 0.4,
        amplitudeVariation: 0.5,
        sizeRandomness: 0.45,
        randomSeed: 303
      },
      style: {
        theme: 'neon_scientific',
        visualStyle: 'ascii_flow',
        dotColor: '#22c55e',
        bgColor: '#021207',
        accentColor: '#4ade80',
        enableColorGradient: true,
        gradientColor: '#06b6d4',
        vignette: true,
        uniformColorBrightness: false,
        showRadarGrid: true,
        radarGridOpacity: 0.2,
        showEmitterHandle: false
      }
    }
  },

  // 04 — MARKET FLUCTUATION (Technology — merged with the former Finance category, see
  // PresetGallery.tsx's category tabs / PresetCategory in types.ts)
  {
    id: 'market_fluctuation',
    name: '04. Market Fluctuation',
    category: 'Technology',
    description: 'Market data reimagined as a scrolling ASCII ticker field — green and blue characters modulated by a concentric ripple.',
    formulaDescription: 'Dense ASCII character grid (ticker/market symbols) colored green-to-blue, deformed by the same concentric circular wave every preset uses.',
    compositionMode: 'full_molecule',
    defaultVisualStyle: 'binary_typography',
    tags: ['Technology', 'Finance', 'ASCII Molecule', 'Market Data'],
    config: {
      compositionMode: 'full_molecule',
      activeVisualStyle: 'binary_typography',
      font: {
        text: 'MARKET IN\nMOTION',
        fontFamily: 'Syne',
        fontSize: 120,
        fontWeight: 800,
        letterSpacing: 4,
        lineHeight: 0.95,
        textAlign: 'center',
        invertText: false
      },
      grid: {
        gridType: 'square',
        density: 11,
        minRadius: 1.4,
        maxRadius: 6.8,
        dotShape: 'ascii',
        sdfThreshold: 0.49,
        sdfSoftness: 0.75,
        hideBackgroundDots: false,
        asciiCharset: '0 1 $ % + - . : # @',
        asciiFontSize: 14,
        asciiVariableSize: true,
        asciiDistribution: 'grid'
      },
      // Concentric, in-phase circular ripple from canvas center — no per-point frequency/amplitude/
      // size jitter, so every dot on a given ring stays in phase with its neighbors instead of
      // reading as scattered noise.
      wave: {
        mode: 'flow',
        pattern: 'circular',
        waveType: 'sine',
        waveSpeed: 0.6,
        waveFrequency: 0.9,
        waveAmplitude: 1.0,
        waveSoftness: 0.4,
        vectorDistortion: 1.0,
        frequencyVariation: 0.0,
        amplitudeVariation: 0.0,
        sizeRandomness: 0.0,
        randomSeed: 404,
        originX: 0.5,
        originY: 0.5
      },
      // Hard-set green-to-blue ASCII palette, matching Encoded Reality's Technology look.
      style: {
        theme: 'neon_scientific',
        visualStyle: 'binary_typography',
        dotColor: '#22c55e',
        bgColor: '#03140f',
        accentColor: '#3b82f6',
        enableColorGradient: true,
        gradientColor: '#3b82f6',
        vignette: true,
        uniformColorBrightness: false,
        showRadarGrid: true,
        radarGridOpacity: 0.15,
        showEmitterHandle: false
      }
    }
  },

  // 05 — VELOCITY CURVES (Automotive / Entertainment)
  {
    id: 'velocity_curves',
    name: '05. Velocity Curves',
    category: 'Automotive',
    description: 'Tangent-line vector field curving around a central impact point, activated by a clean concentric ripple.',
    formulaDescription: 'A dense tangent-line dot field whose orientation reads tangent to the circular wave origin, driven by the same in-phase concentric ripple engine as every other preset.',
    compositionMode: 'full_molecule',
    defaultVisualStyle: 'kinetic_vortex',
    tags: ['Automotive', 'Vector Field', 'Tangent Lines', 'Concentric Ripple'],
    config: {
      compositionMode: 'full_molecule',
      activeVisualStyle: 'kinetic_vortex',
      font: {
        text: 'AERO\nVELOCITY',
        fontFamily: 'Syne',
        fontSize: 140,
        fontWeight: 800,
        letterSpacing: 4,
        lineHeight: 0.92,
        textAlign: 'center',
        invertText: false
      },
      grid: {
        gridType: 'square',
        density: 18,
        minRadius: 2.0,
        maxRadius: 8.0,
        // 'magnetic_needle' had no renderer at all (the standalone magneticFieldSim.ts it was meant
        // for was never wired in — see task 5 cleanup) and silently fell back to plain circles.
        // Replaced with 'tangent_line', a real, working shape whose angle already reads tangent to
        // the circular wave's origin — the same "flow lines curving around a center" feel, but
        // actually rendered.
        dotShape: 'tangent_line',
        lineLength: 4.5,
        lineThickness: 2.2,
        sdfThreshold: 0.5,
        sdfSoftness: 0.75,
        hideBackgroundDots: false
      },
      // Concentric, in-phase circular ripple from canvas center (was a directional linear sweep).
      wave: {
        mode: 'flow',
        pattern: 'circular',
        waveType: 'sine',
        waveSpeed: 0.6,
        waveFrequency: 1.0,
        waveAmplitude: 1.0,
        waveSoftness: 0.4,
        frequencyThickness: 1.0,
        radialThickness: 0.0,
        vectorDistortion: 1.0,
        blendBack: 0.70,
        originX: 0.5,
        originY: 0.5,
        frequencyVariation: 0.0,
        amplitudeVariation: 0.0,
        sizeRandomness: 0.0,
        randomSeed: 505
      },
      style: {
        theme: 'minimal_noir',
        visualStyle: 'kinetic_vortex',
        dotColor: '#38bdf8',
        bgColor: '#05070d',
        accentColor: '#6432ff',
        enableColorGradient: true,
        gradientColor: '#a855f7',
        vignette: true,
        uniformColorBrightness: false,
        showRadarGrid: false,
        radarGridOpacity: 0.14,
        showEmitterHandle: false
      }
    }
  },

  // 06 — SCATTER (Sports) — renamed from "Championship Wave" per the pitch deck; hard-set from the
  // test team's own live-tuned state (exported via the HISTORY tab's "Copy Current Settings" button).
  {
    id: 'championship_wave',
    name: '06. Scatter',
    category: 'Sports',
    description: 'Loose hexagonal dot scatter in cyan — a turbulent pulse wave with a dragged-off-center origin and heavy frequency/amplitude variation for an organic, bursting energy.',
    formulaDescription: 'Sparse hexagonal grid; a circular pulse wave with high frequency/amplitude/size variation radiates from an off-center origin, radar rings and emitter handle visible.',
    compositionMode: 'full_molecule',
    defaultVisualStyle: 'dot_matrix',
    tags: ['Scatter', 'Hexagonal', 'Pulse', 'Organic'],
    // Redesign V1-B — one of the pitch deck's curated presets (spec section 6.2, row 3).
    pinned: true,
    legacyName: '06. Championship Wave',
    quickControls: ['font.text', 'style.theme', 'grid.gridType', 'wave.waveSpeed', 'wave.waveAmplitude'],
    config: {
      compositionMode: 'full_molecule',
      activeVisualStyle: 'dot_matrix',
      font: {
        text: 'NEVO',
        fontFamily: 'Anton',
        fontSize: 177,
        fontWeight: 400,
        letterSpacing: 3,
        lineHeight: 0.9,
        textAlign: 'center',
        invertText: false,
        maskMode: 'text',
        maskScale: 3,
        maskScaleX: 3,
        maskScaleY: 3
      },
      grid: {
        gridType: 'hexagonal',
        density: 5,
        minRadius: 1.0,
        maxRadius: 6.5,
        dotShape: 'circle',
        sdfThreshold: 0.5,
        sdfSoftness: 0.8,
        hideBackgroundDots: true
      },
      wave: {
        mode: 'flow',
        pattern: 'circular',
        waveType: 'pulse',
        waveSpeed: 0.95,
        waveFrequency: 1.35,
        waveAmplitude: 1.0,
        waveSoftness: 0.35,
        vectorDistortion: 1.3,
        blendBack: 0.72,
        originX: 0.4875185333029197,
        originY: 0.4486416903409091,
        frequencyVariation: 0.5,
        amplitudeVariation: 0.6,
        sizeRandomness: 0.45,
        randomSeed: 606,
        soundReactivity: 0.0,
        soundSensitivity: 1.0
      },
      style: {
        theme: 'dark_radar',
        visualStyle: 'dot_matrix',
        dotColor: '#00f0ff',
        bgColor: '#0a0d14',
        accentColor: '#38bdf8',
        enableColorGradient: true,
        gradientColor: '#ec4899',
        vignette: true,
        uniformColorBrightness: false,
        showRadarGrid: true,
        radarGridOpacity: 0.22,
        showEmitterHandle: true,
        extrusionDepth: 14,
        extrusionAngle: 90
      }
    }
  },

  // 07 — CULTURAL STITCH (Culture)
  {
    id: 'heritage_echo',
    name: '07. Cultural Stitch',
    category: 'Culture',
    description: 'Hand-crafted embroidered stitch units and woven thread materiality animating with textile tension.',
    formulaDescription: 'Generative sashiko and embroidery thread stitches animating dynamically into place with thread tension, crafted marks, and rich textile resonance.',
    compositionMode: 'full_molecule',
    defaultVisualStyle: 'stitch_craft',
    tags: ['Culture', 'Stitch', 'Embroidery', 'Textile', 'Craft'],
    // Redesign V1-B — one of the pitch deck's curated presets (spec section 6.2, row 4). Spec's own
    // example quick controls ("stitch.length*", "stitch.tension*") map to the real stitch-material
    // fields grid.stitchLength / grid.stitchSoftness (closest existing equivalent to "tension").
    pinned: true,
    quickControls: ['font.text', 'style.theme', 'grid.stitchLength', 'grid.stitchSoftness', 'grid.density', 'wave.waveSpeed'],
    config: {
      compositionMode: 'full_molecule',
      activeVisualStyle: 'stitch_craft',
      font: {
        text: 'CULTURAL\nSTITCH',
        fontFamily: 'Cinzel',
        fontSize: 125,
        fontWeight: 700,
        letterSpacing: 5,
        lineHeight: 1.0,
        textAlign: 'center',
        invertText: false
      },
      grid: {
        gridType: 'square',
        density: 12,
        minRadius: 1.2,
        maxRadius: 6.5,
        // Hard-set to the classic 'stitch' thread material — Diagonal Sashiko mode, whose marks now
        // pinch to a point at both ends (the "grain" shape) — instead of the Original Stitch Pattern
        // checkerboard this preset briefly defaulted to.
        dotShape: 'stitch',
        culturalMaterial: 'stitch',
        stitchLength: 16,
        stitchThickness: 3.2,
        stitchAngleMode: 'diagonal_sashiko',
        stitchAngle: 32,
        stitchSoftness: 0.22,
        stitchTensionAnim: true,
        sdfThreshold: 0.48,
        sdfSoftness: 0.8,
        hideBackgroundDots: false
      },
      // Concentric, in-phase circular ripple from dead-center — no secondary origin offset and no
      // per-point frequency/amplitude/size jitter, so the ripple reads as one clean radiating wave.
      wave: {
        mode: 'flow',
        pattern: 'circular',
        waveType: 'sine',
        waveSpeed: 0.5,
        waveFrequency: 1.0,
        waveAmplitude: 0.5,
        waveSoftness: 0.4,
        vectorDistortion: 0.6,
        blendBack: 0.82,
        frequencyThickness: 1.0,
        radialThickness: 0.2,
        originX: 0.5,
        originY: 0.5,
        secondaryOriginX: 0.5,
        secondaryOriginY: 0.5,
        frequencyVariation: 0.0,
        amplitudeVariation: 0.0,
        sizeRandomness: 0.0,
        randomSeed: 808
      },
      style: {
        theme: 'minimal_noir',
        visualStyle: 'stitch_craft',
        // Two-tone checkerboard variant — noStroke(); alternating fill(color1/color2, 200);
        // background(0). Opacity (200/255) is applied by the 'original_stitch' shape renderer itself,
        // not via these colors' alpha. dotColor is kept as the single-color fallback (used whenever
        // Multi-Color is switched off from the GRID tab).
        dotColor: '#0793B3',
        enableMultiColor: true,
        multiColorPalette: ['#0793B3', '#F24A48'],
        multiColorDistribution: 'palette_list',
        bgColor: '#000000',
        accentColor: '#F24A48',
        enableColorGradient: false,
        gradientColor: '#81b29a',
        vignette: false,
        uniformColorBrightness: false,
        showRadarGrid: false,
        radarGridOpacity: 0.16,
        showEmitterHandle: false,
        constellationMaxDistance: 45,
        constellationShowLabels: false
      }
    }
  },

  // 08 — GLOBAL WIRE (News)
  {
    id: 'global_wire',
    name: '08. Global Wire',
    category: 'News',
    description: 'A cached grid of colorful multilingual word-boxes whose opacity is driven live by the Ripple Engine.',
    formulaDescription: 'Packed rounded-rect typography boxes (existing Typography Box Material) sampled by the shared wave engine at each box center — opacity, not position, follows the wavefront.',
    compositionMode: 'full_molecule',
    defaultVisualStyle: 'dot_matrix',
    tags: ['News', 'Typography', 'Ripple', 'Multilingual'],
    config: {
      compositionMode: 'full_molecule',
      activeVisualStyle: 'dot_matrix',
      font: {
        text: 'GLOBAL\nWIRE',
        fontFamily: 'Space Grotesk',
        fontSize: 140,
        fontWeight: 700,
        letterSpacing: 4,
        lineHeight: 0.95,
        textAlign: 'center',
        invertText: false
      },
      grid: {
        gridType: 'square',
        density: 10,
        minRadius: 1,
        maxRadius: 5.5,
        dotShape: 'typography_box',
        sdfThreshold: 0.5,
        sdfSoftness: 0.8,
        hideBackgroundDots: false,
        // Exact port of the source material's own defaults (words, palette, geometry) — see
        // DEFAULT_TYPOGRAPHY_BOX_CONFIG in particleRenderer.ts. Spelled out here too so the preset
        // is self-documenting and independently editable from the GRID tab without surprises.
        // Hard-set per the user's own hand-tuned panel values (Box Geometry + Ripple Response) —
        // boxes are fully hidden at rest (baseOpacity/minOpacity 0) and only reveal where the
        // (now properly centered, see buildTypographyBoxItems) circular ripple actually passes.
        typographyBox: {
          words: ['caffeine', 'Hola!', 'Hallo!', 'Bonjour!', 'caffeine', '你好', 'こんにちは', 'Привет'],
          colorPalette: ['#FFF533', '#F64FA7', '#73F849'],
          fontFamily: 'Arial',
          fontSize: 52,
          boxHeight: 58,
          horizontalPadding: 34,
          marginX: 20,
          marginY: 20,
          cornerRadius: 50,
          cornerRadiusMode: 'uniform',
          cornerRadiusMin: 0,
          cornerRadiusMax: 50,
          filledRatio: 0.5,
          strokeColor: '#000000',
          textColor: '#000000',
          textColorMode: 'fixed',
          strokeWidth: 3,
          baseOpacity: 0.0,
          minOpacity: 0.0,
          maxOpacity: 1.0,
          opacityInfluence: 0.92,
          opacitySoftness: 0.5,
          invertOpacity: false,
          ledBackdrop: false,
          ledBackdropColor: '#0b3d24',
          ledBackdropOpacity: 0.5,
          ledBackdropSpacing: 16,
          ledBackdropDotSize: 1.6
        }
      },
      wave: {
        mode: 'flow',
        pattern: 'circular',
        waveType: 'sine',
        waveSpeed: 1.6,
        // Ring spacing (2*PI / (waveFrequency*0.05) px) at the old 1.0 produced a ~126px ring period —
        // close enough to the box grid's own ~95-115px pitch to alias against it, so the ripple read as
        // patchy/random noise instead of one clean expanding ring. Lowered so the ring period is much
        // larger than the box pitch and the box grid's own bounding diagonal, giving a single readable
        // wavefront that sweeps outward from center instead of several interfering rings at once.
        waveFrequency: 0.2,
        waveAmplitude: 1.35,
        waveSoftness: 0.5,
        frequencyThickness: 1.0,
        radialThickness: 0.0,
        originX: 0.5,
        originY: 0.5,
        secondaryOriginX: 0.5,
        secondaryOriginY: 0.5,
        vectorDistortion: 0.8,
        frequencyVariation: 0.0,
        amplitudeVariation: 0.0,
        sizeRandomness: 0.0,
        randomSeed: 2024
      },
      style: {
        theme: 'swiss_editorial',
        visualStyle: 'dot_matrix',
        dotColor: '#111111',
        bgColor: '#FFFFFF',
        accentColor: '#F64FA7',
        enableColorGradient: false,
        gradientColor: '#818cf8',
        vignette: false,
        uniformColorBrightness: false,
        showRadarGrid: false,
        radarGridOpacity: 0.25,
        showEmitterHandle: false
      }
    }
  },

  // 09 — SINE MESH NET (Sports)
  {
    id: 'sine_mesh_net',
    name: '09. Sine Mesh Net',
    category: 'Sports',
    // Hidden on request along with every other Mesh Net entry point.
    hidden: true,
    description: '3D Net Vibration / Goal Impact — a wireframe sports net rippling with sine-wave motion from an impact point.',
    formulaDescription: 'A wireframe mesh grid displaced by the existing circular wave engine from the Ripple Origin, reading like a ball-impact ripple traveling through a net.',
    compositionMode: 'full_molecule',
    defaultVisualStyle: 'dot_matrix',
    tags: ['Sports', 'Mesh', 'Net', 'Impact', 'Sine Wave'],
    config: {
      compositionMode: 'full_molecule',
      activeVisualStyle: 'dot_matrix',
      font: {
        text: 'GOAL\nIMPACT',
        fontFamily: 'Anton',
        fontSize: 150,
        fontWeight: 400,
        letterSpacing: 3,
        lineHeight: 0.9,
        textAlign: 'center',
        invertText: false
      },
      grid: {
        gridType: 'square',
        density: 10,
        minRadius: 1,
        maxRadius: 5.5,
        dotShape: 'mesh_net',
        sdfThreshold: 0.5,
        sdfSoftness: 0.8,
        hideBackgroundDots: false,
        meshNet: {
          meshWidth: 0.62,
          meshHeight: 0.62,
          densityX: 16,
          densityY: 12,
          lineThickness: 2,
          showNodes: true,
          nodeSize: 2.6,
          curvature: 0.15,
          perspectiveAmount: 0.2,
          displacementStrength: 1.1,
          damping: 0.35,
          lineColor: '#E8ECF5',
          nodeColor: '#FFFFFF',
          accentColor: '#39FF9E',
          lineOpacity: 0.55,
          glowIntensity: 0.8
        }
      },
      wave: {
        mode: 'flow',
        pattern: 'circular',
        waveType: 'sine',
        waveSpeed: 0.85,
        waveFrequency: 1.1,
        waveAmplitude: 1.15,
        waveSoftness: 0.45,
        frequencyThickness: 1.0,
        radialThickness: 0.35,
        vectorDistortion: 1.0,
        blendBack: 0.7,
        originX: 0.5,
        originY: 0.5,
        secondaryOriginX: 0.5,
        secondaryOriginY: 0.5,
        frequencyVariation: 0.0,
        amplitudeVariation: 0.0,
        sizeRandomness: 0.0,
        randomSeed: 1010
      },
      style: {
        theme: 'blueprint_cyan',
        visualStyle: 'dot_matrix',
        dotColor: '#E8ECF5',
        bgColor: '#05070C',
        accentColor: '#39FF9E',
        enableColorGradient: false,
        gradientColor: '#7dd3fc',
        vignette: true,
        uniformColorBrightness: false,
        showRadarGrid: false,
        radarGridOpacity: 0.18,
        showEmitterHandle: false
      }
    }
  },

  // 10 — SPEED STRIPE FIELD (Sports)
  {
    id: 'speed_stripe_field',
    name: '10. Speed Stripe Field',
    category: 'Sports',
    description: 'Velocity Dash — bold diagonal dash units in yellow-on-black, activated by a directional speed pulse.',
    formulaDescription: 'A field of diagonal dash units sampling the existing wave engine at each dash center, with a local directional stagger sweeping the ripple across the field.',
    compositionMode: 'full_molecule',
    defaultVisualStyle: 'dot_matrix',
    tags: ['Sports', 'Speed', 'Stripe', 'Dash', 'Motion'],
    config: {
      compositionMode: 'full_molecule',
      activeVisualStyle: 'dot_matrix',
      font: {
        text: 'SPRINT\nFIELD',
        fontFamily: 'Anton',
        fontSize: 150,
        fontWeight: 400,
        letterSpacing: 3,
        lineHeight: 0.9,
        textAlign: 'center',
        invertText: false
      },
      grid: {
        gridType: 'square',
        density: 10,
        minRadius: 1,
        maxRadius: 5.5,
        dotShape: 'speed_stripe',
        sdfThreshold: 0.5,
        sdfSoftness: 0.8,
        hideBackgroundDots: false,
        // More dash "seeds" packed into a much bigger field (closer to full-canvas, near-square
        // aspect) so the ripple reads as an expanding circle rather than a small rectangle.
        speedStripe: {
          dashAngle: 35,
          dashWidth: 58,
          dashHeight: 18,
          spacingX: 6,
          spacingY: 6,
          rowOffset: 0.5,
          columnCount: 18,
          rowCount: 13,
          fieldWidth: 0.9,
          fieldHeight: 0.82,
          scaleProgression: 0,
          variationMode: 'wave_activated',
          rippleInfluence: 0.9,
          animSpeed: 1.0,
          displacementAmount: 0.25,
          opacityInfluence: 0.6,
          scalePulseAmount: 0.3,
          staggerAmount: 0,
          motionDirection: 35,
          primaryColor: '#FFF200',
          secondaryColor: '#000000',
          baseOpacity: 0.85,
          minOpacity: 0.3,
          maxOpacity: 1.0,
          contrast: 1.1
        }
      },
      wave: {
        mode: 'flow',
        pattern: 'circular',
        waveType: 'pulse',
        waveSpeed: 1.15,
        // Ring period stays comfortably above the (now bigger) dash field's own column pitch, so
        // several concentric rings ("seeds") can be visible across the field at once without
        // aliasing into the patchy/moiré look that a too-high frequency caused before.
        waveFrequency: 0.2,
        waveAmplitude: 0.9,
        waveSoftness: 0.35,
        frequencyThickness: 1.0,
        radialThickness: 0.3,
        vectorDistortion: 0.8,
        blendBack: 0.7,
        originX: 0.5,
        originY: 0.5,
        secondaryOriginX: 0.5,
        secondaryOriginY: 0.5,
        linearAngle: 35,
        frequencyVariation: 0.0,
        amplitudeVariation: 0.0,
        sizeRandomness: 0.0,
        randomSeed: 2025
      },
      style: {
        theme: 'minimal_noir',
        visualStyle: 'dot_matrix',
        dotColor: '#FFF200',
        bgColor: '#000000',
        accentColor: '#FFF200',
        enableColorGradient: false,
        gradientColor: '#FFF200',
        vignette: false,
        uniformColorBrightness: true,
        showRadarGrid: false,
        radarGridOpacity: 0.18,
        showEmitterHandle: false
      }
    }
  },

  // 11 — PIXEL TICKER (News) — originally a duplicate of Global Wire's Typography Box Material +
  // ripple mechanics reskinned as an LED stock-ticker board. The test team has since re-tuned it into
  // an extruded-block wordmark on a light Swiss-editorial background — hard-set below from their own
  // live-tuned state (exported via the HISTORY tab's "Copy Current Settings" button). The original
  // typographyBox/custom-SVG-layer config is kept (not currently the active dotShape, but it's real
  // tuned content the test team built up — preserved in case the shape gets switched back to it).
  {
    id: 'pixel_ticker',
    name: '11. Pixel Ticker',
    category: 'News',
    description: 'A large extruded-block wordmark on a light Swiss-editorial field, lit by a slow circular ripple.',
    formulaDescription: 'Sparse square grid of extruded 3D blocks (dotShape "extruded_block") masked to the text, sampled by the shared circular wave engine.',
    compositionMode: 'full_molecule',
    defaultVisualStyle: 'dot_matrix',
    tags: ['News', 'Extruded', 'Editorial', 'Ripple'],
    config: {
      compositionMode: 'full_molecule',
      activeVisualStyle: 'dot_matrix',
      font: {
        text: 'MEVO',
        fontFamily: 'Press Start 2P',
        fontSize: 269,
        fontWeight: 400,
        letterSpacing: 2,
        lineHeight: 1.05,
        textAlign: 'center',
        invertText: false,
        maskMode: 'text',
        maskScale: 0.75,
        maskScaleX: 0.75,
        maskScaleY: 0.75
      },
      grid: {
        gridType: 'square',
        density: 9,
        minRadius: 1,
        maxRadius: 5.5,
        dotShape: 'extruded_block',
        sdfThreshold: 0.5,
        sdfSoftness: 0.8,
        hideBackgroundDots: false,
        // Not the active dotShape right now, but real tuned content the test team built up earlier —
        // preserved so switching dotShape back to 'typography_box' doesn't lose it.
        typographyBox: {
          words: [
            'FG▼132.99', 'GJHL▲59.41', 'KNHF▲55.23', 'ZCFG▼41.20',
            'WEWR▼67.90', 'LOMP▲12.56', 'QECT▲88.03', 'RTII▼155.78',
            'XPLR▲23.11', 'VNTK▼77.65', 'HDRO▲9.42', 'BLTZ▼142.30',
            'OMEGA▲301.05', 'KRXP▼18.77', 'DYNM▲64.20', 'FUSE▼36.84'
          ],
          colorPalette: ['#7429ff', '#44db29', '#6385ca', '#5c5c5c', '#b67aff'],
          fontFamily: 'Press Start 2P',
          fontSize: 20,
          boxHeight: 40,
          horizontalPadding: 8,
          marginX: 36,
          marginY: 6,
          cornerRadius: 28,
          cornerRadiusMode: 'random',
          cornerRadiusMin: 0,
          cornerRadiusMax: 0,
          filledRatio: 1,
          strokeColor: '#ffffff',
          textColor: '#00FF6A',
          textColorMode: 'palette',
          strokeWidth: 0,
          baseOpacity: 0.82,
          minOpacity: 0.0,
          maxOpacity: 0.9,
          opacityInfluence: 0.92,
          opacitySoftness: 1,
          invertOpacity: false,
          ledBackdrop: false,
          ledBackdropColor: '#0b3d24',
          ledBackdropOpacity: 0.55,
          ledBackdropSpacing: 16,
          ledBackdropDotSize: 1.6
        },
        // Also not the active dotShape right now (needs dotShape 'custom_svg') — same reasoning as
        // typographyBox above, preserved rather than discarded.
        customSvgDistribution: 'cycle',
        customSvgLayers: [
          {
            id: 'layer_star',
            name: '4-Point Star',
            svgXml: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5Z"/></svg>',
            recolorMode: 'theme',
            scale: 1,
            rotationOffset: 0,
            opacity: 1,
            enabled: true
          },
          {
            id: 'layer_cross',
            name: 'Crosshair Plus',
            svgXml: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M11 0h2v9h9v2h-9v9h-2v-9H2v-2h9V0z"/></svg>',
            recolorMode: 'custom',
            customColor: '#00F0FF',
            scale: 0.8,
            rotationOffset: 45,
            opacity: 0.85,
            enabled: true
          },
          {
            id: 'layer_diamond',
            name: 'Diamond Sparkle',
            svgXml: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M12 2L22 12L12 22L2 12Z"/></svg>',
            recolorMode: 'theme',
            scale: 1.1,
            rotationOffset: 0,
            opacity: 0.9,
            enabled: false
          }
        ]
      },
      wave: {
        mode: 'flow',
        pattern: 'circular',
        waveType: 'sine',
        waveSpeed: 1.65,
        waveFrequency: 0.2,
        waveAmplitude: 1.35,
        waveSoftness: 0.5,
        frequencyThickness: 1.0,
        radialThickness: 0.0,
        originX: 0.5,
        originY: 0.5,
        secondaryOriginX: 0.5,
        secondaryOriginY: 0.5,
        vectorDistortion: 0.8,
        frequencyVariation: 0.0,
        amplitudeVariation: 0.0,
        sizeRandomness: 0.0,
        randomSeed: 2024
      },
      style: {
        theme: 'swiss_editorial',
        visualStyle: 'dot_matrix',
        dotColor: '#0f172a',
        bgColor: '#f8fafc',
        accentColor: '#dc2626',
        enableColorGradient: false,
        gradientColor: '#00F0FF',
        vignette: true,
        uniformColorBrightness: false,
        showRadarGrid: false,
        radarGridOpacity: 0.12,
        showEmitterHandle: false
      }
    }
  }
];

// Hide the original set from every PresetStrip view (pinned/category/"Tất cả") without touching its
// data — see `hidden` in types.ts.
LEGACY_KINETIC_PRESETS.forEach((p) => {
  p.hidden = true;
});

// Redesign — new curated 13-preset set (replaces the hidden legacy set above in the gallery), sourced
// from the test team's live-tuned exports (NEVO_Generative doc). Ordered per explicit instruction:
// presets with a visible text mask first (01–11), then presets without one (12–13) — that grouping is
// for ordering only, not a visible category. `kvLayout`/`audio` are omitted from every entry below
// since every source export had them at their untouched defaults (kvLayout.enabled=false, audio =
// DEFAULT_AUDIO_CONFIG) — same convention the legacy set above already uses.
const CURATED_PRESETS: Preset[] = [
  // 01 — ASCII
  {
    id: 'ascii_scan',
    name: '01. ASCII',
    category: 'Technology',
    description: 'Preset Khoa học gợi cảm giác dữ liệu với số và ký hiệu biến đổi kích thước.',
    compositionMode: 'full_molecule',
    defaultVisualStyle: 'data_constellation',
    pinned: true,
    config: {
      compositionMode: 'full_molecule',
      activeVisualStyle: 'data_constellation',
      font: {
        text: 'GLOBAL\nPULSE',
        fontFamily: 'Space Grotesk',
        fontSize: 140,
        fontWeight: 700,
        letterSpacing: 4,
        lineHeight: 0.95,
        textAlign: 'center',
        invertText: false,
        maskMode: 'text'
      },
      grid: {
        gridType: 'square',
        density: 22,
        minRadius: 1.5,
        maxRadius: 5.5,
        dotShape: 'ascii',
        sdfThreshold: 0.5,
        sdfSoftness: 0.7,
        hideBackgroundDots: false,
        asciiCharset: '0 1 2 3 4 5 6 7 8 9 + - * / . : % $',
        asciiFontSize: 16,
        asciiVariableSize: true,
        asciiDistribution: 'flow'
      },
      wave: {
        mode: 'flow',
        pattern: 'circular',
        waveType: 'sine',
        waveSpeed: 0.5,
        waveFrequency: 1.3,
        waveAmplitude: 0.9,
        waveSoftness: 0.35,
        frequencyThickness: 1.3,
        radialThickness: 0,
        emphasizeWavefront: false,
        wavefrontEmphasis: 0.9,
        wavefrontArcLength: 1,
        wavefrontCurveWidth: 1.5,
        wavefrontStyle: 'concentric_arcs',
        wavefrontMatchDotStyle: false,
        wavefrontMaxTextDist: 0,
        originX: 0.5,
        originY: 0.5,
        secondaryOriginX: 0.3,
        secondaryOriginY: 0.7,
        followMouse: false,
        linearAngle: 35,
        vectorDistortion: 1.2,
        blendBack: 0.8,
        frequencyVariation: 0.3,
        amplitudeVariation: 0.35,
        sizeRandomness: 0.3,
        randomSeed: 101,
        soundReactivity: 0,
        soundSensitivity: 1.2,
        soundReactionBand: 'all',
        dynamicThickness: {
          enabled: false,
          mode: 'animated',
          baseThickness: 1,
          minThickness: 0.4,
          maxThickness: 1.8,
          thicknessFrequency: 1,
          animSpeed: 1,
          phaseOffset: 0.6,
          randomness: 0,
          audioThicknessInfluence: 0
        }
      },
      style: {
        theme: 'blueprint_cyan',
        dotColor: '#ffffff',
        bgColor: '#000000',
        accentColor: '#00f0ff',
        enableColorGradient: true,
        gradientColor: '#66d1ff',
        vignette: true,
        uniformColorBrightness: false,
        showRadarGrid: false,
        radarGridOpacity: 0.18,
        showEmitterHandle: false,
        visualStyle: 'data_constellation',
        extrusionDepth: 16,
        extrusionAngle: 120,
        extrusionLightIntensity: 0.7,
        constellationMaxDistance: 55,
        constellationShowLabels: true,
        showConnections: true,
        vortexTwist: 1.2,
        pixelArtScale: 16,
        editorialHeadlineOffsetX: -100,
        editorialHeadlineOffsetY: 120,
        editorialHeadlineScale: 1.3,
        editorialHeadlineColor: '#ffffff',
        editorialHeadlineOpacity: 1,
        editorialLayerOrder: 'behind_wave',
        constellationClusterStrength: 0.8
      }
    }
  },

  // 02 — SCIENCE
  {
    id: 'science_ring',
    name: '02. Science',
    category: 'Technology',
    description: 'Vòng tròn donut khoa học với hiệu ứng chuyển sắc hồng-xanh và lưới radar ẩn hiện.',
    compositionMode: 'full_molecule',
    defaultVisualStyle: 'binary_typography',
    pinned: true,
    config: {
      compositionMode: 'full_molecule',
      activeVisualStyle: 'binary_typography',
      font: {
        text: 'NEVO',
        fontFamily: 'Space Grotesk',
        fontSize: 125,
        fontWeight: 800,
        letterSpacing: 4,
        lineHeight: 0.95,
        textAlign: 'center',
        invertText: false,
        maskMode: 'text',
        maskScaleX: 3,
        maskScaleY: 3,
        maskScale: 3
      },
      grid: {
        gridType: 'square',
        density: 11,
        minRadius: 1.4,
        maxRadius: 6.8,
        dotShape: 'ring',
        sdfThreshold: 0.49,
        sdfSoftness: 0.75,
        hideBackgroundDots: false,
        asciiCharset: '0 1 $ % + - . : # @',
        asciiFontSize: 14,
        asciiVariableSize: true,
        asciiDistribution: 'grid'
      },
      wave: {
        mode: 'flow',
        pattern: 'circular',
        waveType: 'sine',
        waveSpeed: 0.6,
        waveFrequency: 0.9,
        waveAmplitude: 1,
        waveSoftness: 0.4,
        frequencyThickness: 1,
        radialThickness: 0,
        emphasizeWavefront: false,
        wavefrontEmphasis: 0.7,
        wavefrontArcLength: 1,
        wavefrontCurveWidth: 1.2,
        wavefrontStyle: 'concentric_arcs',
        wavefrontMatchDotStyle: false,
        wavefrontMaxTextDist: 0,
        originX: 0.5,
        originY: 0.5,
        secondaryOriginX: 0.3,
        secondaryOriginY: 0.7,
        followMouse: false,
        linearAngle: 45,
        vectorDistortion: 1,
        blendBack: 0.8,
        frequencyVariation: 0,
        amplitudeVariation: 0,
        sizeRandomness: 0,
        randomSeed: 404,
        soundReactivity: 0,
        soundSensitivity: 1.2,
        soundReactionBand: 'all',
        dynamicThickness: {
          enabled: false,
          mode: 'animated',
          baseThickness: 1,
          minThickness: 0.4,
          maxThickness: 1.8,
          thicknessFrequency: 1,
          animSpeed: 1,
          phaseOffset: 0.6,
          randomness: 0,
          audioThicknessInfluence: 0
        }
      },
      style: {
        theme: 'dark_radar',
        dotColor: '#ff6b9f',
        bgColor: '#000000',
        accentColor: '#38bdf8',
        enableColorGradient: true,
        gradientColor: '#ff5cb3',
        vignette: true,
        uniformColorBrightness: false,
        showRadarGrid: true,
        radarGridOpacity: 0.15,
        showEmitterHandle: false,
        visualStyle: 'binary_typography',
        extrusionDepth: 16,
        extrusionAngle: 120,
        extrusionLightIntensity: 0.7,
        constellationMaxDistance: 50,
        constellationShowLabels: true,
        showConnections: false,
        vortexTwist: 1.2,
        pixelArtScale: 16,
        editorialHeadlineOffsetX: 0,
        editorialHeadlineOffsetY: 0,
        editorialHeadlineScale: 1,
        editorialHeadlineColor: '#ffffff',
        editorialHeadlineOpacity: 1,
        editorialLayerOrder: 'behind_wave'
      }
    }
  },

  // 03 — FINANCE
  {
    id: 'finance_ticker',
    name: '03. Finance',
    category: 'News',
    description: 'Mô phỏng biến động thị trường tài chính, chứng khoán, với các ô chữ ticker lan toả theo sóng sine.',
    compositionMode: 'full_molecule',
    defaultVisualStyle: 'dot_matrix',
    pinned: true,
    config: {
      compositionMode: 'full_molecule',
      activeVisualStyle: 'dot_matrix',
      font: {
        text: 'STOCK\nTICKER',
        fontFamily: 'Press Start 2P',
        fontSize: 10,
        fontWeight: 400,
        letterSpacing: 2,
        lineHeight: 1.15,
        textAlign: 'center',
        invertText: false,
        maskMode: 'text'
      },
      grid: {
        gridType: 'square',
        density: 10,
        minRadius: 1,
        maxRadius: 5.5,
        dotShape: 'typography_box',
        sdfThreshold: 0.5,
        sdfSoftness: 0.8,
        hideBackgroundDots: false,
        asciiCharset: '0 1 + - * / . :',
        asciiFontSize: 14,
        asciiVariableSize: true,
        asciiDistribution: 'grid',
        typographyBox: {
          words: [
            'FG▼132.99',
            'GJHL▲59.41',
            'KNHF▲55.23',
            'ZCFG▼41.20',
            'WEWR▼67.90',
            'LOMP▲12.56',
            'QECT▲88.03',
            'RTII▼155.78',
            'XPLR▲23.11',
            'VNTK▼77.65',
            'HDRO▲9.42',
            'BLTZ▼142.30',
            'OMEGA▲301.05',
            'KRXP▼18.77',
            'DYNM▲64.20',
            'FUSE▼36.84'
          ],
          colorPalette: ['#7429ff', '#39FF14', '#ff1a1a', '#ffd500', '#7300ff'],
          fontFamily: 'Press Start 2P',
          fontSize: 20,
          boxHeight: 62,
          horizontalPadding: 16,
          marginX: 20,
          marginY: 0,
          cornerRadius: 0,
          cornerRadiusMode: 'random',
          cornerRadiusMin: 0,
          cornerRadiusMax: 0,
          filledRatio: 0.25,
          strokeColor: '#000000',
          textColor: '#00FF6A',
          textColorMode: 'palette',
          strokeWidth: 1.5,
          baseOpacity: 0,
          minOpacity: 0,
          maxOpacity: 1,
          opacityInfluence: 0.92,
          opacitySoftness: 0.5,
          invertOpacity: false,
          ledBackdrop: true,
          ledBackdropColor: '#0b3d24',
          ledBackdropOpacity: 0.55,
          ledBackdropSpacing: 16,
          ledBackdropDotSize: 1.6
        }
      },
      wave: {
        mode: 'flow',
        pattern: 'circular',
        waveType: 'sine',
        waveSpeed: 1.65,
        waveFrequency: 0.2,
        waveAmplitude: 1.35,
        waveSoftness: 0.5,
        frequencyThickness: 1,
        radialThickness: 0,
        emphasizeWavefront: false,
        wavefrontEmphasis: 0.7,
        wavefrontArcLength: 1,
        wavefrontCurveWidth: 1.2,
        wavefrontStyle: 'concentric_arcs',
        wavefrontMatchDotStyle: false,
        wavefrontMaxTextDist: 0,
        originX: 0.5,
        originY: 0.5,
        secondaryOriginX: 0.5,
        secondaryOriginY: 0.5,
        followMouse: false,
        linearAngle: 45,
        vectorDistortion: 0.8,
        blendBack: 0.8,
        frequencyVariation: 0,
        amplitudeVariation: 0,
        sizeRandomness: 0,
        randomSeed: 2024,
        soundReactivity: 0,
        soundSensitivity: 1.2,
        soundReactionBand: 'all',
        dynamicThickness: {
          enabled: false,
          mode: 'animated',
          baseThickness: 1,
          minThickness: 0.4,
          maxThickness: 1.8,
          thicknessFrequency: 1,
          animSpeed: 1,
          phaseOffset: 0.6,
          randomness: 0,
          audioThicknessInfluence: 0
        }
      },
      style: {
        theme: 'blueprint_cyan',
        dotColor: '#00FF6A',
        bgColor: '#000000',
        accentColor: '#00F0FF',
        enableColorGradient: false,
        gradientColor: '#00F0FF',
        vignette: true,
        uniformColorBrightness: false,
        showRadarGrid: false,
        radarGridOpacity: 0.12,
        showEmitterHandle: false,
        visualStyle: 'dot_matrix',
        extrusionDepth: 16,
        extrusionAngle: 120,
        extrusionLightIntensity: 0.7,
        constellationMaxDistance: 50,
        constellationShowLabels: true,
        showConnections: false,
        vortexTwist: 1.2,
        pixelArtScale: 16,
        editorialHeadlineOffsetX: 0,
        editorialHeadlineOffsetY: 0,
        editorialHeadlineScale: 1,
        editorialHeadlineColor: '#ffffff',
        editorialHeadlineOpacity: 1,
        editorialLayerOrder: 'behind_wave'
      }
    }
  },

  // 04 — KEYWORD
  {
    id: 'keyword_cloud',
    name: '04. Keyword',
    category: 'Entertainment',
    description: 'Đám mây từ khoá nội dung (NEVO, TRAVEL, MUSIC...) dạng viên thuốc bo tròn, lan toả theo sóng sine.',
    compositionMode: 'full_molecule',
    defaultVisualStyle: 'dot_matrix',
    pinned: true,
    config: {
      compositionMode: 'full_molecule',
      activeVisualStyle: 'dot_matrix',
      font: {
        text: 'GLOBAL\nWIRE',
        fontFamily: 'Space Grotesk',
        fontSize: 140,
        fontWeight: 700,
        letterSpacing: 4,
        lineHeight: 0.95,
        textAlign: 'center',
        invertText: false,
        maskMode: 'text'
      },
      grid: {
        gridType: 'square',
        density: 10,
        minRadius: 1,
        maxRadius: 5.5,
        dotShape: 'typography_box',
        sdfThreshold: 0.5,
        sdfSoftness: 0.8,
        hideBackgroundDots: false,
        asciiCharset: '0 1 + - * / . :',
        asciiFontSize: 14,
        asciiVariableSize: true,
        asciiDistribution: 'grid',
        typographyBox: {
          words: ['NEVO', 'TRAVEL', 'MUSIC', 'LIFESTYLE', 'TECHNOLOGY', 'DOCUMENTARY'],
          colorPalette: ['#FFF533', '#F64FA7', '#f89849'],
          fontFamily: 'Arial',
          fontSize: 52,
          boxHeight: 58,
          horizontalPadding: 34,
          marginX: 20,
          marginY: 20,
          cornerRadius: 50,
          cornerRadiusMode: 'uniform',
          cornerRadiusMin: 0,
          cornerRadiusMax: 50,
          filledRatio: 0.5,
          strokeColor: '#000000',
          textColor: '#000000',
          textColorMode: 'fixed',
          strokeWidth: 3,
          baseOpacity: 0,
          minOpacity: 0,
          maxOpacity: 1,
          opacityInfluence: 0.92,
          opacitySoftness: 0.5,
          invertOpacity: false,
          ledBackdrop: false,
          ledBackdropColor: '#0b3d24',
          ledBackdropOpacity: 0.5,
          ledBackdropSpacing: 16,
          ledBackdropDotSize: 1.6
        }
      },
      wave: {
        mode: 'flow',
        pattern: 'circular',
        waveType: 'sine',
        waveSpeed: 1.6,
        waveFrequency: 0.2,
        waveAmplitude: 1.35,
        waveSoftness: 0.5,
        frequencyThickness: 1,
        radialThickness: 0,
        emphasizeWavefront: false,
        wavefrontEmphasis: 0.7,
        wavefrontArcLength: 1,
        wavefrontCurveWidth: 1.2,
        wavefrontStyle: 'concentric_arcs',
        wavefrontMatchDotStyle: false,
        wavefrontMaxTextDist: 0,
        originX: 0.5,
        originY: 0.5,
        secondaryOriginX: 0.5,
        secondaryOriginY: 0.5,
        followMouse: false,
        linearAngle: 45,
        vectorDistortion: 0.8,
        blendBack: 0.8,
        frequencyVariation: 0,
        amplitudeVariation: 0,
        sizeRandomness: 0,
        randomSeed: 2024,
        soundReactivity: 0,
        soundSensitivity: 1.2,
        soundReactionBand: 'all',
        dynamicThickness: {
          enabled: false,
          mode: 'animated',
          baseThickness: 1,
          minThickness: 0.4,
          maxThickness: 1.8,
          thicknessFrequency: 1,
          animSpeed: 1,
          phaseOffset: 0.6,
          randomness: 0,
          audioThicknessInfluence: 0
        }
      },
      style: {
        theme: 'swiss_editorial',
        dotColor: '#0f172a',
        bgColor: '#f8fafc',
        accentColor: '#dc2626',
        enableColorGradient: false,
        gradientColor: '#818cf8',
        vignette: false,
        uniformColorBrightness: false,
        showRadarGrid: false,
        radarGridOpacity: 0.25,
        showEmitterHandle: false,
        visualStyle: 'dot_matrix',
        extrusionDepth: 16,
        extrusionAngle: 120,
        extrusionLightIntensity: 0.7,
        constellationMaxDistance: 50,
        constellationShowLabels: true,
        showConnections: false,
        vortexTwist: 1.2,
        pixelArtScale: 16,
        editorialHeadlineOffsetX: 0,
        editorialHeadlineOffsetY: 0,
        editorialHeadlineScale: 1,
        editorialHeadlineColor: '#ffffff',
        editorialHeadlineOpacity: 1,
        editorialLayerOrder: 'behind_wave'
      }
    }
  },

  // 05 — PIXELATE (a)
  {
    id: 'pixelate_stitch_a',
    name: '05. Pixelate',
    category: 'Culture',
    description: 'Chữ Cinzel cổ điển phủ hiệu ứng pixelate + mũi chỉ sashiko chéo, bảng màu caro rực rỡ.',
    compositionMode: 'full_molecule',
    defaultVisualStyle: 'modular_pixel',
    pinned: true,
    config: {
      compositionMode: 'full_molecule',
      activeVisualStyle: 'modular_pixel',
      font: {
        text: 'NEVO',
        fontFamily: 'Cinzel',
        fontSize: 125,
        fontWeight: 700,
        letterSpacing: 5,
        lineHeight: 1,
        textAlign: 'center',
        invertText: false,
        maskMode: 'text',
        maskScaleX: 3,
        maskScaleY: 3,
        maskScale: 3
      },
      grid: {
        gridType: 'square',
        density: 14,
        minRadius: 2,
        maxRadius: 7,
        dotShape: 'square',
        sdfThreshold: 0.5,
        sdfSoftness: 0.65,
        hideBackgroundDots: false,
        asciiCharset: '0 1 2 3 4 5 6 7 8 9 + - * / . : % $',
        asciiFontSize: 16,
        asciiVariableSize: true,
        asciiDistribution: 'flow',
        culturalMaterial: 'stitch',
        stitchLength: 16,
        stitchThickness: 3.2,
        stitchAngleMode: 'diagonal_sashiko',
        stitchAngle: 32,
        stitchSoftness: 0.22,
        stitchTensionAnim: true
      },
      wave: {
        mode: 'flow',
        pattern: 'spiral',
        waveType: 'square',
        waveSpeed: 0.85,
        waveFrequency: 1.1,
        waveAmplitude: 0.5,
        waveSoftness: 0.4,
        frequencyThickness: 1.3,
        radialThickness: 0.2,
        emphasizeWavefront: false,
        wavefrontEmphasis: 0.7,
        wavefrontArcLength: 1,
        wavefrontCurveWidth: 1.2,
        wavefrontStyle: 'concentric_arcs',
        wavefrontMatchDotStyle: false,
        wavefrontMaxTextDist: 0,
        originX: 0.5,
        originY: 0.5,
        secondaryOriginX: 0.5,
        secondaryOriginY: 0.5,
        followMouse: false,
        linearAngle: 45,
        vectorDistortion: 1.2,
        blendBack: 0.82,
        frequencyVariation: 0,
        amplitudeVariation: 0,
        sizeRandomness: 0,
        randomSeed: 808,
        soundReactivity: 0,
        soundSensitivity: 1.2,
        soundReactionBand: 'all',
        dynamicThickness: {
          enabled: false,
          mode: 'animated',
          baseThickness: 1,
          minThickness: 0.4,
          maxThickness: 1.8,
          thicknessFrequency: 1,
          animSpeed: 1,
          phaseOffset: 0.6,
          randomness: 0,
          audioThicknessInfluence: 0
        }
      },
      style: {
        theme: 'minimal_noir',
        dotColor: '#0793B3',
        bgColor: '#000000',
        accentColor: '#F24A48',
        enableColorGradient: true,
        gradientColor: '#81b29a',
        vignette: false,
        uniformColorBrightness: false,
        showRadarGrid: false,
        radarGridOpacity: 0.16,
        showEmitterHandle: false,
        visualStyle: 'modular_pixel',
        extrusionDepth: 16,
        extrusionAngle: 120,
        extrusionLightIntensity: 0.7,
        constellationMaxDistance: 45,
        constellationShowLabels: false,
        showConnections: false,
        vortexTwist: 1.2,
        pixelArtScale: 16,
        editorialHeadlineOffsetX: 0,
        editorialHeadlineOffsetY: 0,
        editorialHeadlineScale: 1,
        editorialHeadlineColor: '#ffffff',
        editorialHeadlineOpacity: 1,
        editorialLayerOrder: 'behind_wave',
        enableMultiColor: true,
        multiColorPalette: ['#00f0ff', '#f43f5e', '#a855f7', '#fbbf24', '#3b82f6'],
        multiColorDistribution: 'palette_list'
      }
    }
  },

  // 06 — PIXELATE (b)
  {
    id: 'pixelate_stitch_b',
    name: '06. Pixelate',
    category: 'Culture',
    description: 'Biến thể Pixelate với sashiko chéo bám theo tiếp tuyến chữ, chỉ hiện đúng vùng chữ (masked).',
    compositionMode: 'full_molecule',
    defaultVisualStyle: 'modular_pixel',
    pinned: true,
    config: {
      compositionMode: 'full_molecule',
      activeVisualStyle: 'modular_pixel',
      font: {
        text: 'NEVO',
        fontFamily: 'Space Grotesk',
        fontSize: 125,
        fontWeight: 700,
        letterSpacing: 5,
        lineHeight: 1,
        textAlign: 'center',
        invertText: false,
        maskMode: 'text',
        maskScaleX: 3,
        maskScaleY: 3,
        maskScale: 3
      },
      grid: {
        gridType: 'square',
        density: 14,
        minRadius: 2,
        maxRadius: 7,
        dotShape: 'square',
        sdfThreshold: 0.5,
        sdfSoftness: 0.65,
        hideBackgroundDots: true,
        asciiCharset: '0 1 + - * / . :',
        asciiFontSize: 14,
        asciiVariableSize: true,
        asciiDistribution: 'grid',
        culturalMaterial: 'stitch',
        stitchLength: 19,
        stitchThickness: 5.2,
        stitchAngleMode: 'diagonal_sashiko',
        stitchAngle: 46,
        stitchSoftness: 0.8,
        stitchTensionAnim: true,
        lineDirection: 'tangent'
      },
      wave: {
        mode: 'stable',
        pattern: 'circular',
        waveType: 'square',
        waveSpeed: 0.5,
        waveFrequency: 1.1,
        waveAmplitude: 0.5,
        waveSoftness: 0.4,
        frequencyThickness: 1.3,
        radialThickness: 0,
        emphasizeWavefront: false,
        wavefrontEmphasis: 0.7,
        wavefrontArcLength: 1,
        wavefrontCurveWidth: 1.2,
        wavefrontStyle: 'concentric_arcs',
        wavefrontMatchDotStyle: false,
        wavefrontMaxTextDist: 0,
        originX: 0.5,
        originY: 0.5,
        secondaryOriginX: 0.5,
        secondaryOriginY: 0.5,
        followMouse: false,
        linearAngle: 45,
        vectorDistortion: 0.6,
        blendBack: 0.82,
        frequencyVariation: 0,
        amplitudeVariation: 0,
        sizeRandomness: 0,
        randomSeed: 808,
        soundReactivity: 0,
        soundSensitivity: 1.2,
        soundReactionBand: 'all',
        dynamicThickness: {
          enabled: false,
          mode: 'animated',
          baseThickness: 1,
          minThickness: 0.4,
          maxThickness: 1.8,
          thicknessFrequency: 1,
          animSpeed: 1,
          phaseOffset: 0.6,
          randomness: 0,
          audioThicknessInfluence: 0
        },
        frequencyMapping: 'spatial_only'
      },
      style: {
        theme: 'minimal_noir',
        dotColor: '#0793B3',
        bgColor: '#000000',
        accentColor: '#F24A48',
        enableColorGradient: true,
        gradientColor: '#81b29a',
        vignette: false,
        uniformColorBrightness: false,
        showRadarGrid: false,
        radarGridOpacity: 0.16,
        showEmitterHandle: false,
        visualStyle: 'modular_pixel',
        extrusionDepth: 16,
        extrusionAngle: 120,
        extrusionLightIntensity: 0.7,
        constellationMaxDistance: 45,
        constellationShowLabels: false,
        showConnections: false,
        vortexTwist: 1.2,
        pixelArtScale: 16,
        editorialHeadlineOffsetX: 0,
        editorialHeadlineOffsetY: 0,
        editorialHeadlineScale: 1,
        editorialHeadlineColor: '#ffffff',
        editorialHeadlineOpacity: 1,
        editorialLayerOrder: 'behind_wave',
        enableMultiColor: true,
        multiColorPalette: ['#10b981', '#ef4444', '#06b6d4', '#f59e0b', '#8b5cf6'],
        multiColorDistribution: 'palette_list'
      }
    }
  },

  // 07 — SCATTER
  {
    id: 'scatter_hex',
    name: '07. Scatter',
    category: 'Sports',
    description: 'Chữ Anton đậm trên lưới lục giác thưa, xung pulse lệch tâm tạo cảm giác phân tán năng động.',
    compositionMode: 'full_molecule',
    defaultVisualStyle: 'dot_matrix',
    pinned: true,
    config: {
      compositionMode: 'full_molecule',
      activeVisualStyle: 'dot_matrix',
      font: {
        text: 'NEVO',
        fontFamily: 'Anton',
        fontSize: 125,
        fontWeight: 400,
        letterSpacing: 3,
        lineHeight: 0.9,
        textAlign: 'center',
        invertText: false,
        maskMode: 'text',
        maskScaleX: 3,
        maskScaleY: 3,
        maskScale: 3
      },
      grid: {
        gridType: 'hexagonal',
        density: 5,
        minRadius: 1,
        maxRadius: 6.5,
        dotShape: 'circle',
        sdfThreshold: 0.5,
        sdfSoftness: 0.8,
        hideBackgroundDots: true,
        asciiCharset: '0 1 + - * / . :',
        asciiFontSize: 14,
        asciiVariableSize: true,
        asciiDistribution: 'grid'
      },
      wave: {
        mode: 'flow',
        pattern: 'circular',
        waveType: 'pulse',
        waveSpeed: 0.95,
        waveFrequency: 1.35,
        waveAmplitude: 1,
        waveSoftness: 0.35,
        frequencyThickness: 1,
        radialThickness: 0,
        emphasizeWavefront: false,
        wavefrontEmphasis: 0.7,
        wavefrontArcLength: 1,
        wavefrontCurveWidth: 1.2,
        wavefrontStyle: 'concentric_arcs',
        wavefrontMatchDotStyle: false,
        wavefrontMaxTextDist: 0,
        originX: 0.4875185333029197,
        originY: 0.4486416903409091,
        secondaryOriginX: 0.3,
        secondaryOriginY: 0.7,
        followMouse: false,
        linearAngle: 45,
        vectorDistortion: 1.3,
        blendBack: 0.72,
        frequencyVariation: 0.5,
        amplitudeVariation: 0.6,
        sizeRandomness: 0.45,
        randomSeed: 606,
        soundReactivity: 0,
        soundSensitivity: 1,
        soundReactionBand: 'all',
        dynamicThickness: {
          enabled: false,
          mode: 'animated',
          baseThickness: 1,
          minThickness: 0.4,
          maxThickness: 1.8,
          thicknessFrequency: 1,
          animSpeed: 1,
          phaseOffset: 0.6,
          randomness: 0,
          audioThicknessInfluence: 0
        }
      },
      style: {
        theme: 'dark_radar',
        dotColor: '#00f0ff',
        bgColor: '#0a0d14',
        accentColor: '#38bdf8',
        enableColorGradient: true,
        gradientColor: '#ec4899',
        vignette: true,
        uniformColorBrightness: false,
        showRadarGrid: true,
        radarGridOpacity: 0.22,
        showEmitterHandle: true,
        visualStyle: 'dot_matrix',
        extrusionDepth: 14,
        extrusionAngle: 90,
        extrusionLightIntensity: 0.7,
        constellationMaxDistance: 50,
        constellationShowLabels: true,
        showConnections: false,
        vortexTwist: 1.2,
        pixelArtScale: 16,
        editorialHeadlineOffsetX: 0,
        editorialHeadlineOffsetY: 0,
        editorialHeadlineScale: 1,
        editorialHeadlineColor: '#ffffff',
        editorialHeadlineOpacity: 1,
        editorialLayerOrder: 'behind_wave'
      }
    }
  },

  // 08 — WEAVOMG
  {
    id: 'weavomg_stitch',
    name: '08. Weavomg',
    category: 'Culture',
    description: 'Chữ NEVO đan chỉ chữ thập (cross-stitch), bảng màu đa sắc rực rỡ trên nền đen.',
    compositionMode: 'full_molecule',
    defaultVisualStyle: 'stitch_craft',
    pinned: true,
    config: {
      compositionMode: 'full_molecule',
      activeVisualStyle: 'stitch_craft',
      font: {
        text: 'NEVO',
        fontFamily: 'Space Grotesk',
        fontSize: 125,
        fontWeight: 700,
        letterSpacing: 5,
        lineHeight: 1,
        textAlign: 'center',
        invertText: false,
        maskMode: 'text',
        maskScaleX: 3,
        maskScaleY: 3,
        maskScale: 3
      },
      grid: {
        gridType: 'square',
        density: 12,
        minRadius: 1.2,
        maxRadius: 6.5,
        dotShape: 'stitch',
        sdfThreshold: 0.48,
        sdfSoftness: 0.8,
        hideBackgroundDots: true,
        asciiCharset: '0 1 + - * / . :',
        asciiFontSize: 14,
        asciiVariableSize: true,
        asciiDistribution: 'grid',
        culturalMaterial: 'stitch',
        stitchLength: 14,
        stitchThickness: 5.2,
        stitchAngleMode: 'cross_stitch',
        stitchAngle: 46,
        stitchSoftness: 0.8,
        stitchTensionAnim: true
      },
      wave: {
        mode: 'stable',
        pattern: 'circular',
        waveType: 'sine',
        waveSpeed: 0.5,
        waveFrequency: 1,
        waveAmplitude: 0.5,
        waveSoftness: 0.4,
        frequencyThickness: 0.4,
        radialThickness: 0,
        emphasizeWavefront: false,
        wavefrontEmphasis: 0.7,
        wavefrontArcLength: 1,
        wavefrontCurveWidth: 1.2,
        wavefrontStyle: 'concentric_arcs',
        wavefrontMatchDotStyle: false,
        wavefrontMaxTextDist: 0,
        originX: 0.5,
        originY: 0.5,
        secondaryOriginX: 0.5,
        secondaryOriginY: 0.5,
        followMouse: false,
        linearAngle: 45,
        vectorDistortion: 0.6,
        blendBack: 0.82,
        frequencyVariation: 0,
        amplitudeVariation: 0,
        sizeRandomness: 0,
        randomSeed: 808,
        soundReactivity: 0,
        soundSensitivity: 1.2,
        soundReactionBand: 'all',
        dynamicThickness: {
          enabled: false,
          mode: 'animated',
          baseThickness: 1,
          minThickness: 0.4,
          maxThickness: 1.8,
          thicknessFrequency: 1,
          animSpeed: 1,
          phaseOffset: 0.6,
          randomness: 0,
          audioThicknessInfluence: 0
        },
        frequencyMapping: 'spatial_only'
      },
      style: {
        theme: 'minimal_noir',
        dotColor: '#0793B3',
        bgColor: '#000000',
        accentColor: '#F24A48',
        enableColorGradient: false,
        gradientColor: '#81b29a',
        vignette: false,
        uniformColorBrightness: false,
        showRadarGrid: false,
        radarGridOpacity: 0.16,
        showEmitterHandle: false,
        visualStyle: 'stitch_craft',
        extrusionDepth: 16,
        extrusionAngle: 120,
        extrusionLightIntensity: 0.7,
        constellationMaxDistance: 45,
        constellationShowLabels: false,
        showConnections: false,
        vortexTwist: 1.2,
        pixelArtScale: 16,
        editorialHeadlineOffsetX: 0,
        editorialHeadlineOffsetY: 0,
        editorialHeadlineScale: 1,
        editorialHeadlineColor: '#ffffff',
        editorialHeadlineOpacity: 1,
        editorialLayerOrder: 'behind_wave',
        enableMultiColor: true,
        multiColorPalette: ['#ef4444', '#f97316', '#facc15', '#10b981', '#06b6d4'],
        multiColorDistribution: 'palette_list'
      }
    }
  },

  // 09 — STATISTIC
  {
    id: 'statistic_grid',
    name: '09. Statistic',
    category: 'Technology',
    description: 'Chữ NEVO dệt chỉ chữ thập xen dòng kẻ tiếp tuyến, phối màu tím-xanh kỹ thuật.',
    compositionMode: 'full_molecule',
    defaultVisualStyle: 'stitch_craft',
    pinned: true,
    config: {
      compositionMode: 'full_molecule',
      activeVisualStyle: 'stitch_craft',
      font: {
        text: 'NEVO',
        fontFamily: 'Space Grotesk',
        fontSize: 125,
        fontWeight: 700,
        letterSpacing: 5,
        lineHeight: 1,
        textAlign: 'center',
        invertText: false,
        maskMode: 'text',
        maskScaleX: 3,
        maskScaleY: 3,
        maskScale: 3
      },
      grid: {
        gridType: 'square',
        density: 12,
        minRadius: 1.5,
        maxRadius: 6.5,
        dotShape: 'stitch',
        sdfThreshold: 0.5,
        sdfSoftness: 0.65,
        hideBackgroundDots: true,
        asciiCharset: '0 1 2 3 4 5 6 7 8 9 + - * / . : % $',
        asciiFontSize: 16,
        asciiVariableSize: true,
        asciiDistribution: 'flow',
        culturalMaterial: 'stitch',
        stitchLength: 6,
        stitchThickness: 8,
        stitchAngleMode: 'cross_stitch',
        stitchAngle: 48,
        stitchSoftness: 0.8,
        stitchTensionAnim: true,
        lineDirection: 'linear',
        lineLength: 4.25,
        lineThickness: 3.2,
        lineAngle: 60,
        customSvgDistribution: 'cycle'
      },
      wave: {
        mode: 'flow',
        pattern: 'circular',
        waveType: 'sine',
        waveSpeed: 0.7,
        waveFrequency: 1.3,
        waveAmplitude: 0.9,
        waveSoftness: 0.4,
        frequencyThickness: 0.8,
        radialThickness: 0,
        emphasizeWavefront: false,
        wavefrontEmphasis: 0.9,
        wavefrontArcLength: 1,
        wavefrontCurveWidth: 1.5,
        wavefrontStyle: 'concentric_arcs',
        wavefrontMatchDotStyle: false,
        wavefrontMaxTextDist: 0,
        originX: 0.5,
        originY: 0.5,
        secondaryOriginX: 0.5,
        secondaryOriginY: 0.5,
        followMouse: false,
        linearAngle: 60,
        vectorDistortion: 1.2,
        blendBack: 0.82,
        frequencyVariation: 0,
        amplitudeVariation: 0,
        sizeRandomness: 0,
        randomSeed: 808,
        soundReactivity: 0,
        soundSensitivity: 1.2,
        soundReactionBand: 'all',
        dynamicThickness: {
          enabled: false,
          mode: 'animated',
          baseThickness: 1,
          minThickness: 0.4,
          maxThickness: 1.8,
          thicknessFrequency: 1,
          animSpeed: 1,
          phaseOffset: 0.6,
          randomness: 0,
          audioThicknessInfluence: 0
        },
        frequencyMapping: 'combined',
        freqThicknessInfluence: 0.35,
        waveMotionAmplitude: 0.3,
        waveMotionFrequency: 2.7
      },
      style: {
        theme: 'minimal_noir',
        dotColor: '#8957ff',
        bgColor: '#000000',
        accentColor: '#94a3b8',
        enableColorGradient: true,
        gradientColor: '#478eff',
        vignette: false,
        uniformColorBrightness: false,
        showRadarGrid: false,
        radarGridOpacity: 0.16,
        showEmitterHandle: false,
        visualStyle: 'stitch_craft',
        extrusionDepth: 16,
        extrusionAngle: 120,
        extrusionLightIntensity: 0.7,
        constellationMaxDistance: 55,
        constellationShowLabels: true,
        showConnections: true,
        vortexTwist: 1.2,
        pixelArtScale: 16,
        editorialHeadlineOffsetX: -100,
        editorialHeadlineOffsetY: 120,
        editorialHeadlineScale: 1.3,
        editorialHeadlineColor: '#ffffff',
        editorialHeadlineOpacity: 1,
        editorialLayerOrder: 'behind_wave',
        enableMultiColor: false,
        multiColorPalette: ['#00f0ff', '#f43f5e', '#a855f7', '#fbbf24', '#3b82f6'],
        multiColorDistribution: 'palette_list',
        constellationClusterStrength: 0.8
      }
    }
  },

  // 10 — RADAR
  {
    id: 'radar_arc',
    name: '10. Radar',
    category: 'Technology',
    description: 'Lưới radial dạng cung tròn đồng tâm phủ mũi chỉ sashiko, ánh tím neon rực trên nền tối.',
    compositionMode: 'full_molecule',
    defaultVisualStyle: 'dot_matrix',
    pinned: true,
    config: {
      compositionMode: 'full_molecule',
      activeVisualStyle: 'dot_matrix',
      font: {
        text: 'NEVO',
        fontFamily: 'Space Grotesk',
        fontSize: 125,
        fontWeight: 700,
        letterSpacing: 5,
        lineHeight: 1,
        textAlign: 'center',
        invertText: false,
        maskMode: 'text',
        maskScaleX: 3,
        maskScaleY: 3,
        maskScale: 3
      },
      grid: {
        gridType: 'radial',
        density: 10,
        minRadius: 1,
        maxRadius: 5.8,
        dotShape: 'concentric_arc',
        sdfThreshold: 0.5,
        sdfSoftness: 0.7,
        hideBackgroundDots: true,
        asciiCharset: '0 1 2 3 4 5 6 7 8 9 + - * / . : % $',
        asciiFontSize: 16,
        asciiVariableSize: true,
        asciiDistribution: 'flow',
        culturalMaterial: 'stitch',
        stitchLength: 19,
        stitchThickness: 5.2,
        stitchAngleMode: 'diagonal_sashiko',
        stitchAngle: 46,
        stitchSoftness: 0.8,
        stitchTensionAnim: true,
        lineDirection: 'tangent'
      },
      wave: {
        mode: 'flow',
        pattern: 'circular',
        waveType: 'sine',
        waveSpeed: 0.75,
        waveFrequency: 1.3,
        waveAmplitude: 0.9,
        waveSoftness: 0.4,
        frequencyThickness: 1.3,
        radialThickness: 0,
        emphasizeWavefront: false,
        wavefrontEmphasis: 0.9,
        wavefrontArcLength: 1,
        wavefrontCurveWidth: 1.5,
        wavefrontStyle: 'concentric_arcs',
        wavefrontMatchDotStyle: false,
        wavefrontMaxTextDist: 0,
        originX: 0.5,
        originY: 0.5,
        secondaryOriginX: 0.5,
        secondaryOriginY: 0.5,
        followMouse: false,
        linearAngle: 35,
        vectorDistortion: 1.2,
        blendBack: 0.82,
        frequencyVariation: 0,
        amplitudeVariation: 0,
        sizeRandomness: 0,
        randomSeed: 808,
        soundReactivity: 0,
        soundSensitivity: 1.2,
        soundReactionBand: 'all',
        dynamicThickness: {
          enabled: false,
          mode: 'animated',
          baseThickness: 1,
          minThickness: 0.4,
          maxThickness: 1.8,
          thicknessFrequency: 1,
          animSpeed: 1,
          phaseOffset: 0.6,
          randomness: 0,
          audioThicknessInfluence: 0
        },
        frequencyMapping: 'spatial_only'
      },
      style: {
        theme: 'dark_radar',
        dotColor: '#00f0ff',
        bgColor: '#0a0d14',
        accentColor: '#38bdf8',
        enableColorGradient: true,
        gradientColor: '#81b29a',
        vignette: false,
        uniformColorBrightness: false,
        showRadarGrid: false,
        radarGridOpacity: 0.16,
        showEmitterHandle: false,
        visualStyle: 'dot_matrix',
        extrusionDepth: 16,
        extrusionAngle: 120,
        extrusionLightIntensity: 0.7,
        constellationMaxDistance: 55,
        constellationShowLabels: true,
        showConnections: true,
        vortexTwist: 1.2,
        pixelArtScale: 16,
        editorialHeadlineOffsetX: -100,
        editorialHeadlineOffsetY: 120,
        editorialHeadlineScale: 1.3,
        editorialHeadlineColor: '#ffffff',
        editorialHeadlineOpacity: 1,
        editorialLayerOrder: 'behind_wave',
        enableMultiColor: true,
        multiColorPalette: ['#ff57ca', '#ff52d1'],
        multiColorDistribution: 'palette_list',
        constellationClusterStrength: 0.8
      }
    }
  },

  // 11 — MESH NET (SVG logo mask dropped per explicit instruction — uses plain text mask instead)
  {
    id: 'mesh_net_goal',
    name: '11. Mesh Net',
    category: 'Sports',
    // Hidden from the preset strip on request; kept in the file so it can be brought back.
    hidden: true,
    description: 'Lưới dây sine 3D chuyển động phủ theo chữ "GOAL IMPACT", phong cách công nghệ xanh lá trên nền đen.',
    compositionMode: 'full_molecule',
    defaultVisualStyle: 'dot_matrix',
    pinned: true,
    config: {
      compositionMode: 'full_molecule',
      activeVisualStyle: 'dot_matrix',
      font: {
        text: 'GOAL\nIMPACT',
        fontFamily: 'Anton',
        fontSize: 150,
        fontWeight: 400,
        letterSpacing: 3,
        lineHeight: 0.9,
        textAlign: 'center',
        invertText: false,
        maskMode: 'text'
      },
      grid: {
        gridType: 'square',
        density: 10,
        minRadius: 1,
        maxRadius: 5.5,
        dotShape: 'mesh_net',
        sdfThreshold: 0.5,
        sdfSoftness: 0.8,
        hideBackgroundDots: false,
        asciiCharset: '0 1 + - * / . :',
        asciiFontSize: 14,
        asciiVariableSize: true,
        asciiDistribution: 'grid',
        meshNet: {
          meshWidth: 0.72,
          meshHeight: 0.64,
          densityX: 22,
          densityY: 12,
          lineThickness: 2,
          showNodes: true,
          nodeSize: 3.5,
          curvature: 0.15,
          perspectiveAmount: 0.2,
          displacementStrength: 1.1,
          damping: 0.35,
          lineColor: '#E8ECF5',
          nodeColor: '#FFFFFF',
          accentColor: '#39FF9E',
          lineOpacity: 0.55,
          glowIntensity: 0.8
        }
      },
      wave: {
        mode: 'flow',
        pattern: 'circular',
        waveType: 'sine',
        waveSpeed: 0.85,
        waveFrequency: 1.1,
        waveAmplitude: 1.15,
        waveSoftness: 0.45,
        frequencyThickness: 1,
        radialThickness: 0.35,
        emphasizeWavefront: false,
        wavefrontEmphasis: 0.7,
        wavefrontArcLength: 1,
        wavefrontCurveWidth: 1.2,
        wavefrontStyle: 'concentric_arcs',
        wavefrontMatchDotStyle: false,
        wavefrontMaxTextDist: 0,
        originX: 0.5,
        originY: 0.5,
        secondaryOriginX: 0.5,
        secondaryOriginY: 0.5,
        followMouse: false,
        linearAngle: 45,
        vectorDistortion: 1,
        blendBack: 0.7,
        frequencyVariation: 0,
        amplitudeVariation: 0,
        sizeRandomness: 0,
        randomSeed: 1010,
        soundReactivity: 0,
        soundSensitivity: 1.2,
        soundReactionBand: 'all',
        dynamicThickness: {
          enabled: false,
          mode: 'animated',
          baseThickness: 1,
          minThickness: 0.4,
          maxThickness: 1.8,
          thicknessFrequency: 1,
          animSpeed: 1,
          phaseOffset: 0.6,
          randomness: 0,
          audioThicknessInfluence: 0
        }
      },
      style: {
        theme: 'blueprint_cyan',
        dotColor: '#E8ECF5',
        bgColor: '#05070C',
        accentColor: '#39FF9E',
        enableColorGradient: false,
        gradientColor: '#7dd3fc',
        vignette: true,
        uniformColorBrightness: false,
        showRadarGrid: false,
        radarGridOpacity: 0.18,
        showEmitterHandle: false,
        visualStyle: 'dot_matrix',
        extrusionDepth: 16,
        extrusionAngle: 120,
        extrusionLightIntensity: 0.7,
        constellationMaxDistance: 50,
        constellationShowLabels: true,
        showConnections: false,
        vortexTwist: 1.2,
        pixelArtScale: 16,
        editorialHeadlineOffsetX: 0,
        editorialHeadlineOffsetY: 0,
        editorialHeadlineScale: 1,
        editorialHeadlineColor: '#ffffff',
        editorialHeadlineOpacity: 1,
        editorialLayerOrder: 'behind_wave'
      }
    }
  },

  // 12 — WEAVING (no text mask — pure generative ripple field)
  {
    id: 'weaving_bamboo',
    name: '12. Weaving',
    category: 'Culture',
    description: 'Preset gợi cảm giác nan tre đan.',
    compositionMode: 'full_molecule',
    defaultVisualStyle: 'stitch_craft',
    pinned: true,
    config: {
      compositionMode: 'full_molecule',
      activeVisualStyle: 'stitch_craft',
      font: {
        text: '',
        fontFamily: 'Space Grotesk',
        fontSize: 140,
        fontWeight: 700,
        letterSpacing: 4,
        lineHeight: 0.95,
        textAlign: 'center',
        invertText: false,
        maskMode: 'text'
      },
      grid: {
        gridType: 'square',
        density: 12,
        minRadius: 1.5,
        maxRadius: 6.5,
        dotShape: 'stitch',
        sdfThreshold: 0.5,
        sdfSoftness: 0.2,
        hideBackgroundDots: false,
        asciiCharset: '0 1 + - * / . :',
        asciiFontSize: 14,
        asciiVariableSize: true,
        asciiDistribution: 'grid',
        stitchLength: 29,
        stitchThickness: 3.2,
        stitchAngleMode: 'alternating_weave',
        stitchAngle: 58,
        stitchSoftness: 0.25,
        stitchTensionAnim: true,
        culturalMaterial: 'woven',
        customSvgDistribution: 'random'
      },
      wave: {
        mode: 'stable',
        pattern: 'circular',
        waveType: 'sine',
        waveSpeed: 1.75,
        waveFrequency: 0.85,
        waveAmplitude: 0,
        waveSoftness: 0.4,
        frequencyThickness: 1.3,
        radialThickness: -0.8,
        emphasizeWavefront: false,
        wavefrontEmphasis: 0.85,
        wavefrontArcLength: 1,
        wavefrontCurveWidth: 1.2,
        wavefrontStyle: 'concentric_arcs',
        wavefrontMatchDotStyle: false,
        wavefrontMaxTextDist: 0,
        originX: 0.5,
        originY: 0.5,
        secondaryOriginX: 0.3,
        secondaryOriginY: 0.7,
        followMouse: false,
        linearAngle: 45,
        vectorDistortion: 1.4,
        blendBack: 0.8,
        frequencyVariation: 0,
        amplitudeVariation: 0,
        sizeRandomness: 0,
        randomSeed: 42,
        soundReactivity: 0,
        soundSensitivity: 1.2,
        soundReactionBand: 'all',
        dynamicThickness: {
          enabled: false,
          mode: 'animated',
          baseThickness: 1,
          minThickness: 0.4,
          maxThickness: 1.8,
          thicknessFrequency: 1,
          animSpeed: 1,
          phaseOffset: 0.6,
          randomness: 0,
          audioThicknessInfluence: 0
        },
        intervalVariation: 0,
        frequencyMapping: 'combined',
        freqThicknessInfluence: 0.4,
        waveMotionAmplitude: 0.32,
        waveMotionFrequency: 0.9,
        waveMotionPhaseOffset: 2.3,
        waveMotionSpeed: 3.5,
        waveMotionVariation: 0
      },
      style: {
        theme: 'cyber_freq',
        dotColor: '#fff82e',
        bgColor: '#18021e',
        accentColor: '#a855f7',
        enableColorGradient: true,
        gradientColor: '#ffe14d',
        vignette: true,
        uniformColorBrightness: false,
        showRadarGrid: true,
        radarGridOpacity: 0.2,
        showEmitterHandle: false,
        visualStyle: 'stitch_craft',
        extrusionDepth: 12,
        extrusionAngle: 120,
        extrusionLightIntensity: 0.7,
        constellationMaxDistance: 50,
        constellationShowLabels: true,
        showConnections: false,
        vortexTwist: 1.8,
        pixelArtScale: 18,
        editorialHeadlineOffsetX: 0,
        editorialHeadlineOffsetY: 0,
        editorialHeadlineScale: 1,
        editorialHeadlineColor: '#ffffff',
        editorialHeadlineOpacity: 1,
        editorialLayerOrder: 'behind_wave',
        enableMultiColor: false,
        multiColorPalette: ['#10b981', '#ef4444', '#06b6d4', '#f59e0b', '#8b5cf6'],
        multiColorDistribution: 'palette_list'
      }
    }
  },

  // 13 — MIXER (no text mask — pure generative ripple field)
  {
    id: 'mixer_ripple',
    name: '13. Mixer',
    category: 'Children',
    description: 'Preset Trẻ em vui tươi với hình khối bo tròn, độ dày biến đổi và chuyển động lan tỏa theo ripple sine wave.',
    compositionMode: 'full_molecule',
    defaultVisualStyle: 'kinetic_vortex',
    pinned: true,
    config: {
      compositionMode: 'full_molecule',
      activeVisualStyle: 'kinetic_vortex',
      font: {
        text: '',
        fontFamily: 'Syne',
        fontSize: 140,
        fontWeight: 800,
        letterSpacing: 4,
        lineHeight: 0.92,
        textAlign: 'center',
        invertText: false,
        maskMode: 'text'
      },
      grid: {
        gridType: 'square',
        density: 18,
        minRadius: 2,
        maxRadius: 8,
        dotShape: 'wave_ripple',
        sdfThreshold: 0.5,
        sdfSoftness: 0.75,
        hideBackgroundDots: false,
        asciiCharset: '0 1 + - * / . :',
        asciiFontSize: 14,
        asciiVariableSize: true,
        asciiDistribution: 'grid',
        lineLength: 4.5,
        lineThickness: 2.2
      },
      wave: {
        mode: 'flow',
        pattern: 'circular',
        waveType: 'sine',
        waveSpeed: 0.6,
        waveFrequency: 0.45,
        waveAmplitude: 1,
        waveSoftness: 0.4,
        frequencyThickness: 1.45,
        radialThickness: -1,
        emphasizeWavefront: false,
        wavefrontEmphasis: 0.7,
        wavefrontArcLength: 1,
        wavefrontCurveWidth: 1.2,
        wavefrontStyle: 'concentric_arcs',
        wavefrontMatchDotStyle: false,
        wavefrontMaxTextDist: 0,
        originX: 0.5,
        originY: 0.5,
        secondaryOriginX: 0.3,
        secondaryOriginY: 0.7,
        followMouse: false,
        linearAngle: 45,
        vectorDistortion: 1,
        blendBack: 0.7,
        frequencyVariation: 0,
        amplitudeVariation: 0,
        sizeRandomness: 0,
        randomSeed: 505,
        soundReactivity: 0,
        soundSensitivity: 1.2,
        soundReactionBand: 'all',
        dynamicThickness: {
          enabled: false,
          mode: 'animated',
          baseThickness: 1,
          minThickness: 0.4,
          maxThickness: 1.8,
          thicknessFrequency: 1,
          animSpeed: 1,
          phaseOffset: 0.6,
          randomness: 0,
          audioThicknessInfluence: 0
        }
      },
      style: {
        theme: 'dark_radar',
        dotColor: '#ffffff',
        bgColor: '#000000',
        accentColor: '#38bdf8',
        enableColorGradient: true,
        gradientColor: '#94dbff',
        vignette: true,
        uniformColorBrightness: false,
        showRadarGrid: false,
        radarGridOpacity: 0.14,
        showEmitterHandle: false,
        visualStyle: 'kinetic_vortex',
        extrusionDepth: 16,
        extrusionAngle: 120,
        extrusionLightIntensity: 0.7,
        constellationMaxDistance: 50,
        constellationShowLabels: true,
        showConnections: false,
        vortexTwist: 1.2,
        pixelArtScale: 16,
        editorialHeadlineOffsetX: 0,
        editorialHeadlineOffsetY: 0,
        editorialHeadlineScale: 1,
        editorialHeadlineColor: '#ffffff',
        editorialHeadlineOpacity: 1,
        editorialLayerOrder: 'behind_wave',
        enableMultiColor: true,
        multiColorPalette: ['#ffffff', '#cbd5e1', '#94a3b8', '#64748b', '#38bdf8'],
        multiColorDistribution: 'palette_list'
      }
    }
  },

  // 14 — DOCUMENTARY
  {
    id: 'documentary_blocks',
    name: '14. Documentary',
    category: 'Entertainment',
    description: 'Chữ MEVO khối 2.5D đùn nổi (extruded block) trên nền sáng kiểu biên tập báo chí, điểm nhấn ticker đa sắc và các icon lấp lánh.',
    compositionMode: 'full_molecule',
    defaultVisualStyle: 'dot_matrix',
    pinned: true,
    config: {
      compositionMode: 'full_molecule',
      activeVisualStyle: 'dot_matrix',
      font: {
        text: 'MEVO',
        fontFamily: 'Press Start 2P',
        fontSize: 269,
        fontWeight: 400,
        letterSpacing: 2,
        lineHeight: 1.05,
        textAlign: 'center',
        invertText: false,
        maskMode: 'text',
        maskScaleY: 0.75,
        maskScaleX: 0.75,
        maskScale: 0.75
      },
      grid: {
        gridType: 'square',
        density: 9,
        minRadius: 1,
        maxRadius: 5.5,
        dotShape: 'extruded_block',
        sdfThreshold: 0.5,
        sdfSoftness: 0.8,
        hideBackgroundDots: false,
        asciiCharset: '0 1 + - * / . :',
        asciiFontSize: 14,
        asciiVariableSize: true,
        asciiDistribution: 'grid',
        typographyBox: {
          words: [
            'FG▼132.99',
            'GJHL▲59.41',
            'KNHF▲55.23',
            'ZCFG▼41.20',
            'WEWR▼67.90',
            'LOMP▲12.56',
            'QECT▲88.03',
            'RTII▼155.78',
            'XPLR▲23.11',
            'VNTK▼77.65',
            'HDRO▲9.42',
            'BLTZ▼142.30',
            'OMEGA▲301.05',
            'KRXP▼18.77',
            'DYNM▲64.20',
            'FUSE▼36.84'
          ],
          colorPalette: ['#7429ff', '#44db29', '#6385ca', '#5c5c5c', '#b67aff'],
          fontFamily: 'Press Start 2P',
          fontSize: 20,
          boxHeight: 40,
          horizontalPadding: 8,
          marginX: 36,
          marginY: 6,
          cornerRadius: 28,
          cornerRadiusMode: 'random',
          cornerRadiusMin: 0,
          cornerRadiusMax: 0,
          filledRatio: 1,
          strokeColor: '#ffffff',
          textColor: '#00FF6A',
          textColorMode: 'palette',
          strokeWidth: 0,
          baseOpacity: 0.82,
          minOpacity: 0,
          maxOpacity: 0.9,
          opacityInfluence: 0.92,
          opacitySoftness: 1,
          invertOpacity: false,
          ledBackdrop: false,
          ledBackdropColor: '#0b3d24',
          ledBackdropOpacity: 0.55,
          ledBackdropSpacing: 16,
          ledBackdropDotSize: 1.6
        },
        customSvgDistribution: 'cycle',
        customSvgLayers: [
          {
            id: 'layer_star',
            name: '4-Point Star',
            svgXml:
              '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5Z"/></svg>',
            recolorMode: 'theme',
            scale: 1,
            rotationOffset: 0,
            opacity: 1,
            enabled: true
          },
          {
            id: 'layer_cross',
            name: 'Crosshair Plus',
            svgXml:
              '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M11 0h2v9h9v2h-9v9h-2v-9H2v-2h9V0z"/></svg>',
            recolorMode: 'custom',
            customColor: '#00F0FF',
            scale: 0.8,
            rotationOffset: 45,
            opacity: 0.85,
            enabled: true
          },
          {
            id: 'layer_diamond',
            name: 'Diamond Sparkle',
            svgXml:
              '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M12 2L22 12L12 22L2 12Z"/></svg>',
            recolorMode: 'theme',
            scale: 1.1,
            rotationOffset: 0,
            opacity: 0.9,
            enabled: false
          }
        ]
      },
      wave: {
        mode: 'flow',
        pattern: 'circular',
        waveType: 'sine',
        waveSpeed: 1.65,
        waveFrequency: 0.2,
        waveAmplitude: 1.35,
        waveSoftness: 0.5,
        frequencyThickness: 1,
        radialThickness: 0,
        emphasizeWavefront: false,
        wavefrontEmphasis: 0.7,
        wavefrontArcLength: 1,
        wavefrontCurveWidth: 1.2,
        wavefrontStyle: 'concentric_arcs',
        wavefrontMatchDotStyle: false,
        wavefrontMaxTextDist: 0,
        originX: 0.5,
        originY: 0.5,
        secondaryOriginX: 0.5,
        secondaryOriginY: 0.5,
        followMouse: false,
        linearAngle: 45,
        vectorDistortion: 0.8,
        blendBack: 0.8,
        frequencyVariation: 0,
        amplitudeVariation: 0,
        sizeRandomness: 0,
        randomSeed: 2024,
        soundReactivity: 0,
        soundSensitivity: 1.2,
        soundReactionBand: 'all',
        dynamicThickness: {
          enabled: false,
          mode: 'animated',
          baseThickness: 1,
          minThickness: 0.4,
          maxThickness: 1.8,
          thicknessFrequency: 1,
          animSpeed: 1,
          phaseOffset: 0.6,
          randomness: 0,
          audioThicknessInfluence: 0
        }
      },
      style: {
        theme: 'swiss_editorial',
        dotColor: '#0f172a',
        bgColor: '#f8fafc',
        accentColor: '#dc2626',
        enableColorGradient: false,
        gradientColor: '#00F0FF',
        vignette: true,
        uniformColorBrightness: false,
        showRadarGrid: false,
        radarGridOpacity: 0.12,
        showEmitterHandle: false,
        visualStyle: 'dot_matrix',
        extrusionDepth: 16,
        extrusionAngle: 120,
        extrusionLightIntensity: 0.7,
        constellationMaxDistance: 50,
        constellationShowLabels: true,
        showConnections: false,
        vortexTwist: 1.2,
        pixelArtScale: 16,
        editorialHeadlineOffsetX: 0,
        editorialHeadlineOffsetY: 0,
        editorialHeadlineScale: 1,
        editorialHeadlineColor: '#ffffff',
        editorialHeadlineOpacity: 1,
        editorialLayerOrder: 'behind_wave',
        enableMultiColor: false,
        multiColorPalette: ['#10b981', '#ef4444', '#06b6d4', '#f59e0b', '#8b5cf6'],
        multiColorDistribution: 'palette_list'
      }
    }
  }
];

// Logo-SVG starter set — the first-load default look (BASE_DEFAULT_STATE: default-assets.svg mask,
// wave_ripple material) plus material/color variants in the brand palette (#170522 / #9F75FF /
// #39BAFF / #7CE4FF / #ECECEC). Shown first in the PresetStrip; everything else sits under "Mở rộng".
// No frequency/amplitude/size jitter, so the ripple stays clean.
const logoPreset = (
  id: string,
  name: string,
  description: string,
  overrides: { grid?: Partial<RenderState['grid']>; wave?: Partial<RenderState['wave']>; style?: Partial<RenderState['style']> } = {}
): Preset => ({
  id,
  name,
  category: 'Technology',
  description,
  compositionMode: 'full_molecule',
  defaultVisualStyle: 'dot_matrix',
  featured: true,
  config: {
    compositionMode: 'full_molecule',
    activeVisualStyle: 'dot_matrix',
    font: { ...BASE_DEFAULT_STATE.font },
    grid: { ...BASE_DEFAULT_STATE.grid, ...overrides.grid },
    wave: { ...BASE_DEFAULT_STATE.wave, ...overrides.wave },
    style: { ...BASE_DEFAULT_STATE.style, ...overrides.style }
  }
});

const LOGO_PRESETS: Preset[] = [
  logoPreset('logo_ripple', 'Logo · Ripple', 'Look mặc định khi mở app — logo SVG với chất liệu wave ripple xanh cyan.'),
  logoPreset('logo_violet', 'Logo · Violet', 'Logo SVG chấm tròn lưới lục giác, tím brand trên nền tím đậm.', {
    grid: { gridType: 'hexagonal', dotShape: 'circle', density: 9, minRadius: 0.8, maxRadius: 4.5 },
    style: { dotColor: '#9F75FF', bgColor: '#170522', accentColor: '#9F75FF', gradientColor: '#7CE4FF' }
  }),
  logoPreset('logo_pixel', 'Logo · Pixel', 'Logo SVG dạng pixel vuông, xanh brand chuyển sang cyan, sóng dạng bậc.', {
    grid: { dotShape: 'square', density: 9, minRadius: 0.8, maxRadius: 4.5 },
    wave: { waveType: 'square', waveFrequency: 1.0 },
    style: { dotColor: '#39BAFF', bgColor: '#170522', accentColor: '#39BAFF', gradientColor: '#7CE4FF' }
  }),
  logoPreset('logo_ring', 'Logo · Ring Light', 'Logo SVG chấm vòng (ring) tím đậm trên nền sáng, điểm nhấn tím brand.', {
    grid: { dotShape: 'ring', density: 10, minRadius: 1.2, maxRadius: 5.5 },
    style: { dotColor: '#170522', bgColor: '#ECECEC', accentColor: '#9F75FF', gradientColor: '#9F75FF', vignette: false, uniformColorBrightness: true }
  })
];

// Logo-SVG versions of curated presets: same material/wave/colors as the source preset, but masked to
// the default logo instead of its NEVO text, with the per-wave jitter zeroed so the ripple stays clean.
const logoFromPreset = (
  sourceId: string,
  id: string,
  name: string,
  description: string,
  gridOverrides: Partial<RenderState['grid']> = {}
): Preset => {
  const source = CURATED_PRESETS.find((p) => p.id === sourceId)!;
  return {
    ...logoPreset(id, name, description),
    category: source.category,
    compositionMode: source.compositionMode,
    defaultVisualStyle: source.defaultVisualStyle,
    config: {
      ...source.config,
      font: { ...BASE_DEFAULT_STATE.font },
      // Background dots hidden so the logo silhouette reads (sources like ASCII/Finance fill the frame).
      grid: { ...source.config.grid, hideBackgroundDots: true, ...gridOverrides },
      wave: { ...source.config.wave, frequencyVariation: 0, amplitudeVariation: 0, sizeRandomness: 0 }
    }
  };
};

LOGO_PRESETS.push(
  (() => {
    const p = logoFromPreset('ascii_scan', 'logo_ascii', 'Logo · ASCII', 'Logo SVG dựng bằng ký tự ASCII trắng trên nền đen, chất liệu của preset ASCII.');
    // Stable ripple like the other logo presets (the source's flow/vector distortion pushes glyphs off
    // the grid and breaks the arcs), and no constellation labels floating over the characters.
    p.config.wave = { ...p.config.wave!, mode: 'stable' };
    p.config.style = { ...p.config.style!, showConnections: false, constellationShowLabels: false };
    return p;
  })(),
  // Finance's ticker boxes are sized for big NEVO letters — shrunk so they fit the logo's thin arcs.
  logoFromPreset('finance_ticker', 'logo_finance', 'Logo · Finance', 'Logo SVG bằng các ô chữ ticker kiểu bảng tài chính, chất liệu của preset Finance.', {
    typographyBox: {
      ...CURATED_PRESETS.find((p) => p.id === 'finance_ticker')!.config.grid!.typographyBox!,
      fontSize: 8,
      boxHeight: 18,
      horizontalPadding: 5,
      marginX: 4
    }
  }),
  logoFromPreset('statistic_grid', 'logo_statistic', 'Logo · Statistic', 'Logo SVG bằng chất liệu stitch tím, chất liệu của preset Statistic.'),
  logoFromPreset('science_ring', 'logo_science', 'Logo · Science', 'Logo SVG bằng chấm vòng hồng trên nền đen, chất liệu của preset Science.'),
  logoFromPreset('radar_arc', 'logo_radar', 'Logo · Radar', 'Logo SVG bằng các cung đồng tâm kiểu radar, chất liệu của preset Radar.'),
  logoFromPreset('weavomg_stitch', 'logo_weavomg', 'Logo · Weavomg', 'Logo SVG bằng mũi đan xanh, chất liệu của preset Weavomg.')
);

export const PRESETS: Preset[] = [...LOGO_PRESETS, ...CURATED_PRESETS, ...LEGACY_KINETIC_PRESETS];

/**
 * Creates a clean, reproducible RenderState from a selected Preset without leftover dirty properties
 */
export function applyPresetToState(presetOrId: Preset | string, currentState?: RenderState): RenderState {
  const preset = typeof presetOrId === 'string'
    ? PRESETS.find((p) => p.id === presetOrId) || PRESETS[0]
    : presetOrId;

  const base = JSON.parse(JSON.stringify(BASE_DEFAULT_STATE)) as RenderState;

  // Preserve the user's custom text across a preset switch — but only when the new preset doesn't
  // specify its own text at all (font.text === undefined). A preset that explicitly sets font.text
  // to '' (e.g. a pure generative pattern with no letterform mask by design, like Weaving/Mixer)
  // must have that empty value respected, not silently replaced by whatever text was previously on
  // screen — '' is a deliberate "no text" choice, not "unset".
  const textToUse =
    preset.config.font?.text !== undefined ? preset.config.font.text : currentState?.font?.text || base.font.text;

  const merged: RenderState = {
    ...base,
    activePresetId: preset.id,
    // "Hiện màu nền" is a user/output choice, not a preset look — keep it across preset switches.
    transparentBg: currentState?.transparentBg ?? false,
    compositionMode: preset.config.compositionMode || preset.compositionMode || 'full_molecule',
    activeVisualStyle: preset.config.activeVisualStyle || preset.defaultVisualStyle || 'dot_matrix',
    font: {
      ...base.font,
      ...preset.config.font,
      text: textToUse,
      // Uploaded SVG-as-text-mask logo is a cross-cutting user asset, not a preset-owned visual
      // default — no preset currently bakes in its own maskSvgXml, so carry the user's upload (and
      // the maskMode that activates it) forward across preset switches instead of discarding it.
      // Excludes the app's own first-load default logo (maskSvgName === 'default-assets.svg') —
      // that one is BASE_DEFAULT_STATE's own visual, not something the user uploaded, so picking any
      // preset should replace it with that preset's own text/shape mask like normal, not carry it
      // forward forever just because it happens to be active when the page first loads.
      ...(preset.config.font?.maskSvgXml === undefined &&
      currentState?.font?.maskMode === 'svg_mask' &&
      currentState?.font?.maskSvgXml &&
      currentState?.font?.maskSvgName !== 'default-assets.svg'
        ? {
            maskMode: currentState.font.maskMode,
            maskSvgDataUrl: currentState.font.maskSvgDataUrl,
            maskSvgXml: currentState.font.maskSvgXml,
            maskSvgName: currentState.font.maskSvgName,
            maskScale: currentState.font.maskScale,
            maskScaleX: currentState.font.maskScaleX,
            maskScaleY: currentState.font.maskScaleY
          }
        : {})
    },
    grid: {
      ...base.grid,
      ...preset.config.grid,
      // Uploaded SVG dot-shape logo(s) — same cross-cutting-asset reasoning as the text mask above.
      // The preset's own dotShape still takes effect (a preset switch legitimately changes which
      // shape renders by default), but the uploaded asset itself is preserved and instantly
      // reusable via the SVG panel's ENABLE SVG toggle rather than requiring a re-upload.
      ...(preset.config.grid?.customSvgLayers === undefined && currentState?.grid?.customSvgLayers
        ? {
            customSvgDataUrl: currentState.grid.customSvgDataUrl,
            customSvgXml: currentState.grid.customSvgXml,
            customSvgName: currentState.grid.customSvgName,
            customSvgLayers: currentState.grid.customSvgLayers,
            customSvgDistribution: currentState.grid.customSvgDistribution
          }
        : {})
    },
    wave: {
      ...base.wave,
      ...preset.config.wave,
      // Dynamic Visual Thickness is a cross-cutting session setting (like Audio Reactivity below),
      // not a preset-owned visual default — no preset currently bakes in its own
      // `config.wave.dynamicThickness`, so the user's current setting carries forward across preset
      // switches instead of silently resetting, while still defaulting to disabled on first load.
      dynamicThickness: preset.config.wave?.dynamicThickness
        ? { ...(base.wave.dynamicThickness as NonNullable<RenderState['wave']['dynamicThickness']>), ...preset.config.wave.dynamicThickness }
        : currentState?.wave?.dynamicThickness || base.wave.dynamicThickness,
      // Radial 3D's own uploaded SVG shape (a separate asset slot from the 2D grid's above, since
      // it's a dedicated rendering engine) is likewise a cross-cutting user asset.
      radial3D: preset.config.wave?.radial3D
        ? { ...(base.wave.radial3D || {}), ...preset.config.wave.radial3D }
        : currentState?.wave?.radial3D || base.wave.radial3D
    },
    style: {
      ...base.style,
      ...preset.config.style
    },
    // Text Layer B (Original Text / KV Layout): use the preset's own baked-in default if it defines
    // one (e.g. Breaking Signal's modular text cascade), otherwise the neutral disabled default.
    // NOTE: deliberately does NOT carry the previous preset's kvLayout/showEffectText forward — a
    // preset's own opinionated defaults (like Breaking Signal's) must never bleed into a different
    // preset selected afterward, which a "carry the user's layer forward" merge would otherwise do.
    kvLayout: preset.config.kvLayout
      ? { ...(base.kvLayout as NonNullable<RenderState['kvLayout']>), ...preset.config.kvLayout }
      : base.kvLayout,
    showEffectText: preset.config.showEffectText ?? base.showEffectText,
    // Audio Reactivity is a cross-cutting session setting (like previewQuality), not a preset-owned
    // visual default — no preset currently bakes in its own `config.audio`, so carrying the user's
    // current audio session forward across preset switches is safe and avoids interrupting playback
    // or duplicating analysis loops (item 12) while still resetting to the disabled default on first load.
    audio: preset.config.audio
      ? { ...(base.audio as RenderState['audio']), ...preset.config.audio }
      : currentState?.audio || base.audio,
    isPlaying: true,
    time: 0,
    previewQuality: 'auto', // quality picker removed from the toolbar — always adaptive
    audioActive: currentState?.audioActive || false
  };

  return merged;
}
