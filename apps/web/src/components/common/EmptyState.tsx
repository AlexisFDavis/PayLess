import { Box, Button, Stack, Typography } from '@mui/material';
import type { ReactNode } from 'react';
import { tokens } from '@/theme/theme';

interface Props {
  icon?: ReactNode;
  eyebrow?: string;
  title: string;
  description?: string;
  action?: { label: string; onClick: () => void };
  secondary?: { label: string; onClick: () => void };
}

export function EmptyState({ icon, eyebrow, title, description, action, secondary }: Props) {
  return (
    <Box
      sx={{
        py: { xs: 6, md: 10 },
        px: 3,
        textAlign: 'center',
        border: `1px dashed ${tokens.colors.hairline}`,
        borderRadius: 4,
        background: `linear-gradient(180deg, ${tokens.colors.canvas} 0%, ${tokens.colors.paper} 100%)`,
        animation: 'float-up 600ms cubic-bezier(0.2, 0.8, 0.2, 1)',
      }}
    >
      <Stack spacing={2.5} alignItems="center" maxWidth={480} mx="auto">
        {icon && (
          <Box
            sx={{
              width: 64,
              height: 64,
              borderRadius: '50%',
              bgcolor: tokens.colors.canvas,
              border: `1px solid ${tokens.colors.hairline}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 28,
              color: tokens.colors.money,
            }}
          >
            {icon}
          </Box>
        )}
        {eyebrow && (
          <Typography variant="overline" color="text.secondary">
            {eyebrow}
          </Typography>
        )}
        <Typography variant="h3" sx={{ maxWidth: 420 }}>
          {title}
        </Typography>
        {description && (
          <Typography color="text.secondary" sx={{ maxWidth: 420 }}>
            {description}
          </Typography>
        )}
        {(action || secondary) && (
          <Stack direction="row" spacing={1.5} mt={1}>
            {action && (
              <Button variant="contained" size="large" onClick={action.onClick}>
                {action.label}
              </Button>
            )}
            {secondary && (
              <Button variant="outlined" size="large" onClick={secondary.onClick}>
                {secondary.label}
              </Button>
            )}
          </Stack>
        )}
      </Stack>
    </Box>
  );
}
