import { Box, Button, Container, Stack, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <Container maxWidth="sm" sx={{ py: 10 }}>
      <Stack spacing={3} alignItems="center" textAlign="center">
        <Typography variant="h1" color="primary" sx={{ fontSize: '6rem' }}>
          404
        </Typography>
        <Typography variant="h5">Esta página no existe</Typography>
        <Box>
          <Button component={RouterLink} to="/" variant="contained">
            Volver al inicio
          </Button>
        </Box>
      </Stack>
    </Container>
  );
}
