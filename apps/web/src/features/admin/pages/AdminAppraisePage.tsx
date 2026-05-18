import ArrowBackIcon from '@mui/icons-material/ArrowBackRounded';
import CheckIcon from '@mui/icons-material/CheckRounded';
import OpenInNewIcon from '@mui/icons-material/OpenInNewRounded';
import SendIcon from '@mui/icons-material/SendRounded';
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  IconButton,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import { useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { MoneyDisplay } from '@/components/common/MoneyDisplay';
import { PageHeader } from '@/components/common/PageHeader';
import { SectionLabel } from '@/components/common/SectionLabel';
import { StatusBadge } from '@/components/common/StatusBadge';
import { tokens } from '@/theme/theme';
import { mockAdminPendingProducts, mockProducts } from '@/mocks/fixtures';

interface PlanInput {
  installments: number;
  installmentAmount: string;
}

const DEFAULT_PLANS: PlanInput[] = [
  { installments: 3, installmentAmount: '' },
  { installments: 6, installmentAmount: '' },
  { installments: 12, installmentAmount: '' },
];

export function AdminAppraisePage() {
  const { productId } = useParams<{ productId: string }>();
  const navigate = useNavigate();

  const product = useMemo(
    () =>
      mockAdminPendingProducts.find((p) => p.id === productId) ??
      mockProducts.find((p) => p.id === productId),
    [productId],
  );

  const [basePrice, setBasePrice] = useState<string>(
    product?.estimatedPrice ? String(product.estimatedPrice) : '',
  );
  const [plans, setPlans] = useState<PlanInput[]>(DEFAULT_PLANS);
  const [notes, setNotes] = useState('');
  const [sent, setSent] = useState(false);

  if (!product) {
    return (
      <Stack spacing={3}>
        <Typography variant="h4">Producto no encontrado</Typography>
        <Button variant="outlined" onClick={() => navigate('/admin/pendientes')}>
          Volver
        </Button>
      </Stack>
    );
  }

  const baseN = Number(basePrice) || 0;

  const handlePlanChange = (idx: number, value: string) => {
    setPlans((prev) =>
      prev.map((p, i) => (i === idx ? { ...p, installmentAmount: value } : p)),
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => navigate('/admin/pendientes'), 1400);
  };

  const isValid =
    baseN > 0 && plans.every((p) => Number(p.installmentAmount) > 0);

  return (
    <Stack spacing={5}>
      <Stack direction="row" alignItems="center" spacing={2}>
        <IconButton
          onClick={() => navigate('/admin/pendientes')}
          sx={{
            border: `1px solid ${tokens.colors.hairline}`,
            transition: 'all 180ms',
            '&:hover': { borderColor: 'primary.main', transform: 'translateX(-2px)' },
          }}
        >
          <ArrowBackIcon fontSize="small" />
        </IconButton>
        <PageHeader
          eyebrow="Nueva tasación"
          title="Tasar producto"
          subtitle="Definí el precio contado y armá los planes que vas a ofrecer al cliente."
        />
      </Stack>

      <Stack direction={{ xs: 'column', lg: 'row' }} spacing={4} alignItems="flex-start">
        <Stack spacing={4} sx={{ flex: 1, minWidth: 0 }}>
          <Card>
            <CardContent sx={{ p: { xs: 3, md: 4.5 } }}>
              <Stack spacing={1.5} mb={3}>
                <StatusBadge status={product.status} />
                <Typography variant="h4">{product.title}</Typography>
                {product.description && (
                  <Typography color="text.secondary" variant="body2">
                    {product.description}
                  </Typography>
                )}
                <Button
                  href={product.sourceUrl}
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
            </CardContent>
          </Card>

          <Card>
            <CardContent sx={{ p: { xs: 3, md: 4.5 } }}>
              <Box component="form" onSubmit={handleSubmit}>
                <Stack spacing={4}>
                  <Stack spacing={2.5}>
                    <SectionLabel number="01" label="Precio contado" />
                    <Typography variant="body2" color="text.secondary">
                      Lo que te sale a vos comprar el producto al vendedor.
                    </Typography>
                    <TextField
                      label="Precio contado (ARS)"
                      type="number"
                      value={basePrice}
                      onChange={(e) => setBasePrice(e.target.value)}
                      InputProps={{
                        startAdornment: (
                          <Typography
                            sx={{
                              mr: 1,
                              color: 'text.secondary',
                              fontFamily: tokens.fonts.mono,
                              fontSize: '0.875rem',
                            }}
                          >
                            $
                          </Typography>
                        ),
                      }}
                    />
                  </Stack>

                  <Stack spacing={2.5}>
                    <SectionLabel number="02" label="Planes de cuotas" />
                    <Typography variant="body2" color="text.secondary">
                      Ingresá el monto por cuota. El total se calcula automáticamente.
                    </Typography>

                    {plans.map((plan, idx) => {
                      const installmentN = Number(plan.installmentAmount) || 0;
                      const total = installmentN * plan.installments;
                      const margin = total - baseN;
                      const marginPct = baseN > 0 ? (margin / baseN) * 100 : 0;

                      return (
                        <Box
                          key={plan.installments}
                          sx={{
                            p: 2.5,
                            border: `1.5px solid ${tokens.colors.hairline}`,
                            borderRadius: 2.5,
                            transition: 'all 180ms',
                            '&:hover': { borderColor: 'primary.main' },
                          }}
                        >
                          <Stack
                            direction={{ xs: 'column', sm: 'row' }}
                            spacing={2}
                            alignItems={{ sm: 'center' }}
                          >
                            <Box sx={{ minWidth: 90 }}>
                              <Typography
                                sx={{
                                  fontFamily: tokens.fonts.serif,
                                  fontSize: '1.75rem',
                                  lineHeight: 1,
                                  letterSpacing: '-0.03em',
                                }}
                              >
                                {plan.installments}
                              </Typography>
                              <Typography variant="caption" color="text.secondary">
                                cuotas
                              </Typography>
                            </Box>
                            <TextField
                              label="Monto por cuota"
                              type="number"
                              value={plan.installmentAmount}
                              onChange={(e) => handlePlanChange(idx, e.target.value)}
                              sx={{ flex: 1 }}
                              InputProps={{
                                startAdornment: (
                                  <Typography
                                    sx={{
                                      mr: 1,
                                      color: 'text.secondary',
                                      fontFamily: tokens.fonts.mono,
                                      fontSize: '0.875rem',
                                    }}
                                  >
                                    $
                                  </Typography>
                                ),
                              }}
                            />
                            <Stack
                              alignItems={{ xs: 'flex-start', sm: 'flex-end' }}
                              sx={{ minWidth: 130 }}
                            >
                              <Typography variant="caption" color="text.secondary">
                                Total cliente
                              </Typography>
                              <Typography
                                sx={{
                                  fontFamily: tokens.fonts.mono,
                                  fontSize: '0.9375rem',
                                  fontWeight: 500,
                                }}
                              >
                                ${total.toLocaleString('es-AR')}
                              </Typography>
                              {baseN > 0 && installmentN > 0 && (
                                <Typography
                                  variant="caption"
                                  sx={{
                                    fontFamily: tokens.fonts.mono,
                                    color: margin > 0 ? tokens.colors.money : tokens.colors.coral,
                                    fontWeight: 500,
                                  }}
                                >
                                  {margin > 0 ? '+' : ''}
                                  {marginPct.toFixed(1)}%
                                </Typography>
                              )}
                            </Stack>
                          </Stack>
                        </Box>
                      );
                    })}
                  </Stack>

                  <Stack spacing={2.5}>
                    <SectionLabel number="03" label="Notas internas" />
                    <TextField
                      label="Observaciones (no se muestran al cliente)"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      multiline
                      minRows={3}
                      placeholder="Ej: producto con stock, vendedor confiable, garantía oficial..."
                    />
                  </Stack>

                  {sent && (
                    <Alert severity="success" icon={<CheckIcon />}>
                      Tasación enviada. Al cliente le llega un mail con las opciones.
                    </Alert>
                  )}

                  <Stack direction="row" spacing={1.5} justifyContent="flex-end">
                    <Button variant="outlined" onClick={() => navigate('/admin/pendientes')}>
                      Cancelar
                    </Button>
                    <Button
                      type="submit"
                      variant="contained"
                      size="large"
                      disabled={!isValid || sent}
                      startIcon={<SendIcon fontSize="small" />}
                    >
                      {sent ? 'Enviado' : 'Enviar tasación'}
                    </Button>
                  </Stack>
                </Stack>
              </Box>
            </CardContent>
          </Card>
        </Stack>

        <Box sx={{ width: { lg: 340 }, flexShrink: 0 }}>
          <Box
            sx={{
              p: 3.5,
              borderRadius: 3,
              bgcolor: 'primary.dark',
              color: 'primary.contrastText',
              position: 'sticky',
              top: 92,
              overflow: 'hidden',
              '&::before': {
                content: '""',
                position: 'absolute',
                top: -40,
                right: -40,
                width: 160,
                height: 160,
                borderRadius: '50%',
                background: `radial-gradient(circle, ${tokens.colors.goldLight}25 0%, transparent 70%)`,
              },
            }}
          >
            <Stack spacing={3} sx={{ position: 'relative' }}>
              <Box>
                <Typography variant="overline" sx={{ color: tokens.colors.goldLight }}>
                  Resumen de margen
                </Typography>
                <Typography
                  variant="body2"
                  sx={{ color: 'rgba(255,255,255,0.7)', mt: 0.5 }}
                >
                  En vivo, mientras tasás.
                </Typography>
              </Box>

              <Box>
                <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                  Tu costo
                </Typography>
                <MoneyDisplay amount={baseN} size="md" tone="paper" />
              </Box>

              <Box sx={{ height: 1, bgcolor: 'rgba(255,255,255,0.1)' }} />

              <Stack spacing={2}>
                {plans.map((plan) => {
                  const installmentN = Number(plan.installmentAmount) || 0;
                  const total = installmentN * plan.installments;
                  const margin = total - baseN;
                  return (
                    <Stack
                      key={plan.installments}
                      direction="row"
                      justifyContent="space-between"
                      alignItems="baseline"
                    >
                      <Typography
                        variant="body2"
                        sx={{ color: 'rgba(255,255,255,0.85)' }}
                      >
                        {plan.installments} cuotas
                      </Typography>
                      <Typography
                        sx={{
                          fontFamily: tokens.fonts.mono,
                          fontSize: '0.875rem',
                          color:
                            margin > 0
                              ? tokens.colors.goldLight
                              : margin < 0
                                ? '#FCA5A5'
                                : 'rgba(255,255,255,0.5)',
                        }}
                      >
                        {baseN > 0 && installmentN > 0
                          ? `${margin > 0 ? '+' : ''}$${margin.toLocaleString('es-AR')}`
                          : '—'}
                      </Typography>
                    </Stack>
                  );
                })}
              </Stack>

              <Box sx={{ height: 1, bgcolor: 'rgba(255,255,255,0.1)' }} />

              <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                El margen no descuenta comisiones de MercadoPago ni monotributo. Para
                un cálculo financiero completo, abrí la calculadora.
              </Typography>

              <Button
                fullWidth
                variant="outlined"
                onClick={() => navigate('/admin/calculadora')}
                sx={{
                  borderColor: 'rgba(255,255,255,0.3)',
                  color: tokens.colors.canvas,
                  '&:hover': {
                    borderColor: tokens.colors.canvas,
                    bgcolor: 'rgba(255,255,255,0.06)',
                  },
                }}
              >
                Abrir calculadora
              </Button>
            </Stack>
          </Box>
        </Box>
      </Stack>
    </Stack>
  );
}
