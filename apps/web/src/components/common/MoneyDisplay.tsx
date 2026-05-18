import { Box, Typography } from '@mui/material';
import { tokens } from '@/theme/theme';

interface Props {
  amount: number;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  tone?: 'ink' | 'money' | 'muted' | 'danger' | 'paper';
  prefix?: string;
  suffix?: string;
  decimals?: number;
}

const SIZE_MAP = {
  sm: { num: '1.125rem', cur: '0.6875rem' },
  md: { num: '1.75rem', cur: '0.75rem' },
  lg: { num: '3rem', cur: '0.875rem' },
  xl: { num: '4.5rem', cur: '1rem' },
};

const TONE_MAP = {
  ink: tokens.colors.ink,
  money: tokens.colors.money,
  muted: tokens.colors.muted,
  danger: tokens.colors.coral,
  paper: tokens.colors.canvas,
};

const formatNumber = (n: number, decimals = 0) =>
  new Intl.NumberFormat('es-AR', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(Math.abs(n));

export function MoneyDisplay({
  amount,
  size = 'md',
  tone = 'ink',
  prefix,
  suffix,
  decimals = 0,
}: Props) {
  const sizes = SIZE_MAP[size];
  const color = TONE_MAP[tone];
  const isNegative = amount < 0;

  return (
    <Box
      display="inline-flex"
      alignItems="baseline"
      sx={{ color, fontFamily: tokens.fonts.serif, lineHeight: 1 }}
    >
      {prefix && (
        <Typography component="span" sx={{ fontSize: sizes.cur, mr: 0.5, fontFamily: tokens.fonts.sans, fontWeight: 500, opacity: 0.6 }}>
          {prefix}
        </Typography>
      )}
      <Typography
        component="span"
        sx={{
          fontSize: sizes.cur,
          mr: 0.625,
          fontFamily: tokens.fonts.sans,
          fontWeight: 500,
          opacity: 0.55,
          letterSpacing: '0.04em',
          textTransform: 'uppercase',
        }}
      >
        {isNegative ? '−' : ''}ARS
      </Typography>
      <Typography
        component="span"
        sx={{
          fontFamily: tokens.fonts.serif,
          fontSize: sizes.num,
          fontWeight: 400,
          letterSpacing: '-0.04em',
          lineHeight: 0.9,
        }}
      >
        {formatNumber(amount, decimals)}
      </Typography>
      {suffix && (
        <Typography component="span" sx={{ fontSize: sizes.cur, ml: 0.75, fontFamily: tokens.fonts.sans, fontWeight: 500, opacity: 0.6 }}>
          {suffix}
        </Typography>
      )}
    </Box>
  );
}
