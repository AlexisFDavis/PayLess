import ContentCopyIcon from '@mui/icons-material/ContentCopyRounded';
import { Box, IconButton, Stack, Tooltip, Typography } from '@mui/material';
import { useState } from 'react';
import { tokens } from '@/theme/theme';
import { DEMO_CREDENTIALS } from '../api/authApi';

export function DemoCredentials() {
  const [copied, setCopied] = useState<string | null>(null);

  const handleCopy = (value: string) => {
    navigator.clipboard.writeText(value).then(() => {
      setCopied(value);
      setTimeout(() => setCopied(null), 1200);
    });
  };

  return (
    <Box
      sx={{
        border: `1px dashed ${tokens.colors.hairline}`,
        borderRadius: 3,
        p: 2.5,
        bgcolor: 'background.default',
      }}
    >
      <Stack direction="row" alignItems="center" spacing={1} mb={1.5}>
        <Box sx={{ width: 6, height: 6, borderRadius: '50%', bgcolor: 'primary.main' }} />
        <Typography variant="overline" color="text.secondary">
          Cuentas demo
        </Typography>
      </Stack>

      <Stack spacing={1.25}>
        {DEMO_CREDENTIALS.map((cred) => (
          <Stack
            key={cred.email}
            direction="row"
            alignItems="center"
            justifyContent="space-between"
            spacing={1}
            sx={{
              py: 1,
              px: 1.25,
              borderRadius: 2,
              transition: 'background 160ms',
              '&:hover': { background: tokens.colors.canvas },
            }}
          >
            <Box>
              <Typography
                variant="caption"
                sx={{ display: 'block', color: 'primary.main', fontWeight: 600, letterSpacing: '0.06em' }}
              >
                {cred.role.toUpperCase()}
              </Typography>
              <Typography sx={{ fontFamily: tokens.fonts.mono, fontSize: '0.8125rem' }}>
                {cred.email}
                <Box component="span" sx={{ color: 'text.secondary', mx: 0.75 }}>·</Box>
                {cred.password}
              </Typography>
            </Box>
            <Tooltip title={copied === cred.password ? 'Copiada' : 'Copiar contraseña'} arrow>
              <IconButton
                size="small"
                onClick={() => handleCopy(cred.password)}
                sx={{
                  color: copied === cred.password ? 'primary.main' : 'text.secondary',
                  transition: 'transform 160ms',
                  '&:hover': { transform: 'scale(1.1)' },
                }}
              >
                <ContentCopyIcon sx={{ fontSize: 16 }} />
              </IconButton>
            </Tooltip>
          </Stack>
        ))}
      </Stack>
    </Box>
  );
}
