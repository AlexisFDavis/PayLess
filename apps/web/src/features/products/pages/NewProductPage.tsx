import ArrowBackIcon from '@mui/icons-material/ArrowBackRounded';
import LinkIcon from '@mui/icons-material/LinkRounded';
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
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PageHeader } from '@/components/common/PageHeader';
import { SectionLabel } from '@/components/common/SectionLabel';
import { tokens } from '@/theme/theme';
import { mockAddresses } from '@/mocks/fixtures';

const TIPS = [
  'Pegá el link directo al producto en la página del vendedor.',
  'Sumá fotos si el link no tiene imágenes claras.',
  'Aclarando bien la descripción te lo tasamos más rápido.',
];

export function NewProductPage() {
  const navigate = useNavigate();
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => navigate('/productos'), 1400);
  };

  return (
    <Stack spacing={5}>
      <Stack direction="row" alignItems="center" spacing={2}>
        <IconButton
          onClick={() => navigate('/productos')}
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
          title="Subir producto"
          subtitle="Contanos qué querés financiar. Tasamos en menos de 24h."
        />
      </Stack>

      <Stack
        direction={{ xs: 'column', lg: 'row' }}
        spacing={4}
        alignItems="flex-start"
      >
        <Card sx={{ flex: 1, width: '100%' }}>
          <CardContent sx={{ p: { xs: 3, md: 4.5 } }}>
            <Box component="form" onSubmit={handleSubmit}>
              <Stack spacing={4}>
                <Stack spacing={2.5}>
                  <SectionLabel number="01" label="El producto" />
                  <TextField
                    label="Link del producto"
                    placeholder="https://articulo.mercadolibre.com.ar/..."
                    InputProps={{
                      startAdornment: (
                        <Box sx={{ display: 'flex', mr: 1, color: 'text.secondary' }}>
                          <LinkIcon fontSize="small" />
                        </Box>
                      ),
                    }}
                  />
                  <TextField label="Título o nombre del producto" placeholder="Ej: PlayStation 5 Slim 1TB" />
                  <TextField
                    label="Descripción (opcional)"
                    multiline
                    minRows={3}
                    placeholder="Aclarar color, talle, accesorios..."
                  />
                </Stack>

                <Stack spacing={2.5}>
                  <SectionLabel number="02" label="Dirección de envío" />
                  {mockAddresses.length > 0 ? (
                    mockAddresses.map((addr) => (
                      <Box
                        key={addr.id}
                        sx={{
                          p: 2.5,
                          border: '1.5px solid',
                          borderColor: 'primary.main',
                          borderRadius: 2.5,
                          bgcolor: 'background.default',
                          cursor: 'pointer',
                          transition: 'all 180ms',
                        }}
                      >
                        <Stack direction="row" justifyContent="space-between" alignItems="center">
                          <Box>
                            <Typography variant="overline" color="primary">
                              {addr.label}
                            </Typography>
                            <Typography sx={{ fontWeight: 500 }}>
                              {addr.street} {addr.number}
                              {addr.apartment ? `, ${addr.apartment}` : ''}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                              {addr.city}, {addr.province} · CP {addr.postalCode}
                            </Typography>
                          </Box>
                          <Box
                            sx={{
                              width: 18,
                              height: 18,
                              borderRadius: '50%',
                              border: '5px solid',
                              borderColor: 'primary.main',
                            }}
                          />
                        </Stack>
                      </Box>
                    ))
                  ) : (
                    <Button variant="outlined">+ Agregar dirección</Button>
                  )}
                </Stack>

                {submitted && (
                  <Alert severity="success">
                    Listo, recibimos tu producto. Te avisamos por mail cuando tengamos la tasación.
                  </Alert>
                )}

                <Stack direction="row" spacing={1.5} justifyContent="flex-end">
                  <Button variant="outlined" onClick={() => navigate('/productos')}>
                    Cancelar
                  </Button>
                  <Button type="submit" variant="contained" size="large" disabled={submitted}>
                    {submitted ? 'Enviado' : 'Enviar a tasar'}
                  </Button>
                </Stack>
              </Stack>
            </Box>
          </CardContent>
        </Card>

        <Box sx={{ width: { lg: 320 }, flexShrink: 0 }}>
          <Box
            sx={{
              p: 3.5,
              borderRadius: 3,
              bgcolor: 'primary.dark',
              color: 'primary.contrastText',
              position: 'relative',
              overflow: 'hidden',
              '&::after': {
                content: '""',
                position: 'absolute',
                top: -40,
                right: -40,
                width: 140,
                height: 140,
                borderRadius: '50%',
                background: `radial-gradient(circle, ${tokens.colors.goldLight}30 0%, transparent 70%)`,
              },
            }}
          >
            <Typography
              variant="overline"
              sx={{ color: tokens.colors.goldLight, letterSpacing: '0.2em' }}
            >
              Cómo funciona
            </Typography>
            <Stack spacing={3} mt={2.5} sx={{ position: 'relative' }}>
              {[
                'Subís el link del producto que querés.',
                'Lo tasamos y te ofrecemos planes en cuotas.',
                'Elegís uno, cargás tu tarjeta y listo.',
                'Lo compramos y te lo enviamos a tu casa.',
              ].map((tip, i) => (
                <Stack key={tip} direction="row" spacing={2} alignItems="flex-start">
                  <Box
                    sx={{
                      flexShrink: 0,
                      width: 24,
                      height: 24,
                      borderRadius: '50%',
                      bgcolor: 'rgba(255,255,255,0.1)',
                      border: '1px solid rgba(255,255,255,0.2)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontFamily: tokens.fonts.mono,
                      fontSize: '0.6875rem',
                    }}
                  >
                    {i + 1}
                  </Box>
                  <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.85)' }}>
                    {tip}
                  </Typography>
                </Stack>
              ))}
            </Stack>
          </Box>

          <Box mt={3} sx={{ p: 2.5, border: `1px dashed ${tokens.colors.hairline}`, borderRadius: 2.5 }}>
            <Typography variant="overline" color="text.secondary">
              Tips
            </Typography>
            <Stack spacing={1} mt={1}>
              {TIPS.map((tip) => (
                <Typography key={tip} variant="body2" color="text.secondary">
                  · {tip}
                </Typography>
              ))}
            </Stack>
          </Box>
        </Box>
      </Stack>
    </Stack>
  );
}
