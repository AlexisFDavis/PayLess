import { Box, Fade, Stack, Typography } from '@mui/material';
import type { ReactNode } from 'react';
import { MoneyDisplay } from '@/components/common/MoneyDisplay';
import { tokens } from '@/theme/theme';

interface Props {
  children: ReactNode;
}

export function AuthSplitLayout({ children }: Props) {
  return (
    <Box
      sx={{
        minHeight: '100dvh',
        display: 'grid',
        gridTemplateColumns: { xs: '1fr', md: '1.1fr 1fr' },
        bgcolor: 'background.default',
      }}
    >
      <Box
        sx={{
          display: { xs: 'none', md: 'flex' },
          flexDirection: 'column',
          justifyContent: 'space-between',
          p: 6,
          background: `radial-gradient(at top left, ${tokens.colors.moneyDark} 0%, ${tokens.colors.money} 60%, ${tokens.colors.moneyDark} 100%)`,
          color: tokens.colors.canvas,
          position: 'relative',
          overflow: 'hidden',
          '&::before': {
            content: '""',
            position: 'absolute',
            inset: 0,
            background: `repeating-linear-gradient(45deg, transparent 0 20px, rgba(255,255,255,0.025) 20px 21px)`,
            pointerEvents: 'none',
          },
        }}
      >
        <Stack direction="row" alignItems="center" spacing={1.5}>
          <Box
            sx={{
              width: 36,
              height: 36,
              borderRadius: 2,
              bgcolor: tokens.colors.canvas,
              color: tokens.colors.money,
              fontFamily: tokens.fonts.serif,
              fontSize: '1.5rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 500,
            }}
          >
            P
          </Box>
          <Typography sx={{ fontFamily: tokens.fonts.serif, fontSize: '1.75rem', letterSpacing: '-0.02em' }}>
            PayLess
          </Typography>
        </Stack>

        <Fade in timeout={700}>
          <Stack spacing={4} sx={{ position: 'relative', maxWidth: 540 }}>
            <Typography
              variant="overline"
              sx={{ color: tokens.colors.moneyLight, opacity: 0.85, letterSpacing: '0.24em' }}
            >
              Financiamiento curado
            </Typography>
            <Typography
              sx={{
                fontFamily: tokens.fonts.serif,
                fontSize: 'clamp(2.5rem, 5vw, 4.25rem)',
                lineHeight: 0.95,
                letterSpacing: '-0.04em',
              }}
            >
              Tus cuotas,
              <br />
              <Box component="em" sx={{ fontStyle: 'italic', color: tokens.colors.goldLight }}>
                más baratas.
              </Box>
            </Typography>
            <Typography
              sx={{
                fontSize: '1.0625rem',
                lineHeight: 1.55,
                color: 'rgba(255,255,255,0.78)',
                maxWidth: 460,
              }}
            >
              Subí el link del producto que querés. Te tasamos, te ofrecemos cuotas más baratas
              que las de la página original, y te lo enviamos a tu casa.
            </Typography>

            <Stack
              direction="row"
              spacing={4}
              divider={
                <Box sx={{ width: '1px', bgcolor: 'rgba(255,255,255,0.15)', alignSelf: 'stretch' }} />
              }
              sx={{ pt: 3 }}
            >
              <Stack>
                <Typography variant="overline" sx={{ color: 'rgba(255,255,255,0.55)' }}>
                  Ahorro promedio
                </Typography>
                <MoneyDisplay amount={60000} tone="paper" size="md" />
              </Stack>
              <Stack>
                <Typography variant="overline" sx={{ color: 'rgba(255,255,255,0.55)' }}>
                  TIR anual
                </Typography>
                <Typography
                  sx={{
                    fontFamily: tokens.fonts.serif,
                    fontSize: '1.75rem',
                    color: tokens.colors.canvas,
                    lineHeight: 1,
                    letterSpacing: '-0.03em',
                  }}
                >
                  67<Box component="span" sx={{ fontSize: '0.875rem', ml: 0.5, opacity: 0.6 }}>%</Box>
                </Typography>
              </Stack>
            </Stack>
          </Stack>
        </Fade>

        <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.5)', position: 'relative' }}>
          PayLess · Buenos Aires, Argentina · {new Date().getFullYear()}
        </Typography>
      </Box>

      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          p: { xs: 3, sm: 6 },
          minHeight: '100dvh',
        }}
      >
        <Fade in timeout={500}>
          <Box sx={{ width: '100%' }}>{children}</Box>
        </Fade>
      </Box>
    </Box>
  );
}
