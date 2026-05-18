import { Box, Chip } from '@mui/material';
import { alpha } from '@mui/material/styles';
import type { ProductStatus, SubscriptionStatus, PaymentStatus } from '@payless/shared';

type AnyStatus = ProductStatus | SubscriptionStatus | PaymentStatus;

type Tone = 'neutral' | 'pending' | 'active' | 'success' | 'warning' | 'danger';

const STATUS_MAP: Record<AnyStatus, { label: string; tone: Tone }> = {
  pending_appraisal: { label: 'En tasación', tone: 'pending' },
  appraised: { label: 'Oferta lista', tone: 'active' },
  accepted: { label: 'Aceptada', tone: 'active' },
  purchased: { label: 'Comprado', tone: 'active' },
  in_transit: { label: 'En camino', tone: 'active' },
  delivered: { label: 'Entregado', tone: 'success' },
  completed: { label: 'Completada', tone: 'success' },
  rejected: { label: 'Rechazado', tone: 'danger' },
  cancelled: { label: 'Cancelado', tone: 'neutral' },
  pending: { label: 'Pendiente', tone: 'pending' },
  active: { label: 'Activa', tone: 'active' },
  past_due: { label: 'Pago atrasado', tone: 'warning' },
  suspended: { label: 'Suspendida', tone: 'danger' },
  success: { label: 'Cobrada', tone: 'success' },
  failed: { label: 'Falló', tone: 'danger' },
  retrying: { label: 'Reintentando', tone: 'warning' },
};

const TONE_COLORS: Record<Tone, { bg: string; fg: string; dot: string; pulse: boolean }> = {
  neutral: { bg: '#F5F5F0', fg: '#525252', dot: '#A3A3A3', pulse: false },
  pending: { bg: alpha('#F59E0B', 0.1), fg: '#92400E', dot: '#F59E0B', pulse: true },
  active: { bg: alpha('#064E3B', 0.08), fg: '#064E3B', dot: '#10B981', pulse: true },
  success: { bg: alpha('#10B981', 0.12), fg: '#064E3B', dot: '#10B981', pulse: false },
  warning: { bg: alpha('#DC2626', 0.08), fg: '#991B1B', dot: '#DC2626', pulse: true },
  danger: { bg: alpha('#DC2626', 0.1), fg: '#991B1B', dot: '#DC2626', pulse: false },
};

interface Props {
  status: AnyStatus;
  size?: 'small' | 'medium';
}

export function StatusBadge({ status, size = 'small' }: Props) {
  const cfg = STATUS_MAP[status];
  const colors = TONE_COLORS[cfg.tone];

  return (
    <Chip
      size={size}
      label={
        <Box display="inline-flex" alignItems="center" gap={0.875}>
          <Box
            sx={{
              width: 6,
              height: 6,
              borderRadius: '50%',
              bgcolor: colors.dot,
              animation: colors.pulse ? 'pulse-dot 1.6s ease-in-out infinite' : 'none',
            }}
          />
          {cfg.label}
        </Box>
      }
      sx={{
        bgcolor: colors.bg,
        color: colors.fg,
        border: 'none',
        fontWeight: 500,
        fontSize: '0.75rem',
      }}
    />
  );
}
