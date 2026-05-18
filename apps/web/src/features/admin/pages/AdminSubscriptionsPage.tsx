import AutorenewIcon from '@mui/icons-material/AutorenewRounded';
import WarningIcon from '@mui/icons-material/WarningAmberRounded';
import {
  Box,
  Card,
  CardContent,
  LinearProgress,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material';
import { useMemo } from 'react';
import { EmptyState } from '@/components/common/EmptyState';
import { MoneyDisplay } from '@/components/common/MoneyDisplay';
import { PageHeader } from '@/components/common/PageHeader';
import { StatusBadge } from '@/components/common/StatusBadge';
import { tokens } from '@/theme/theme';
import { mockAdminActiveSubscriptions } from '@/mocks/fixtures';

function formatDate(iso: string | null): string {
  if (!iso) return '—';
  return new Date(iso).toLocaleDateString('es-AR', { day: 'numeric', month: 'short' });
}

export function AdminSubscriptionsPage() {
  const subs = mockAdminActiveSubscriptions;

  const stats = useMemo(() => {
    const active = subs.filter((s) => s.status === 'active').length;
    const pastDue = subs.filter((s) => s.status === 'past_due').length;
    const completed = subs.filter((s) => s.status === 'completed').length;
    const mrr = subs
      .filter((s) => s.status === 'active' || s.status === 'past_due')
      .reduce((sum, s) => sum + s.installmentAmount, 0);
    return { active, pastDue, completed, mrr };
  }, [subs]);

  return (
    <Stack spacing={5}>
      <PageHeader
        eyebrow="Cartera"
        title="Suscripciones activas"
        subtitle="Estado de cobro de cada cliente. Las suscripciones vencidas requieren tu atención."
      />

      <Stack direction={{ xs: 'column', md: 'row' }} spacing={2}>
        <StatCard
          label="Suscripciones cobrando este mes"
          value={`$${stats.mrr.toLocaleString('es-AR')}`}
          eyebrow="MRR estimado"
          mono
          highlight
        />
        <StatCard label="Cobrando al día" value={String(stats.active)} eyebrow="Activas" />
        <StatCard
          label="Necesitan atención"
          value={String(stats.pastDue)}
          eyebrow="Vencidas"
          tone={stats.pastDue > 0 ? 'warn' : 'neutral'}
        />
        <StatCard label="Cerradas este año" value={String(stats.completed)} eyebrow="Completadas" />
      </Stack>

      {stats.pastDue > 0 && (
        <Box
          sx={{
            p: 2.5,
            border: `1px solid ${tokens.colors.coral}33`,
            borderRadius: 2.5,
            bgcolor: `${tokens.colors.coral}08`,
            display: 'flex',
            alignItems: 'center',
            gap: 2,
            animation: 'float-up 500ms cubic-bezier(0.2, 0.8, 0.2, 1)',
          }}
        >
          <Box
            sx={{
              width: 36,
              height: 36,
              borderRadius: '50%',
              bgcolor: `${tokens.colors.coral}15`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: tokens.colors.coral,
              flexShrink: 0,
            }}
          >
            <WarningIcon fontSize="small" />
          </Box>
          <Box sx={{ flex: 1 }}>
            <Typography sx={{ fontWeight: 600, fontSize: '0.9375rem' }}>
              {stats.pastDue} cobro{stats.pastDue > 1 ? 's' : ''} pendiente
              {stats.pastDue > 1 ? 's' : ''} de reintento
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Contactá al cliente o verificá el estado de la tarjeta en MercadoPago.
            </Typography>
          </Box>
        </Box>
      )}

      {subs.length === 0 ? (
        <EmptyState
          icon={<AutorenewIcon />}
          eyebrow="Sin movimiento"
          title="Todavía no hay suscripciones"
          description="Las suscripciones aparecen acá apenas un cliente acepta su primera oferta."
        />
      ) : (
        <Card>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Cliente</TableCell>
                  <TableCell>Producto</TableCell>
                  <TableCell>Progreso</TableCell>
                  <TableCell align="right">Cuota</TableCell>
                  <TableCell align="right">Total</TableCell>
                  <TableCell>Próximo cobro</TableCell>
                  <TableCell>Estado</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {subs.map((s, idx) => {
                  const progress = (s.paidInstallments / s.totalInstallments) * 100;
                  return (
                    <TableRow
                      key={s.id}
                      sx={{
                        animation: `float-up 500ms cubic-bezier(0.2, 0.8, 0.2, 1) ${idx * 60}ms backwards`,
                        '&:hover': { bgcolor: tokens.colors.canvas },
                        transition: 'background 180ms',
                      }}
                    >
                      <TableCell>
                        <Stack spacing={0.25}>
                          <Typography sx={{ fontWeight: 500, fontSize: '0.9375rem' }}>
                            {s.customer}
                          </Typography>
                          <Typography
                            variant="caption"
                            color="text.secondary"
                            sx={{ fontFamily: tokens.fonts.mono }}
                          >
                            DNI {s.customerDni}
                          </Typography>
                        </Stack>
                      </TableCell>
                      <TableCell>
                        <Typography sx={{ fontSize: '0.9375rem' }}>{s.productTitle}</Typography>
                      </TableCell>
                      <TableCell sx={{ minWidth: 160 }}>
                        <Stack spacing={0.75}>
                          <Typography
                            variant="caption"
                            color="text.secondary"
                            sx={{ fontFamily: tokens.fonts.mono }}
                          >
                            {s.paidInstallments}/{s.totalInstallments}
                          </Typography>
                          <LinearProgress
                            variant="determinate"
                            value={progress}
                            sx={{
                              height: 4,
                              borderRadius: 2,
                              bgcolor: tokens.colors.canvas,
                              '& .MuiLinearProgress-bar': {
                                borderRadius: 2,
                                bgcolor:
                                  s.status === 'past_due'
                                    ? tokens.colors.coral
                                    : s.status === 'completed'
                                      ? tokens.colors.moneyLight
                                      : tokens.colors.money,
                              },
                            }}
                          />
                        </Stack>
                      </TableCell>
                      <TableCell align="right">
                        <Typography
                          sx={{
                            fontFamily: tokens.fonts.mono,
                            fontSize: '0.875rem',
                            fontWeight: 500,
                          }}
                        >
                          ${s.installmentAmount.toLocaleString('es-AR')}
                        </Typography>
                      </TableCell>
                      <TableCell align="right">
                        <Typography
                          sx={{
                            fontFamily: tokens.fonts.mono,
                            fontSize: '0.875rem',
                            color: 'text.secondary',
                          }}
                        >
                          ${s.totalAmount.toLocaleString('es-AR')}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Typography
                          sx={{
                            fontFamily: tokens.fonts.mono,
                            fontSize: '0.8125rem',
                            color: s.status === 'past_due' ? tokens.colors.coral : 'text.secondary',
                          }}
                        >
                          {formatDate(s.nextPayment)}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <StatusBadge status={s.status} />
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </TableContainer>
        </Card>
      )}
    </Stack>
  );
}

interface StatCardProps {
  label: string;
  value: string;
  eyebrow: string;
  tone?: 'neutral' | 'warn';
  mono?: boolean;
  highlight?: boolean;
}

function StatCard({ label, value, eyebrow, tone = 'neutral', mono, highlight }: StatCardProps) {
  const isWarn = tone === 'warn';
  return (
    <Card
      sx={{
        flex: 1,
        bgcolor: highlight
          ? 'primary.dark'
          : isWarn
            ? `${tokens.colors.coral}08`
            : 'background.paper',
        color: highlight ? 'primary.contrastText' : 'text.primary',
        position: 'relative',
        overflow: 'hidden',
        ...(highlight && {
          borderColor: 'transparent',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: -30,
            right: -30,
            width: 120,
            height: 120,
            borderRadius: '50%',
            background: `radial-gradient(circle, ${tokens.colors.goldLight}20 0%, transparent 70%)`,
          },
        }),
      }}
    >
      <CardContent sx={{ p: 3, position: 'relative' }}>
        <Typography
          variant="overline"
          sx={{
            color: highlight ? tokens.colors.goldLight : 'text.secondary',
          }}
        >
          {eyebrow}
        </Typography>
        {highlight ? (
          <Box mt={1}>
            <MoneyDisplay amount={Number(value.replace(/[^0-9-]/g, ''))} size="md" tone="paper" />
          </Box>
        ) : (
          <Typography
            sx={{
              fontFamily: mono ? tokens.fonts.mono : tokens.fonts.serif,
              fontSize: mono ? '1.5rem' : '2rem',
              fontWeight: mono ? 500 : 400,
              letterSpacing: '-0.02em',
              lineHeight: 1,
              mt: 1,
              color: isWarn ? tokens.colors.coral : 'text.primary',
            }}
          >
            {value}
          </Typography>
        )}
        <Typography
          variant="caption"
          sx={{
            display: 'block',
            mt: 0.5,
            color: highlight ? 'rgba(255,255,255,0.7)' : 'text.secondary',
          }}
        >
          {label}
        </Typography>
      </CardContent>
    </Card>
  );
}
