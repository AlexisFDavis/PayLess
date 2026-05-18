import { Box, Typography } from '@mui/material';
import { tokens } from '@/theme/theme';

interface Props {
  number?: string;
  label: string;
}

export function SectionLabel({ number, label }: Props) {
  return (
    <Box
      display="inline-flex"
      alignItems="center"
      gap={1.5}
      sx={{
        '&::before': {
          content: '""',
          width: 24,
          height: 1,
          background: tokens.colors.hairline,
        },
      }}
    >
      {number && (
        <Typography
          variant="mono"
          sx={{ color: tokens.colors.muted, fontSize: '0.6875rem', fontWeight: 500 }}
        >
          {number}
        </Typography>
      )}
      <Typography variant="overline" sx={{ color: tokens.colors.muted }}>
        {label}
      </Typography>
    </Box>
  );
}
