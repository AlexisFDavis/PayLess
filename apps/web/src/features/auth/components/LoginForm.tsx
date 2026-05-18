import ArrowForwardIcon from '@mui/icons-material/ArrowForwardRounded';
import { zodResolver } from '@hookform/resolvers/zod';
import { Alert, Box, Button, Collapse, Stack, TextField } from '@mui/material';
import { LoginInputSchema, type LoginInput } from '@payless/shared';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { useLogin } from '../hooks/useAuth';

export function LoginForm() {
  const navigate = useNavigate();
  const login = useLogin();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginInput>({
    resolver: zodResolver(LoginInputSchema),
    defaultValues: { email: '', password: '' },
  });

  const onSubmit = handleSubmit((values) => {
    login.mutate(values, { onSuccess: () => navigate('/') });
  });

  return (
    <Box component="form" onSubmit={onSubmit} noValidate>
      <Stack spacing={2}>
        <Collapse in={login.isError}>
          <Alert severity="error" variant="outlined">
            {login.error instanceof Error ? login.error.message : 'No pudimos iniciar sesión.'}
          </Alert>
        </Collapse>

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
          autoComplete="current-password"
          {...register('password')}
          error={!!errors.password}
          helperText={errors.password?.message}
        />

        <Button
          type="submit"
          variant="contained"
          size="large"
          disabled={login.isPending}
          endIcon={<ArrowForwardIcon />}
          sx={{ mt: 1 }}
        >
          {login.isPending ? 'Ingresando…' : 'Ingresar'}
        </Button>
      </Stack>
    </Box>
  );
}
