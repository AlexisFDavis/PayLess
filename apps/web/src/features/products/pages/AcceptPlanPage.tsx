import CheckIcon from '@mui/icons-material/CheckRounded';
import CreditCardIcon from '@mui/icons-material/CreditCardRounded';
import LockIcon from '@mui/icons-material/LockRounded';
import ShieldIcon from '@mui/icons-material/ShieldOutlined';
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Stack,
  Typography,
} from '@mui/material';
import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { MoneyDisplay } from '@/components/common/MoneyDisplay';
import { PageHeader } from '@/components/common/PageHeader';
import { SectionLabel } from '@/components/common/SectionLabel';
import { tokens } from '@/theme/theme';
import { mockAppraisals, mockPaymentMethods, mockProducts } from '@/mocks/fixtures';

export function AcceptPlanPage() {
  const { productId } = useParams<{ productId: string }>();
  const navigate = useNavigate();
  const product = mockProducts.find((p) => p.id === productId);
  const appraisal = product ? mockAppraisals.find((a) => a.productId === product.id) : undefined;

  const [selectedPlanIdx, setSelectedPlanIdx] = useState(1);
  const [selectedCardId, setSelectedCardId] = useState(mockPaymentMethods[0]?.id ?? '');
  const [confirming, setConfirming] = useState(false);

  if (!product || !appraisal) {
    return (
      <Stack spacing={3}>
        <Typography variant="h4">Oferta no disponible</Typography>
        <Button variant="outlined" onClick={() => navigate('/productos')}>
          Volver
        </Button>
      </Stack>
    );
  }

  const selectedPlan = appraisal.plans[selectedPlanIdx];

  const handleConfirm = () => {
    setConfirming(true);
    setTimeout(() => navigate('/suscripciones'), 1600);
  };

  return (
    <Stack spacing={5}>
      <PageHeader
        eyebrow="Último paso"
        title="Confirmá tu plan"
        subtitle={product.title}
      />

      <Stack direction={{ xs: 'column', lg: 'row' }} spacing={4}>
        <Stack spacing={4} sx={{ flex: 1, minWidth: 0 }}>
          <Card>
            <CardContent sx={{ p: { xs: 3, md: 4 } }}>
              <SectionLabel number="01" label="Plan de cuotas" />
              <Typography variant="h4" mt={2} mb={3}>
                Elegí cómo querés pagar
              </Typography>
              <Stack spacing={2}>
                {appraisal.plans.map((plan, idx) => {
                  const selected = idx === selectedPlanIdx;
                  return (
                    <Box
                      key={plan.installments}
                      onClick={() => setSelectedPlanIdx(idx)}
                      sx={{
                        p: 2.5,
                        border: '1.5px solid',
                        borderColor: selected ? 'primary.main' : tokens.colors.hairline,
                        borderRadius: 2.5,
                        bgcolor: selected ? `${tokens.colors.money}08` : 'background.paper',
                        cursor: 'pointer',
                        transition: 'all 180ms',
                        '&:hover': { borderColor: 'primary.main' },
                      }}
                    >
                      <Stack direction="row" alignItems="center" spacing={2}>
                        <Box
                          sx={{
                            width: 22,
                            height: 22,
                            borderRadius: '50%',
                            border: '2px solid',
                            borderColor: selected ? 'primary.main' : tokens.colors.hairline,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: 'primary.contrastText',
                            bgcolor: selected ? 'primary.main' : 'transparent',
                            transition: 'all 180ms',
                          }}
                        >
                          {selected && <CheckIcon sx={{ fontSize: 14 }} />}
                        </Box>
                        <Stack
                          direction={{ xs: 'column', sm: 'row' }}
                          spacing={2}
                          alignItems={{ sm: 'center' }}
                          flex={1}
                          justifyContent="space-between"
                        >
                          <Box>
                            <Typography sx={{ fontWeight: 600, fontSize: '1.0625rem' }}>
                              {plan.installments} cuotas de {' '}
                              <Box component="span" sx={{ fontFamily: tokens.fonts.mono }}>
                                ${plan.installmentAmount.toLocaleString('es-AR')}
                              </Box>
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              Total: ${plan.totalAmount.toLocaleString('es-AR')}
                            </Typography>
                          </Box>
                          {idx === 1 && (
                            <Box
                              sx={{
                                px: 1.5,
                                py: 0.5,
                                borderRadius: 999,
                                bgcolor: 'secondary.main',
                                color: 'secondary.contrastText',
                                fontSize: '0.6875rem',
                                fontWeight: 600,
                                letterSpacing: '0.04em',
                                textTransform: 'uppercase',
                              }}
                            >
                              Recomendado
                            </Box>
                          )}
                        </Stack>
                      </Stack>
                    </Box>
                  );
                })}
              </Stack>
            </CardContent>
          </Card>

          <Card>
            <CardContent sx={{ p: { xs: 3, md: 4 } }}>
              <SectionLabel number="02" label="Método de pago" />
              <Typography variant="h4" mt={2} mb={3}>
                Con qué tarjeta cobramos
              </Typography>

              <Stack spacing={2}>
                {mockPaymentMethods.map((card) => {
                  const selected = card.id === selectedCardId;
                  return (
                    <Box
                      key={card.id}
                      onClick={() => setSelectedCardId(card.id)}
                      sx={{
                        p: 2.5,
                        border: '1.5px solid',
                        borderColor: selected ? 'primary.main' : tokens.colors.hairline,
                        borderRadius: 2.5,
                        bgcolor: selected ? `${tokens.colors.money}08` : 'background.paper',
                        cursor: 'pointer',
                        transition: 'all 180ms',
                        '&:hover': { borderColor: 'primary.main' },
                      }}
                    >
                      <Stack direction="row" alignItems="center" spacing={2}>
                        <Box
                          sx={{
                            width: 22,
                            height: 22,
                            borderRadius: '50%',
                            border: '2px solid',
                            borderColor: selected ? 'primary.main' : tokens.colors.hairline,
                            bgcolor: selected ? 'primary.main' : 'transparent',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: 'primary.contrastText',
                          }}
                        >
                          {selected && <CheckIcon sx={{ fontSize: 14 }} />}
                        </Box>
                        <CreditCardIcon sx={{ color: 'text.secondary' }} />
                        <Box flex={1}>
                          <Typography sx={{ fontWeight: 500 }}>
                            {card.cardBrand} ····{' '}
                            <Box component="span" sx={{ fontFamily: tokens.fonts.mono }}>
                              {card.cardLast4}
                            </Box>
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            Vence {String(card.expirationMonth).padStart(2, '0')}/{card.expirationYear}
                          </Typography>
                        </Box>
                      </Stack>
                    </Box>
                  );
                })}

                <Button variant="outlined" startIcon={<CreditCardIcon fontSize="small" />}>
                  Agregar nueva tarjeta
                </Button>
              </Stack>
            </CardContent>
          </Card>
        </Stack>

        <Box sx={{ width: { lg: 360 }, flexShrink: 0 }}>
          <Box
            sx={{
              p: 3.5,
              borderRadius: 3,
              bgcolor: 'primary.dark',
              color: 'primary.contrastText',
              position: 'sticky',
              top: 92,
            }}
          >
            <Typography variant="overline" sx={{ color: tokens.colors.goldLight }}>
              Resumen
            </Typography>

            <Stack spacing={2.5} mt={2}>
              <Box>
                <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                  Primera cuota hoy
                </Typography>
                {selectedPlan && <MoneyDisplay amount={selectedPlan.installmentAmount} size="lg" tone="paper" />}
              </Box>

              <Box sx={{ height: 1, bgcolor: 'rgba(255,255,255,0.1)' }} />

              <Stack direction="row" justifyContent="space-between">
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                  Plan elegido
                </Typography>
                <Typography variant="body2">{selectedPlan?.installments} cuotas</Typography>
              </Stack>
              <Stack direction="row" justifyContent="space-between">
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                  Total a pagar
                </Typography>
                <Typography variant="body2" sx={{ fontFamily: tokens.fonts.mono }}>
                  ${selectedPlan?.totalAmount.toLocaleString('es-AR')}
                </Typography>
              </Stack>
              <Stack direction="row" justifyContent="space-between">
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                  Cobros restantes
                </Typography>
                <Typography variant="body2">{(selectedPlan?.installments ?? 1) - 1} mensuales</Typography>
              </Stack>

              <Button
                fullWidth
                variant="contained"
                size="large"
                onClick={handleConfirm}
                disabled={confirming}
                sx={{
                  bgcolor: tokens.colors.canvas,
                  color: 'primary.dark',
                  '&:hover': { bgcolor: '#FFFFFF' },
                  mt: 1,
                }}
              >
                {confirming ? 'Procesando…' : 'Confirmar y pagar primera cuota'}
              </Button>

              {confirming && (
                <Alert
                  severity="info"
                  sx={{ bgcolor: 'rgba(255,255,255,0.08)', color: tokens.colors.canvas, border: 'none' }}
                >
                  Conectando con MercadoPago…
                </Alert>
              )}

              <Stack direction="row" spacing={1.5} alignItems="center" mt={2}>
                <ShieldIcon sx={{ fontSize: 18, color: tokens.colors.goldLight }} />
                <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                  Tus datos están protegidos por MercadoPago. PayLess nunca ve los números de tu tarjeta.
                </Typography>
              </Stack>
              <Stack direction="row" spacing={1.5} alignItems="center">
                <LockIcon sx={{ fontSize: 18, color: tokens.colors.goldLight }} />
                <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                  Podés cancelar la suscripción cuando quieras (sin reembolso de cuotas ya pagas).
                </Typography>
              </Stack>
            </Stack>
          </Box>
        </Box>
      </Stack>
    </Stack>
  );
}
