import AddIcon from '@mui/icons-material/AddRounded';
import CreditCardIcon from '@mui/icons-material/CreditCardRounded';
import DeleteIcon from '@mui/icons-material/DeleteOutlineRounded';
import StarIcon from '@mui/icons-material/StarRounded';
import {
  Box,
  Button,
  Card,
  CardContent,
  IconButton,
  Stack,
  Tooltip,
  Typography,
} from '@mui/material';
import { EmptyState } from '@/components/common/EmptyState';
import { PageHeader } from '@/components/common/PageHeader';
import { tokens } from '@/theme/theme';
import { mockPaymentMethods } from '@/mocks/fixtures';

interface CardArtProps {
  brand: string;
  last4: string;
  name: string;
  expMonth: number;
  expYear: number;
  isDefault: boolean;
}

function CardArt({ brand, last4, name, expMonth, expYear, isDefault }: CardArtProps) {
  const isVisa = brand.toLowerCase() === 'visa';
  return (
    <Box
      sx={{
        position: 'relative',
        aspectRatio: '1.6 / 1',
        maxWidth: 320,
        width: '100%',
        borderRadius: 3.5,
        background: isVisa
          ? `linear-gradient(135deg, #0A0A0A 0%, ${tokens.colors.moneyDark} 100%)`
          : `linear-gradient(135deg, ${tokens.colors.moneyDark} 0%, ${tokens.colors.money} 100%)`,
        color: tokens.colors.canvas,
        p: 3,
        overflow: 'hidden',
        transition: 'transform 280ms cubic-bezier(0.2, 0.8, 0.2, 1)',
        boxShadow: `0 12px 28px -16px ${tokens.colors.moneyDark}`,
        '&::before': {
          content: '""',
          position: 'absolute',
          top: -60,
          right: -60,
          width: 200,
          height: 200,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${tokens.colors.goldLight}25 0%, transparent 70%)`,
        },
        '&:hover': { transform: 'translateY(-4px) rotate(-0.5deg)' },
      }}
    >
      <Stack height="100%" justifyContent="space-between" sx={{ position: 'relative' }}>
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Typography
            sx={{
              fontFamily: tokens.fonts.serif,
              fontSize: '1.5rem',
              letterSpacing: '-0.02em',
              lineHeight: 1,
            }}
          >
            PayLess
          </Typography>
          {isDefault && (
            <Stack direction="row" alignItems="center" spacing={0.5}>
              <StarIcon sx={{ fontSize: 14, color: tokens.colors.goldLight }} />
              <Typography variant="caption" sx={{ color: tokens.colors.goldLight, fontWeight: 500 }}>
                Por defecto
              </Typography>
            </Stack>
          )}
        </Stack>

        <Stack spacing={1.5}>
          <Typography sx={{ fontFamily: tokens.fonts.mono, fontSize: '1.125rem', letterSpacing: '0.08em' }}>
            ····  ····  ····  {last4}
          </Typography>
          <Stack direction="row" justifyContent="space-between" alignItems="flex-end">
            <Box>
              <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: '0.1em', fontSize: '0.625rem' }}>
                Titular
              </Typography>
              <Typography sx={{ fontWeight: 500, fontSize: '0.875rem' }}>{name}</Typography>
            </Box>
            <Box>
              <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: '0.1em', fontSize: '0.625rem' }}>
                Vence
              </Typography>
              <Typography sx={{ fontFamily: tokens.fonts.mono, fontSize: '0.875rem' }}>
                {String(expMonth).padStart(2, '0')}/{String(expYear).slice(-2)}
              </Typography>
            </Box>
            <Typography
              sx={{
                fontFamily: tokens.fonts.serif,
                fontStyle: 'italic',
                fontSize: '1.5rem',
                color: tokens.colors.goldLight,
                lineHeight: 1,
              }}
            >
              {brand}
            </Typography>
          </Stack>
        </Stack>
      </Stack>
    </Box>
  );
}

export function PaymentMethodsPage() {
  const cards = mockPaymentMethods;

  return (
    <Stack spacing={5}>
      <PageHeader
        eyebrow="Tus tarjetas"
        title="Métodos de pago"
        subtitle="Las tarjetas que guardás se reutilizan en tus próximas compras. Nunca guardamos los números enteros — los tokeniza MercadoPago."
        actions={
          <Button variant="contained" size="large" startIcon={<AddIcon />}>
            Agregar tarjeta
          </Button>
        }
      />

      {cards.length === 0 ? (
        <EmptyState
          icon={<CreditCardIcon />}
          eyebrow="Sin tarjetas"
          title="Todavía no agregaste tarjetas"
          description="Vas a poder agregar una al aceptar tu primer plan, o ahora mismo desde el botón de arriba."
          action={{ label: 'Agregar tarjeta', onClick: () => undefined }}
        />
      ) : (
        <Stack spacing={3}>
          {cards.map((card, idx) => (
            <Card
              key={card.id}
              sx={{
                animation: `float-up 500ms cubic-bezier(0.2, 0.8, 0.2, 1) ${idx * 100}ms backwards`,
              }}
            >
              <CardContent sx={{ p: { xs: 3, md: 4 } }}>
                <Stack direction={{ xs: 'column', md: 'row' }} spacing={4} alignItems={{ md: 'center' }}>
                  <CardArt
                    brand={card.cardBrand}
                    last4={card.cardLast4}
                    name={card.cardholderName}
                    expMonth={card.expirationMonth}
                    expYear={card.expirationYear}
                    isDefault={card.isDefault}
                  />

                  <Stack spacing={1.5} sx={{ flex: 1 }}>
                    <Typography variant="overline" color="text.secondary">
                      {card.cardBrand} · Crédito · Argentina
                    </Typography>
                    <Typography variant="h5">
                      Tarjeta terminada en{' '}
                      <Box component="span" sx={{ fontFamily: tokens.fonts.mono }}>
                        {card.cardLast4}
                      </Box>
                    </Typography>
                    <Typography color="text.secondary">
                      Tokenizada por MercadoPago. La podés usar en cualquier nueva compra sin volver a cargarla.
                    </Typography>

                    <Stack direction="row" spacing={1.5} mt={1}>
                      {!card.isDefault && (
                        <Button variant="outlined" size="small">
                          Marcar como predeterminada
                        </Button>
                      )}
                      <Tooltip title="Eliminar tarjeta" arrow>
                        <IconButton
                          sx={{
                            color: 'text.secondary',
                            '&:hover': { color: 'error.main' },
                          }}
                        >
                          <DeleteIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>
                    </Stack>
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
