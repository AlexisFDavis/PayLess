import { Box, Fade, Stack, Typography } from '@mui/material';
import type { ReactNode } from 'react';
import { tokens } from '@/theme/theme';

interface Props {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  actions?: ReactNode;
}

export function PageHeader({ eyebrow, title, subtitle, actions }: Props) {
  return (
    <Fade in timeout={500}>
      <Box>
        <Stack
          direction={{ xs: 'column', md: 'row' }}
          spacing={3}
          justifyContent="space-between"
          alignItems={{ xs: 'flex-start', md: 'flex-end' }}
        >
          <Stack spacing={1.5} sx={{ maxWidth: 720 }}>
            {eyebrow && (
              <Typography variant="overline" sx={{ color: tokens.colors.money }}>
                {eyebrow}
              </Typography>
            )}
            <Typography variant="h2">{title}</Typography>
            {subtitle && (
              <Typography color="text.secondary" sx={{ fontSize: '1.0625rem', maxWidth: 600 }}>
                {subtitle}
              </Typography>
            )}
          </Stack>
          {actions && <Box>{actions}</Box>}
        </Stack>
      </Box>
    </Fade>
  );
}
