import AddIcon from '@mui/icons-material/AddRounded';
import InventoryIcon from '@mui/icons-material/Inventory2Rounded';
import { Box, Button, Fade, Stack, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { EmptyState } from '@/components/common/EmptyState';
import { PageHeader } from '@/components/common/PageHeader';
import { tokens } from '@/theme/theme';
import { mockProducts } from '@/mocks/fixtures';
import { ProductCard } from '../components/ProductCard';

const products = mockProducts;

interface StatProps {
  label: string;
  value: number;
  tone?: 'default' | 'accent';
}

function Stat({ label, value, tone = 'default' }: StatProps) {
  return (
    <Stack spacing={0.5} sx={{ minWidth: 120 }}>
      <Typography variant="overline" color="text.secondary">
        {label}
      </Typography>
      <Typography
        sx={{
          fontFamily: tokens.fonts.serif,
          fontSize: '2.5rem',
          lineHeight: 1,
          letterSpacing: '-0.03em',
          color: tone === 'accent' ? 'primary.main' : 'text.primary',
        }}
      >
        {value}
      </Typography>
    </Stack>
  );
}

export function ProductsListPage() {
  const navigate = useNavigate();

  const pending = products.filter((p) => p.status === 'pending_appraisal').length;
  const active = products.filter((p) =>
    ['appraised', 'accepted', 'purchased', 'in_transit'].includes(p.status),
  ).length;
  const completed = products.filter((p) => ['delivered', 'completed'].includes(p.status)).length;

  return (
    <Stack spacing={5}>
      <PageHeader
        eyebrow="Tus productos"
        title="Mis productos"
        subtitle="Seguí el estado de cada tasación, oferta y entrega en curso."
        actions={
          <Button
            variant="contained"
            size="large"
            startIcon={<AddIcon />}
            onClick={() => navigate('/productos/nuevo')}
          >
            Subir producto
          </Button>
        }
      />

      <Fade in timeout={600}>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' },
            gap: { xs: 3, md: 0 },
            py: 4,
            borderTop: `1px solid ${tokens.colors.hairline}`,
            borderBottom: `1px solid ${tokens.colors.hairline}`,
            '& > * + *': { md: { borderLeft: `1px solid ${tokens.colors.hairline}`, pl: 4 } },
          }}
        >
          <Stat label="Total" value={products.length} />
          <Stat label="En tasación" value={pending} tone="accent" />
          <Stat label="Activos" value={active} />
          <Stat label="Completados" value={completed} />
        </Box>
      </Fade>

      {products.length > 0 ? (
        <Stack spacing={2}>
          {products.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </Stack>
      ) : (
        <EmptyState
          icon={<InventoryIcon />}
          eyebrow="Sin productos"
          title="Todavía no subiste nada"
          description="Pegá el link del producto que querés financiar y nosotros lo tasamos en horas."
          action={{ label: 'Subir mi primer producto', onClick: () => navigate('/productos/nuevo') }}
        />
      )}
    </Stack>
  );
}
