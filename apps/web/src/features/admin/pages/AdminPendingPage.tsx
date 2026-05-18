import GavelIcon from '@mui/icons-material/GavelRounded';
import OpenInNewIcon from '@mui/icons-material/OpenInNewRounded';
import ScheduleIcon from '@mui/icons-material/ScheduleRounded';
import {
  Box,
  Button,
  Card,
  CardContent,
  Stack,
  Typography,
} from '@mui/material';
import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { EmptyState } from '@/components/common/EmptyState';
import { MoneyDisplay } from '@/components/common/MoneyDisplay';
import { PageHeader } from '@/components/common/PageHeader';
import { StatusBadge } from '@/components/common/StatusBadge';
import { tokens } from '@/theme/theme';
import { mockAdminPendingProducts } from '@/mocks/fixtures';

function relativeTime(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const hours = Math.floor(diff / (1000 * 60 * 60));
  if (hours < 1) return 'hace minutos';
  if (hours < 24) return `hace ${hours}h`;
  const days = Math.floor(hours / 24);
  return `hace ${days}d`;
}

function hoursOld(iso: string): number {
  return Math.floor((Date.now() - new Date(iso).getTime()) / (1000 * 60 * 60));
}

export function AdminPendingPage() {
  const navigate = useNavigate();
  const items = mockAdminPendingProducts;

  const stats = useMemo(() => {
    const total = items.length;
    const totalEstimated = items.reduce((sum, p) => sum + (p.estimatedPrice ?? 0), 0);
    const oldest = items.reduce(
      (max, p) => Math.max(max, hoursOld(p.createdAt)),
      0,
    );
    return { total, totalEstimated, oldest };
  }, [items]);

  return (
    <Stack spacing={5}>
      <PageHeader
        eyebrow="Cola de tasación"
        title="Tasaciones pendientes"
        subtitle="Productos esperando tu tasación. Cuanto antes los respondas, más rápido convertís."
      />

      <Stack direction={{ xs: 'column', md: 'row' }} spacing={2}>
        <StatCard label="En cola" value={String(stats.total)} eyebrow="Productos" />
        <StatCard
          label="Valor estimado"
          value={`$${stats.totalEstimated.toLocaleString('es-AR')}`}
          eyebrow="Suma de precios"
          mono
        />
        <StatCard
          label="Más antiguo"
          value={`${stats.oldest}h`}
          eyebrow="Esperando"
          tone={stats.oldest > 24 ? 'warn' : 'neutral'}
          mono
        />
      </Stack>

      {items.length === 0 ? (
        <EmptyState
          icon={<GavelIcon />}
          eyebrow="Todo al día"
          title="No hay tasaciones pendientes"
          description="Cuando entren nuevos productos, aparecen acá."
        />
      ) : (
        <Stack spacing={2}>
          {items.map((p, idx) => (
            <Card
              key={p.id}
              sx={{
                animation: `float-up 500ms cubic-bezier(0.2, 0.8, 0.2, 1) ${idx * 80}ms backwards`,
                '&:hover': { borderColor: 'primary.main' },
              }}
            >
              <CardContent sx={{ p: { xs: 3, md: 4 } }}>
                <Stack
                  direction={{ xs: 'column', md: 'row' }}
                  spacing={3}
                  alignItems={{ md: 'center' }}
                  justifyContent="space-between"
                >
                  <Stack spacing={1.5} sx={{ flex: 1, minWidth: 0 }}>
                    <Stack direction="row" spacing={1.5} alignItems="center" flexWrap="wrap">
                      <StatusBadge status={p.status} />
                      <Stack direction="row" spacing={0.75} alignItems="center">
                        <ScheduleIcon sx={{ fontSize: 14, color: 'text.secondary' }} />
                        <Typography variant="caption" color="text.secondary">
                          {relativeTime(p.createdAt)}
                        </Typography>
                      </Stack>
                    </Stack>

                    <Typography variant="h5">{p.title}</Typography>

                    {p.description && (
                      <Typography variant="body2" color="text.secondary" sx={{ maxWidth: 540 }}>
                        {p.description}
                      </Typography>
                    )}

                    <Button
                      href={p.sourceUrl}
                      target="_blank"
                      rel="noopener"
                      endIcon={<OpenInNewIcon fontSize="small" />}
                      variant="text"
                      sx={{
                        alignSelf: 'flex-start',
                        p: 0,
                        color: 'text.secondary',
                        fontFamily: tokens.fonts.mono,
                        fontSize: '0.75rem',
                        '&:hover': { background: 'transparent', color: 'primary.main' },
                      }}
                    >
                      Ver en la página original
                    </Button>
                  </Stack>

                  <Stack
                    direction={{ xs: 'row', md: 'column' }}
                    spacing={2}
                    alignItems={{ xs: 'center', md: 'flex-end' }}
                    justifyContent="space-between"
                  >
                    <Box sx={{ textAlign: { md: 'right' } }}>
                      <Typography variant="overline" color="text.secondary">
                        Estimado
                      </Typography>
                      {p.estimatedPrice && <MoneyDisplay amount={p.estimatedPrice} size="md" />}
                    </Box>
                    <Button
                      variant="contained"
                      onClick={() => navigate(`/admin/tasar/${p.id}`)}
                    >
                      Tasar
                    </Button>
                  </Stack>
                </Stack>
              </CardContent>
            </Card>
          ))}
        </Stack>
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
}

function StatCard({ label, value, eyebrow, tone = 'neutral', mono }: StatCardProps) {
  const isWarn = tone === 'warn';
  return (
    <Card sx={{ flex: 1, bgcolor: isWarn ? `${tokens.colors.goldLight}10` : 'background.paper' }}>
      <CardContent sx={{ p: 3 }}>
        <Typography variant="overline" color="text.secondary">
          {eyebrow}
        </Typography>
        <Typography
          sx={{
            fontFamily: mono ? tokens.fonts.mono : tokens.fonts.serif,
            fontSize: mono ? '1.5rem' : '2rem',
            fontWeight: mono ? 500 : 400,
            letterSpacing: '-0.02em',
            lineHeight: 1,
            mt: 1,
            color: isWarn ? tokens.colors.gold : 'text.primary',
          }}
        >
          {value}
        </Typography>
        <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 0.5 }}>
          {label}
        </Typography>
      </CardContent>
    </Card>
  );
}
