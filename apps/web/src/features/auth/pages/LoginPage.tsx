import { Box, Stack, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { AuthSplitLayout } from '../components/AuthSplitLayout';
import { DemoCredentials } from '../components/DemoCredentials';
import { LoginForm } from '../components/LoginForm';

export function LoginPage() {
  return (
    <AuthSplitLayout>
      <Stack spacing={4.5} sx={{ maxWidth: 420, mx: 'auto', width: '100%' }}>
        <Stack spacing={1.5}>
          <Typography variant="overline" color="primary">
            Bienvenido de vuelta
          </Typography>
          <Typography variant="h2">Ingresá a tu cuenta</Typography>
          <Typography color="text.secondary">
            Seguí tus tasaciones, ofertas y cuotas activas.
          </Typography>
        </Stack>

        <LoginForm />

        <DemoCredentials />

        <Typography variant="body2" color="text.secondary" textAlign="center">
          ¿Primera vez por acá?{' '}
          <Box
            component={RouterLink}
            to="/registro"
            sx={{
              color: 'primary.main',
              fontWeight: 600,
              textDecoration: 'none',
              borderBottom: '1px solid currentColor',
              '&:hover': { opacity: 0.7 },
            }}
          >
            Creá tu cuenta
          </Box>
        </Typography>
      </Stack>
    </AuthSplitLayout>
  );
}
