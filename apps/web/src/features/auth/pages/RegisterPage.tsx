import ArrowForwardIcon from '@mui/icons-material/ArrowForwardRounded';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Alert,
  Box,
  Button,
  Collapse,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import { RegisterInputSchema, type RegisterInput } from '@payless/shared';
import { useForm } from 'react-hook-form';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { AuthSplitLayout } from '../components/AuthSplitLayout';
import { useRegister } from '../hooks/useAuth';

export function RegisterPage() {
  const navigate = useNavigate();
  const registerMutation = useRegister();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterInput>({
    resolver: zodResolver(RegisterInputSchema),
    defaultValues: { email: '', password: '', fullName: '', dni: '', phone: '' },
  });

  const onSubmit = handleSubmit((values) => {
    registerMutation.mutate(values, { onSuccess: () => navigate('/') });
  });

  return (
    <AuthSplitLayout>
      <Stack spacing={4} sx={{ maxWidth: 460, mx: 'auto', width: '100%' }}>
        <Stack spacing={1.5}>
          <Typography variant="overline" color="primary">
            Empezá ahora
          </Typography>
          <Typography variant="h2">Creá tu cuenta</Typography>
          <Typography color="text.secondary">
            Tasaciones gratis, cuotas más baratas y sin papeleo.
          </Typography>
        </Stack>

        <Box component="form" onSubmit={onSubmit} noValidate>
          <Stack spacing={2}>
            <Collapse in={registerMutation.isError}>
              <Alert severity="error" variant="outlined">
                No pudimos crear la cuenta. Revisá tus datos.
              </Alert>
            </Collapse>

            <TextField
              label="Nombre completo"
              autoComplete="name"
              {...register('fullName')}
              error={!!errors.fullName}
              helperText={errors.fullName?.message}
            />

            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
              <TextField
                label="DNI"
                inputMode="numeric"
                {...register('dni')}
                error={!!errors.dni}
                helperText={errors.dni?.message}
              />
              <TextField
                label="Teléfono (opcional)"
                autoComplete="tel"
                {...register('phone')}
                error={!!errors.phone}
                helperText={errors.phone?.message}
              />
            </Stack>

            <TextField
              label="Email"
              type="email"
              autoComplete="email"
              {...register('email')}
              error={!!errors.email}
              helperText={errors.email?.message}
            />

            <TextField
              label="Contraseña"
              type="password"
              autoComplete="new-password"
              {...register('password')}
              error={!!errors.password}
              helperText={errors.password?.message}
            />

            <Button
              type="submit"
              variant="contained"
              size="large"
              disabled={registerMutation.isPending}
              endIcon={<ArrowForwardIcon />}
              sx={{ mt: 1 }}
            >
              {registerMutation.isPending ? 'Creando cuenta…' : 'Crear cuenta'}
            </Button>
          </Stack>
        </Box>

        <Typography variant="body2" color="text.secondary" textAlign="center">
          ¿Ya tenés cuenta?{' '}
          <Box
            component={RouterLink}
            to="/login"
            sx={{
              color: 'primary.main',
              fontWeight: 600,
              textDecoration: 'none',
              borderBottom: '1px solid currentColor',
              '&:hover': { opacity: 0.7 },
            }}
          >
            Ingresá
          </Box>
        </Typography>
      </Stack>
    </AuthSplitLayout>
  );
}
