import { createTheme, alpha } from '@mui/material/styles';

declare module '@mui/material/styles' {
  interface Palette {
    brand: Palette['primary'];
    ink: Palette['primary'];
  }
  interface PaletteOptions {
    brand?: PaletteOptions['primary'];
    ink?: PaletteOptions['primary'];
  }

  interface TypographyVariants {
    display: React.CSSProperties;
    mono: React.CSSProperties;
  }
  interface TypographyVariantsOptions {
    display?: React.CSSProperties;
    mono?: React.CSSProperties;
  }
}

declare module '@mui/material/Typography' {
  interface TypographyPropsVariantOverrides {
    display: true;
    mono: true;
  }
}

const SERIF = '"Instrument Serif", Georgia, serif';
const SANS = '"Geist", -apple-system, BlinkMacSystemFont, sans-serif';
const MONO = '"Geist Mono", "JetBrains Mono", monospace';

const INK = '#0A0A0A';
const INK_2 = '#262626';
const MUTED = '#525252';
const MUTED_2 = '#737373';
const PAPER = '#FFFFFF';
const CANVAS = '#FAFAF7';
const HAIRLINE = '#E5E5E0';
const MONEY = '#064E3B';
const MONEY_LIGHT = '#10B981';
const MONEY_DARK = '#022C22';
const GOLD = '#B45309';
const GOLD_LIGHT = '#F59E0B';
const CORAL = '#DC2626';

export const theme = createTheme({
  cssVariables: true,
  palette: {
    mode: 'light',
    primary: {
      main: MONEY,
      light: MONEY_LIGHT,
      dark: MONEY_DARK,
      contrastText: CANVAS,
    },
    secondary: {
      main: GOLD,
      light: GOLD_LIGHT,
      dark: '#78350F',
      contrastText: CANVAS,
    },
    brand: {
      main: MONEY,
      light: MONEY_LIGHT,
      dark: MONEY_DARK,
      contrastText: CANVAS,
    },
    ink: {
      main: INK,
      light: INK_2,
      dark: '#000000',
      contrastText: CANVAS,
    },
    background: {
      default: CANVAS,
      paper: PAPER,
    },
    text: {
      primary: INK,
      secondary: MUTED,
      disabled: MUTED_2,
    },
    divider: HAIRLINE,
    error: { main: CORAL, light: '#FCA5A5', dark: '#991B1B' },
    warning: { main: GOLD_LIGHT, light: '#FCD34D', dark: '#92400E' },
    info: { main: '#0369A1', light: '#38BDF8', dark: '#0C4A6E' },
    success: { main: MONEY_LIGHT, light: '#6EE7B7', dark: MONEY },
  },
  shape: {
    borderRadius: 14,
  },
  typography: {
    fontFamily: SANS,
    h1: {
      fontFamily: SERIF,
      fontWeight: 400,
      fontSize: 'clamp(2.5rem, 6vw, 5rem)',
      letterSpacing: '-0.04em',
      lineHeight: 0.95,
    },
    h2: {
      fontFamily: SERIF,
      fontWeight: 400,
      fontSize: 'clamp(2rem, 4.5vw, 3.5rem)',
      letterSpacing: '-0.035em',
      lineHeight: 1,
    },
    h3: {
      fontFamily: SERIF,
      fontWeight: 400,
      fontSize: '2.25rem',
      letterSpacing: '-0.025em',
      lineHeight: 1.05,
    },
    h4: {
      fontFamily: SANS,
      fontWeight: 600,
      fontSize: '1.625rem',
      letterSpacing: '-0.02em',
      lineHeight: 1.15,
    },
    h5: {
      fontFamily: SANS,
      fontWeight: 600,
      fontSize: '1.25rem',
      letterSpacing: '-0.01em',
      lineHeight: 1.2,
    },
    h6: {
      fontFamily: SANS,
      fontWeight: 600,
      fontSize: '1.0625rem',
      letterSpacing: '-0.005em',
    },
    subtitle1: { fontWeight: 500, letterSpacing: '-0.005em' },
    subtitle2: {
      fontWeight: 500,
      letterSpacing: '0.06em',
      textTransform: 'uppercase',
      fontSize: '0.75rem',
      color: MUTED,
    },
    body1: { fontSize: '1rem', lineHeight: 1.55 },
    body2: { fontSize: '0.9375rem', lineHeight: 1.5 },
    caption: { fontSize: '0.75rem', letterSpacing: '0.02em' },
    overline: {
      fontWeight: 500,
      fontSize: '0.6875rem',
      letterSpacing: '0.18em',
      textTransform: 'uppercase',
    },
    button: { textTransform: 'none', fontWeight: 600, letterSpacing: '-0.005em' },
    display: {
      fontFamily: SERIF,
      fontWeight: 400,
      fontSize: 'clamp(3rem, 9vw, 7rem)',
      letterSpacing: '-0.05em',
      lineHeight: 0.92,
    },
    mono: {
      fontFamily: MONO,
      fontFeatureSettings: '"tnum" 1, "ss01" 1',
    },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        '@keyframes pulse-dot': {
          '0%, 100%': { opacity: 1, transform: 'scale(1)' },
          '50%': { opacity: 0.6, transform: 'scale(0.85)' },
        },
        '@keyframes shimmer': {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        '@keyframes float-up': {
          '0%': { opacity: 0, transform: 'translateY(8px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
      },
    },
    MuiButton: {
      defaultProps: { disableElevation: true, disableRipple: false },
      styleOverrides: {
        root: {
          borderRadius: 999,
          paddingInline: 22,
          paddingBlock: 10,
          fontWeight: 600,
          transition: 'transform 200ms cubic-bezier(0.2, 0.8, 0.2, 1), box-shadow 200ms',
          '&:hover': { transform: 'translateY(-1px)' },
          '&:active': { transform: 'translateY(0)' },
        },
        sizeLarge: { paddingInline: 28, paddingBlock: 13, fontSize: '1rem' },
        sizeSmall: { paddingInline: 14, paddingBlock: 6 },
        containedPrimary: {
          background: MONEY,
          color: CANVAS,
          boxShadow: `inset 0 1px 0 ${alpha('#fff', 0.12)}, 0 1px 2px ${alpha(MONEY_DARK, 0.4)}`,
          '&:hover': {
            background: MONEY_DARK,
            boxShadow: `inset 0 1px 0 ${alpha('#fff', 0.15)}, 0 6px 16px -4px ${alpha(MONEY, 0.5)}`,
            transform: 'translateY(-1px)',
          },
        },
        outlinedPrimary: {
          borderColor: HAIRLINE,
          color: INK,
          '&:hover': { borderColor: INK, background: alpha(INK, 0.04) },
        },
        textPrimary: { color: INK, '&:hover': { background: alpha(INK, 0.04) } },
      },
    },
    MuiTextField: { defaultProps: { fullWidth: true, variant: 'outlined' } },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          background: PAPER,
          transition: 'box-shadow 180ms ease',
          '& fieldset': { borderColor: HAIRLINE },
          '&:hover fieldset': { borderColor: '#A3A3A3' },
          '&.Mui-focused fieldset': { borderColor: INK, borderWidth: 1.5 },
          '&.Mui-focused': { boxShadow: `0 0 0 4px ${alpha(MONEY, 0.08)}` },
        },
        input: { padding: '14px 16px', fontSize: '0.9375rem' },
      },
    },
    MuiInputLabel: {
      styleOverrides: {
        root: {
          fontSize: '0.9375rem',
          color: MUTED,
          '&.Mui-focused': { color: INK },
        },
      },
    },
    MuiPaper: {
      defaultProps: { elevation: 0 },
      styleOverrides: { root: { backgroundImage: 'none' } },
    },
    MuiCard: {
      defaultProps: { elevation: 0 },
      styleOverrides: {
        root: {
          border: `1px solid ${HAIRLINE}`,
          borderRadius: 18,
          background: PAPER,
          transition: 'border-color 200ms, transform 200ms cubic-bezier(0.2, 0.8, 0.2, 1), box-shadow 200ms',
        },
      },
    },
    MuiCardContent: { styleOverrides: { root: { '&:last-child': { paddingBottom: 24 } } } },
    MuiChip: {
      styleOverrides: {
        root: {
          fontWeight: 500,
          borderRadius: 999,
          paddingInline: 4,
          height: 26,
          fontSize: '0.75rem',
          letterSpacing: '0.01em',
        },
        outlined: { borderColor: HAIRLINE, background: CANVAS },
      },
    },
    MuiDivider: { styleOverrides: { root: { borderColor: HAIRLINE } } },
    MuiTableCell: {
      styleOverrides: {
        root: { borderColor: HAIRLINE, fontSize: '0.875rem' },
        head: {
          fontWeight: 500,
          color: MUTED,
          textTransform: 'uppercase',
          letterSpacing: '0.08em',
          fontSize: '0.6875rem',
          background: CANVAS,
        },
      },
    },
    MuiAlert: {
      styleOverrides: {
        root: { borderRadius: 12, border: `1px solid ${HAIRLINE}`, alignItems: 'center' },
        standardInfo: { background: alpha(MONEY, 0.04), color: INK, borderColor: alpha(MONEY, 0.15) },
        outlinedInfo: { borderColor: alpha(MONEY, 0.2) },
      },
    },
    MuiAppBar: {
      defaultProps: { elevation: 0, color: 'transparent' },
      styleOverrides: {
        root: {
          background: alpha(CANVAS, 0.85),
          backdropFilter: 'saturate(180%) blur(20px)',
          WebkitBackdropFilter: 'saturate(180%) blur(20px)',
          borderBottom: `1px solid ${HAIRLINE}`,
        },
      },
    },
    MuiTooltip: {
      styleOverrides: {
        tooltip: {
          background: INK,
          color: CANVAS,
          fontSize: '0.75rem',
          padding: '6px 10px',
          borderRadius: 8,
        },
        arrow: { color: INK },
      },
    },
    MuiSwitch: {
      styleOverrides: {
        root: { padding: 8 },
        switchBase: {
          '&.Mui-checked': {
            '& + .MuiSwitch-track': { backgroundColor: MONEY, opacity: 1 },
          },
        },
        thumb: { boxShadow: 'none', width: 16, height: 16 },
        track: { borderRadius: 999, background: '#D4D4D4', opacity: 1 },
      },
    },
  },
});

export const tokens = {
  fonts: { serif: SERIF, sans: SANS, mono: MONO },
  colors: {
    ink: INK,
    inkSoft: INK_2,
    muted: MUTED,
    mutedSoft: MUTED_2,
    paper: PAPER,
    canvas: CANVAS,
    hairline: HAIRLINE,
    money: MONEY,
    moneyLight: MONEY_LIGHT,
    moneyDark: MONEY_DARK,
    gold: GOLD,
    goldLight: GOLD_LIGHT,
    coral: CORAL,
  },
};
