import { Alert, Box, Card, CardContent, Stack, Typography } from '@mui/material';
import { useMemo, useState } from 'react';
import { CalculatorForm } from '../components/CalculatorForm';
import { CalculatorResults } from '../components/CalculatorResults';
import { CashflowTable } from '../components/CashflowTable';
import { DEFAULT_INPUT, calculate } from '../utils/calculator';

export function CalculatorPage() {
  const [input, setInput] = useState(DEFAULT_INPUT);
  const result = useMemo(() => calculate(input), [input]);

  return (
    <Stack spacing={3}>
      <Box>
        <Typography variant="h4">Calculadora de tasación</Typography>
        <Typography color="text.secondary">
          Calculá el margen real considerando costos operativos, costo de oportunidad y riesgo de default.
        </Typography>
      </Box>

      <Alert severity="info" variant="outlined">
        <Typography variant="body2">
          <strong>Cómo leer esto:</strong> El "margen lineal" es lo que ganás sin reinvertir las cuotas.
          El "margen con reinversión" proyecta cada cuota cobrada al fin del período al TNA elegido
          (simula que reinvertís cada cobro en plazo fijo / LECAP). La <strong>TIR anual</strong> es el
          rendimiento real anualizado del cashflow.
        </Typography>
      </Alert>

      <Stack direction={{ xs: 'column', lg: 'row' }} spacing={3} alignItems="stretch">
        <Box sx={{ flex: { lg: '0 0 380px' } }}>
          <Card>
            <CardContent>
              <Typography variant="h6" mb={2}>
                Parámetros
              </Typography>
              <CalculatorForm value={input} onChange={setInput} />
            </CardContent>
          </Card>
        </Box>

        <Box sx={{ flex: 1, minWidth: 0 }}>
          <CalculatorResults result={result} reinvest={input.reinvest} />
        </Box>
      </Stack>

      <CashflowTable result={result} reinvest={input.reinvest} />
    </Stack>
  );
}
