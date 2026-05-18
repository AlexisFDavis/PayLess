import LogoutIcon from '@mui/icons-material/LogoutRounded';
import {
  AppBar,
  Avatar,
  Box,
  Container,
  IconButton,
  Stack,
  Toolbar,
  Tooltip,
  Typography,
} from '@mui/material';
import { Link as RouterLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useCurrentUser } from '@/features/auth/store/authStore';
import { useLogout } from '@/features/auth/hooks/useAuth';
import { tokens } from '@/theme/theme';

interface NavLink {
  label: string;
  to: string;
  adminOnly?: boolean;
}

const NAV_LINKS: NavLink[] = [
  { label: 'Productos', to: '/productos' },
  { label: 'Suscripciones', to: '/suscripciones' },
  { label: 'Pagos', to: '/pagos' },
  { label: 'Admin', to: '/admin/pendientes', adminOnly: true },
  { label: 'Calculadora', to: '/admin/calculadora', adminOnly: true },
];

function getInitials(name: string): string {
  return name
    .split(' ')
    .map((p) => p[0])
    .filter(Boolean)
    .slice(0, 2)
    .join('')
    .toUpperCase();
}

export function RootLayout() {
  const user = useCurrentUser();
  const logout = useLogout();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout.mutate(undefined, { onSettled: () => navigate('/login') });
  };

  const visibleLinks = NAV_LINKS.filter(
    (link) => !link.adminOnly || user?.role === 'admin',
  );

  return (
    <Box sx={{ minHeight: '100dvh', display: 'flex', flexDirection: 'column' }}>
      <AppBar position="sticky">
        <Toolbar sx={{ height: 68, gap: 4 }}>
          <Stack
            direction="row"
            alignItems="center"
            spacing={1.25}
            component={RouterLink}
            to="/"
            sx={{ textDecoration: 'none', color: 'text.primary' }}
          >
            <Box
              sx={{
                width: 30,
                height: 30,
                borderRadius: 1.5,
                bgcolor: 'primary.main',
                color: 'primary.contrastText',
                fontFamily: tokens.fonts.serif,
                fontSize: '1.25rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              P
            </Box>
            <Typography
              sx={{
                fontFamily: tokens.fonts.serif,
                fontSize: '1.5rem',
                letterSpacing: '-0.02em',
                lineHeight: 1,
              }}
            >
              PayLess
            </Typography>
          </Stack>

          <Stack
            direction="row"
            spacing={0.5}
            sx={{ flexGrow: 1, ml: 2, display: { xs: 'none', md: 'flex' } }}
          >
            {visibleLinks.map((link) => {
              const active =
                link.to === '/'
                  ? location.pathname === '/'
                  : location.pathname.startsWith(link.to);

              return (
                <Box
                  key={link.to}
                  component={RouterLink}
                  to={link.to}
                  sx={{
                    position: 'relative',
                    px: 1.75,
                    py: 1,
                    fontSize: '0.9375rem',
                    fontWeight: 500,
                    color: active ? 'text.primary' : 'text.secondary',
                    textDecoration: 'none',
                    transition: 'color 160ms',
                    '&:hover': { color: 'text.primary' },
                    '&::after': active
                      ? {
                          content: '""',
                          position: 'absolute',
                          left: '50%',
                          bottom: -22,
                          transform: 'translateX(-50%)',
                          width: 24,
                          height: 2,
                          bgcolor: 'primary.main',
                          borderRadius: 1,
                        }
                      : {},
                  }}
                >
                  {link.label}
                </Box>
              );
            })}
          </Stack>

          <Box sx={{ flexGrow: 1, display: { xs: 'block', md: 'none' } }} />

          <Stack direction="row" spacing={1.5} alignItems="center">
            <Stack alignItems="flex-end" sx={{ display: { xs: 'none', sm: 'flex' } }}>
              <Typography sx={{ fontWeight: 500, lineHeight: 1.2 }}>{user?.fullName}</Typography>
              <Typography variant="caption" color="text.secondary">
                {user?.role === 'admin' ? 'Administrador' : 'Cliente'}
              </Typography>
            </Stack>
            <Avatar
              sx={{
                width: 38,
                height: 38,
                bgcolor: user?.role === 'admin' ? 'primary.main' : tokens.colors.gold,
                color: 'primary.contrastText',
                fontSize: '0.875rem',
                fontWeight: 600,
              }}
            >
              {user ? getInitials(user.fullName) : '?'}
            </Avatar>
            <Tooltip title="Cerrar sesión" arrow>
              <IconButton
                onClick={handleLogout}
                disabled={logout.isPending}
                sx={{
                  color: 'text.secondary',
                  '&:hover': { color: 'error.main', bgcolor: 'transparent' },
                }}
              >
                <LogoutIcon fontSize="small" />
              </IconButton>
            </Tooltip>
          </Stack>
        </Toolbar>
      </AppBar>

      <Box component="main" sx={{ flexGrow: 1 }}>
        <Container maxWidth="lg" sx={{ py: { xs: 4, md: 7 } }}>
          <Outlet />
        </Container>
      </Box>

      <Box
        component="footer"
        sx={{
          py: 4,
          borderTop: `1px solid ${tokens.colors.hairline}`,
          mt: 'auto',
        }}
      >
        <Container maxWidth="lg">
          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            justifyContent="space-between"
            alignItems={{ xs: 'flex-start', sm: 'center' }}
            spacing={1}
          >
            <Typography variant="caption" color="text.secondary">
              PayLess · {new Date().getFullYear()} · Buenos Aires
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Hecho con cariño en Argentina
            </Typography>
          </Stack>
        </Container>
      </Box>
    </Box>
  );
}
