import CalendarMonthIcon from '@mui/icons-material/CalendarMonthRounded';
import CreditCardIcon from '@mui/icons-material/CreditCardRounded';
import SubscriptionsIcon from '@mui/icons-material/AutorenewRounded';
import {
  Box,
  Card,
  CardContent,
  LinearProgress,
  Stack,
  Typography,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { EmptyState } from '@/components/common/EmptyState';
import { MoneyDisplay } from '@/components/common/MoneyDisplay';
import { PageHeader } from '@/components/common/PageHeader';
import { SectionLabel } from '@/components/common/SectionLabel';
import { StatusBadge } from '@/components/common/StatusBadge';
import { tokens } from '@/theme/theme';
import { mockPaymentMethods, mockProducts, mockSubscriptions } from '@/mocks/fixtures';

function formatMonthLong(iso: string): string {
  return new Date(iso).toLocaleDateString('es-AR', { day: 'numeric', month: 'long' });
}

function getNextPaymentDate(sub: (typeof mockSubscriptions)[number]): string {
  const start = new Date(sub.startedAt ?? sub.createdAt);
  const monthsToAdd = 1;
  start.setMonth(start.getMonth() + monthsToAdd);
  return start.toISOString();
}

export function SubscriptionsPage() {
  const navigate = useNavigate();
  const subscriptions = mockSubscriptions;

  return (
    <Stack spacing={5}>
      <PageHeader
        eyebrow="Plan activo"
        title="Mis suscripciones"
        subtitle="Cobros activos, próximas cuotas y planes ya finalizados."
      />

      {subscriptions.length === 0 ? (
        <EmptyState
          icon={<SubscriptionsIcon />}
          eyebrow="Sin suscripciones"
          title="Todavía no tenés cuotas activas"
          description="Cuando aceptes una oferta de PayLess, los pagos van a aparecer acá."
          action={{ label: 'Ver productos', onClick: () => navigate('/productos') }}
        />
      ) : (
        <Stack spacing={3}>
          {subscriptions.map((sub, idx) => {
            const product = mockProducts.find((p) => p.id === sub.productId);
            const paymentMethod = mockPaymentMethods.find((pm) => pm.id === sub.paymentMethodId);
            const paid = sub.status === 'completed' ? sub.totalInstallments : 1;
            const remaining = sub.totalInstallments - paid;
            const progress = (paid / sub.totalInstallments) * 100;

            return (
              <Card
                key={sub.id}
                sx={{
                  animation: `float-up 500ms cubic-bezier(0.2, 0.8, 0.2, 1) ${idx * 80}ms backwards`,
                  transition: 'all 220ms',
                  '&:hover': { borderColor: 'primary.main' },
                }}
              >
                <CardContent sx={{ p: { xs: 3, md: 4 } }}>
                  <Stack
                    direction={{ xs: 'column', md: 'row' }}
                    spacing={4}
                    alignItems={{ md: 'flex-start' }}
                  >
                    <Stack spacing={2.5} sx={{ flex: 1, minWidth: 0 }}>
                      <Stack direction="row" alignItems="center" spacing={1.5} flexWrap="wrap">
                        <StatusBadge status={sub.status} />
                        <Typography variant="caption" color="text.secondary">
                          Iniciada el {formatMonthLong(sub.startedAt ?? sub.createdAt)}
                        </Typography>
                      </Stack>

                      <Typography variant="h5">{product?.title ?? 'Producto'}</Typography>

                      <Box>
                        <Stack direction="row" justifyContent="space-between" mb={1.25}>
                          <Typography variant="body2" color="text.secondary">
                            <Box component="span" sx={{ color: 'text.primary', fontWeight: 600 }}>
                              {paid}
                            </Box>{' '}
                            de {sub.totalInstallments} cuotas pagas
                          </Typography>
                          <Typography variant="body2" sx={{ fontFamily: tokens.fonts.mono, color: 'text.secondary' }}>
                            {progress.toFixed(0)}%
                          </Typography>
                        </Stack>
                        <LinearProgress
                          variant="determinate"
                          value={progress}
                          sx={{
                            height: 6,
                            borderRadius: 3,
                            bgcolor: tokens.colors.canvas,
                            '& .MuiLinearProgress-bar': {
                              borderRadius: 3,
                              bgcolor: sub.status === 'completed' ? 'success.main' : 'primary.main',
                            },
                          }}
                        />
                      </Box>

                      <Stack
                        direction="row"
                        spacing={3}
                        divider={
                          <Box sx={{ width: 1, bgcolor: tokens.colors.hairline, alignSelf: 'stretch' }} />
                        }
                        flexWrap="wrap"
                      >
                        {sub.status !== 'completed' && (
                          <Stack direction="row" spacing={1.25} alignItems="center">
                            <CalendarMonthIcon sx={{ fontSize: 18, color: 'text.secondary' }} />
                            <Box>
                              <Typography variant="caption" color="text.secondary">
                                Próxima cuota
                              </Typography>
                              <Typography sx={{ fontWeight: 500, fontSize: '0.875rem' }}>
                                {formatMonthLong(getNextPaymentDate(sub))}
                              </Typography>
                            </Box>
                          </Stack>
                        )}
                        {paymentMethod && (
                          <Stack direction="row" spacing={1.25} alignItems="center">
                            <CreditCardIcon sx={{ fontSize: 18, color: 'text.secondary' }} />
                            <Box>
                              <Typography variant="caption" color="text.secondary">
                                Tarjeta
                              </Typography>
                              <Typography sx={{ fontWeight: 500, fontSize: '0.875rem' }}>
                                {paymentMethod.cardBrand} ····{paymentMethod.cardLast4}
                              </Typography>
                            </Box>
                          </Stack>
                        )}
                      </Stack>
                    </Stack>

                    <Stack
                      spacing={2.5}
                      sx={{
                        minWidth: { md: 220 },
                        pt: { md: 0.5 },
                      }}
                    >
                      <Box>
                        <Typography variant="overline" color="text.secondary">
                          Cuota mensual
                        </Typography>
                        <MoneyDisplay amount={sub.installmentAmount} size="md" />
                      </Box>
                      <Box>
                        <SectionLabel label="Total del plan" />
                        <Typography
                          mt={1}
                          sx={{
                            fontFamily: tokens.fonts.mono,
                            fontSize: '0.9375rem',
                            color: 'text.secondary',
                          }}
                        >
                          ${sub.totalAmount.toLocaleString('es-AR')}
                        </Typography>
                      </Box>
                      {sub.status !== 'completed' && (
                        <Typography variant="caption" color="text.secondary">
                          Restan {remaining} cuotas
                        </Typography>
                      )}
                    </Stack>
                  </Stack>
                </CardContent>
              </Card>
            );
          })}
        </Stack>
      )}
    </Stack>
  );
}
