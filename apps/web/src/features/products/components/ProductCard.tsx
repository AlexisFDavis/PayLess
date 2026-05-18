import ArrowForwardIcon from '@mui/icons-material/ArrowOutwardRounded';
import { Box, Stack, Typography } from '@mui/material';
import type { Product } from '@payless/shared';
import { Link as RouterLink } from 'react-router-dom';
import { MoneyDisplay } from '@/components/common/MoneyDisplay';
import { StatusBadge } from '@/components/common/StatusBadge';
import { tokens } from '@/theme/theme';

interface Props {
  product: Product;
  index: number;
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('es-AR', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

function getHost(url: string): string {
  try {
    return new URL(url).hostname.replace('www.', '');
  } catch {
    return url;
  }
}

export function ProductCard({ product, index }: Props) {
  return (
    <Box
      component={RouterLink}
      to={`/productos/${product.id}`}
      sx={{
        display: 'block',
        textDecoration: 'none',
        color: 'inherit',
        animation: `float-up 500ms cubic-bezier(0.2, 0.8, 0.2, 1) ${index * 60}ms backwards`,
      }}
    >
      <Box
        sx={{
          border: `1px solid ${tokens.colors.hairline}`,
          borderRadius: 3,
          p: { xs: 3, md: 3.5 },
          bgcolor: 'background.paper',
          transition: 'all 220ms cubic-bezier(0.2, 0.8, 0.2, 1)',
          position: 'relative',
          overflow: 'hidden',
          cursor: 'pointer',
          '&:hover': {
            borderColor: 'primary.main',
            transform: 'translateY(-2px)',
            boxShadow: `0 12px 32px -16px ${tokens.colors.money}40`,
            '& .arrow-icon': {
              transform: 'translate(2px, -2px)',
              opacity: 1,
            },
          },
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            width: 4,
            height: '100%',
            bgcolor: 'primary.main',
            transform: 'scaleY(0)',
            transformOrigin: 'top',
            transition: 'transform 220ms',
          },
          '&:hover::before': { transform: 'scaleY(1)' },
        }}
      >
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={3} alignItems={{ sm: 'center' }}>
          <Stack spacing={1.5} sx={{ flex: 1, minWidth: 0 }}>
            <Stack direction="row" alignItems="center" spacing={1.5}>
              <StatusBadge status={product.status} />
              <Typography variant="caption" color="text.secondary">
                {formatDate(product.createdAt)}
              </Typography>
              <Box component="span" sx={{ color: 'text.disabled' }}>·</Box>
              <Typography variant="caption" sx={{ fontFamily: tokens.fonts.mono, color: 'text.secondary' }}>
                {getHost(product.sourceUrl)}
              </Typography>
            </Stack>

            <Typography
              variant="h5"
              sx={{
                overflow: 'hidden',
                display: '-webkit-box',
                WebkitLineClamp: 2,
                WebkitBoxOrient: 'vertical',
              }}
            >
              {product.title}
            </Typography>

            {product.description && (
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{
                  overflow: 'hidden',
                  display: '-webkit-box',
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: 'vertical',
                }}
              >
                {product.description}
              </Typography>
            )}
          </Stack>

          <Stack
            alignItems={{ xs: 'flex-start', sm: 'flex-end' }}
            spacing={0.5}
            sx={{ minWidth: { sm: 180 } }}
          >
            <Typography variant="caption" color="text.secondary">
              Precio estimado
            </Typography>
            {product.estimatedPrice ? (
              <MoneyDisplay amount={product.estimatedPrice} size="md" />
            ) : (
              <Typography color="text.disabled">—</Typography>
            )}
          </Stack>

          <Box
            className="arrow-icon"
            sx={{
              opacity: 0,
              transition: 'all 220ms cubic-bezier(0.2, 0.8, 0.2, 1)',
              color: 'primary.main',
              display: { xs: 'none', sm: 'flex' },
              alignItems: 'center',
            }}
          >
            <ArrowForwardIcon />
          </Box>
        </Stack>
      </Box>
    </Box>
  );
}
