import ArrowBackIcon from '@mui/icons-material/ArrowBackRounded';
import OpenInNewIcon from '@mui/icons-material/OpenInNewRounded';
import {
  Box,
  Button,
  Card,
  CardContent,
  Fade,
  IconButton,
  Stack,
  Typography,
} from '@mui/material';
import { useMemo } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { MoneyDisplay } from '@/components/common/MoneyDisplay';
import { SectionLabel } from '@/components/common/SectionLabel';
import { StatusBadge } from '@/components/common/StatusBadge';
import { tokens } from '@/theme/theme';
import { mockAppraisals, mockProducts } from '@/mocks/fixtures';

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('es-AR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

const TIMELINE = [
  { key: 'pending_appraisal', label: 'Subido', description: 'Esperando tasación' },
  { key: 'appraised', label: 'Tasado', description: 'Oferta lista' },
  { key: 'accepted', label: 'Aceptado', description: 'Plan firmado' },
  { key: 'purchased', label: 'Comprado', description: 'En manos del vendedor' },
  { key: 'in_transit', label: 'En camino', description: 'Hacia tu casa' },
  { key: 'delivered', label: 'Entregado', description: 'Producto en casa' },
  { key: 'completed', label: 'Completado', description: 'Cuotas pagas' },
];

export function ProductDetailPage() {
  const { productId } = useParams<{ productId: string }>();
  const navigate = useNavigate();

  const product = useMemo(() => mockProducts.find((p) => p.id === productId), [productId]);
  const appraisal = useMemo(
    () => (productId ? mockAppraisals.find((a) => a.productId === productId) : undefined),
    [productId],
  );

  if (!product) {
    return (
      <Stack spacing={3}>
        <Typography variant="h4">Producto no encontrado</Typography>
        <Button variant="outlined" onClick={() => navigate('/productos')} sx={{ alignSelf: 'flex-start' }}>
          Volver a productos
        </Button>
      </Stack>
    );
  }

  const currentStepIdx = TIMELINE.findIndex((s) => s.key === product.status);

  return (
    <Stack spacing={5}>
      <Stack direction="row" alignItems="flex-start" spacing={2}>
        <IconButton
          onClick={() => navigate('/productos')}
          sx={{
            border: `1px solid ${tokens.colors.hairline}`,
            mt: 1,
            transition: 'all 180ms',
            '&:hover': { borderColor: 'primary.main', transform: 'translateX(-2px)' },
          }}
        >
          <ArrowBackIcon fontSize="small" />
        </IconButton>

        <Stack spacing={2} sx={{ flex: 1, minWidth: 0 }}>
          <Stack direction="row" alignItems="center" spacing={2} flexWrap="wrap">
            <StatusBadge status={product.status} />
            <Typography variant="caption" color="text.secondary">
              Subido {formatDate(product.createdAt)}
            </Typography>
          </Stack>

          <Typography variant="h2" sx={{ maxWidth: 760 }}>
            {product.title}
          </Typography>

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
              fontSize: '0.8125rem',
              '&:hover': { background: 'transparent', color: 'primary.main' },
            }}
          >
            Ver en la página original
          </Button>
        </Stack>
      </Stack>

      <Stack direction={{ xs: 'column', lg: 'row' }} spacing={4}>
        <Stack spacing={4} sx={{ flex: 1, minWidth: 0 }}>
          {product.description && (
            <Card>
              <CardContent sx={{ p: { xs: 3, md: 4 } }}>
                <SectionLabel number="01" label="Descripción" />
                <Typography mt={2}>{product.description}</Typography>

                {product.estimatedPrice && (
                  <Stack
                    direction="row"
                    spacing={4}
                    mt={3}
                    pt={3}
                    sx={{ borderTop: `1px solid ${tokens.colors.hairline}` }}
                  >
                    <Stack>
                      <Typography variant="overline" color="text.secondary">
                        Precio estimado
                      </Typography>
                      <MoneyDisplay amount={product.estimatedPrice} size="md" />
                    </Stack>
                  </Stack>
                )}
              </CardContent>
            </Card>
          )}

          {appraisal && product.status === 'appraised' && (
            <Card>
              <CardContent sx={{ p: { xs: 3, md: 4 } }}>
                <Stack direction="row" justifyContent="space-between" alignItems="center" mb={3}>
                  <SectionLabel number="02" label="Tu oferta" />
                  <Typography variant="caption" color="text.secondary">
                    Válida hasta el {formatDate(new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString())}
                  </Typography>
                </Stack>

                <Typography variant="h3" sx={{ mb: 1 }}>
                  Elegí tu plan
                </Typography>
                <Typography color="text.secondary" mb={4}>
                  3 opciones de cuotas. Todas más baratas que el vendedor original.
                </Typography>

                <Stack spacing={2}>
                  {appraisal.plans.map((plan, i) => (
                    <Fade in timeout={400 + i * 150} key={plan.installments}>
                      <Box
                        sx={{
                          p: 3,
                          border: `1px solid ${tokens.colors.hairline}`,
                          borderRadius: 2.5,
                          transition: 'all 200ms',
                          cursor: 'pointer',
                          '&:hover': {
                            borderColor: 'primary.main',
                            transform: 'translateY(-1px)',
                            boxShadow: `0 12px 32px -16px ${tokens.colors.money}33`,
                          },
                        }}
                      >
                        <Stack
                          direction={{ xs: 'column', sm: 'row' }}
                          spacing={2}
                          alignItems={{ sm: 'center' }}
                          justifyContent="space-between"
                        >
                          <Stack>
                            <Typography
                              sx={{
                                fontFamily: tokens.fonts.serif,
                                fontSize: '2rem',
                                lineHeight: 1,
                                letterSpacing: '-0.03em',
                              }}
                            >
                              {plan.installments} cuotas
                            </Typography>
                            <Typography variant="caption" color="text.secondary" mt={0.5}>
                              de {' '}
                              <Box component="span" sx={{ fontFamily: tokens.fonts.mono, color: 'text.primary' }}>
                                ${plan.installmentAmount.toLocaleString('es-AR')}
                              </Box>
                              {' '}cada una
                            </Typography>
                          </Stack>
                          <Stack alignItems={{ xs: 'flex-start', sm: 'flex-end' }}>
                            <Typography variant="caption" color="text.secondary">
                              Total
                            </Typography>
                            <MoneyDisplay amount={plan.totalAmount} size="md" tone="money" />
                          </Stack>
                        </Stack>
                      </Box>
                    </Fade>
                  ))}
                </Stack>

                <Button
                  variant="contained"
                  size="large"
                  fullWidth
                  sx={{ mt: 4 }}
                  onClick={() => navigate(`/productos/${product.id}/aceptar`)}
                >
                  Aceptar y conectar tarjeta
                </Button>
              </CardContent>
            </Card>
          )}

          {product.status === 'pending_appraisal' && (
            <Card>
              <CardContent sx={{ p: { xs: 3, md: 4 }, textAlign: 'center' }}>
                <Box
                  sx={{
                    width: 56,
                    height: 56,
                    borderRadius: '50%',
                    bgcolor: tokens.colors.canvas,
                    border: `1px solid ${tokens.colors.hairline}`,
                    mx: 'auto',
                    mb: 2.5,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Box
                    sx={{
                      width: 12,
                      height: 12,
                      borderRadius: '50%',
                      bgcolor: tokens.colors.goldLight,
                      animation: 'pulse-dot 1.4s ease-in-out infinite',
                    }}
                  />
                </Box>
                <Typography variant="h4" mb={1}>
                  Estamos tasando tu producto
                </Typography>
                <Typography color="text.secondary" sx={{ maxWidth: 440, mx: 'auto' }}>
                  En menos de 24h te llega un mail con las opciones de cuotas. Te
                  notificamos en cuanto esté listo.
                </Typography>
              </CardContent>
            </Card>
          )}
        </Stack>

        <Card sx={{ width: { lg: 320 }, flexShrink: 0, alignSelf: 'flex-start' }}>
          <CardContent sx={{ p: 3 }}>
            <SectionLabel number="03" label="Estado" />
            <Stack spacing={0} mt={3}>
              {TIMELINE.map((step, i) => {
                const completed = i <= currentStepIdx;
                const current = i === currentStepIdx;
                return (
                  <Stack
                    key={step.key}
                    direction="row"
                    spacing={2}
                    sx={{
                      position: 'relative',
                      pb: i === TIMELINE.length - 1 ? 0 : 3,
                      '&::before':
                        i === TIMELINE.length - 1
                          ? {}
                          : {
                              content: '""',
                              position: 'absolute',
                              left: 9,
                              top: 24,
                              bottom: 4,
                              width: 1,
                              bgcolor: completed ? 'primary.main' : tokens.colors.hairline,
                            },
                    }}
                  >
                    <Box
                      sx={{
                        width: 18,
                        height: 18,
                        borderRadius: '50%',
                        bgcolor: completed ? 'primary.main' : 'background.paper',
                        border: '2px solid',
                        borderColor: completed ? 'primary.main' : tokens.colors.hairline,
                        flexShrink: 0,
                        mt: 0.25,
                        position: 'relative',
                        zIndex: 1,
                        boxShadow: current ? `0 0 0 4px ${tokens.colors.money}20` : 'none',
                      }}
                    />
                    <Stack>
                      <Typography
                        sx={{
                          fontWeight: current ? 600 : 500,
                          color: completed ? 'text.primary' : 'text.secondary',
                          fontSize: '0.9375rem',
                        }}
                      >
                        {step.label}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {step.description}
                      </Typography>
                    </Stack>
                  </Stack>
                );
              })}
            </Stack>
          </CardContent>
        </Card>
      </Stack>
    </Stack>
  );
}
