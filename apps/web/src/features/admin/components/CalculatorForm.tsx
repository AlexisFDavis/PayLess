import {
  Box,
  FormControlLabel,
  InputAdornment,
  MenuItem,
  Stack,
  Switch,
  TextField,
  Typography,
} from '@mui/material';
import type { CalculatorInput } from '../utils/calculator';

interface Props {
  value: CalculatorInput;
  onChange: (next: CalculatorInput) => void;
}

const PLAZOS = [3, 6, 9, 12, 18, 24];

export function CalculatorForm({ value, onChange }: Props) {
  const update = <K extends keyof CalculatorInput>(key: K, val: CalculatorInput[K]) => {
    onChange({ ...value, [key]: val });
  };

  const num = (k: keyof CalculatorInput) => (e: React.ChangeEvent<HTMLInputElement>) =>
    update(k, Number(e.target.value || 0) as CalculatorInput[typeof k]);

  return (
    <Stack spacing={3}>
      <Box>
        <Typography variant="subtitle2" color="text.secondary" gutterBottom>
          Producto
        </Typography>
        <Stack spacing={2}>
          <TextField
            label="Precio contado del producto"
            type="number"
            value={value.basePrice}
            onChange={num('basePrice')}
            InputProps={{ startAdornment: <InputAdornment position="start">$</InputAdornment> }}
          />
          <TextField
            select
            label="Cantidad de cuotas"
            value={value.installments}
            onChange={(e) => update('installments', Number(e.target.value))}
          >
            {PLAZOS.map((p) => (
              <MenuItem key={p} value={p}>
                {p} cuotas
              </MenuItem>
            ))}
          </TextField>
          <TextField
            label="Precio de cada cuota"
            type="number"
            value={value.installmentPrice}
            onChange={num('installmentPrice')}
            InputProps={{ startAdornment: <InputAdornment position="start">$</InputAdornment> }}
            helperText={`Total a cobrar: $${(value.installmentPrice * value.installments + value.downPayment).toLocaleString('es-AR')}`}
          />
          <TextField
            label="Señal / Down payment (opcional)"
            type="number"
            value={value.downPayment}
            onChange={num('downPayment')}
            InputProps={{ startAdornment: <InputAdornment position="start">$</InputAdornment> }}
            helperText="Pago único al firmar, recomendado 25-30% del valor"
          />
        </Stack>
      </Box>

      <Box>
        <Typography variant="subtitle2" color="text.secondary" gutterBottom>
          Costo de oportunidad
        </Typography>
        <TextField
          label="TNA de referencia (%)"
          type="number"
          value={value.tnaPercent}
          onChange={num('tnaPercent')}
          InputProps={{ endAdornment: <InputAdornment position="end">%</InputAdornment> }}
          helperText="Tasa que ganarías si invirtieras el capital en plazo fijo / LECAP"
        />
      </Box>

      <Box>
        <Typography variant="subtitle2" color="text.secondary" gutterBottom>
          Costos operativos
        </Typography>
        <Stack spacing={2}>
          <TextField
            label="Comisión MercadoPago por cobro (%)"
            type="number"
            value={value.mpFeePercent}
            onChange={num('mpFeePercent')}
            InputProps={{ endAdornment: <InputAdornment position="end">%</InputAdornment> }}
            helperText="MP Suscripciones cobra ~6% + IVA por cobro recurrente"
          />
          <TextField
            label="Ingresos Brutos (%)"
            type="number"
            value={value.iibbPercent}
            onChange={num('iibbPercent')}
            InputProps={{ endAdornment: <InputAdornment position="end">%</InputAdornment> }}
            helperText="Promedio AR ~3-4% sobre facturación"
          />
          <TextField
            label="Default rate estimado (%)"
            type="number"
            value={value.defaultRatePercent}
            onChange={num('defaultRatePercent')}
            InputProps={{ endAdornment: <InputAdornment position="end">%</InputAdornment> }}
            helperText="Porcentaje de operaciones que terminan en chargeback o impago"
          />
        </Stack>
      </Box>

      <Box>
        <FormControlLabel
          control={
            <Switch
              checked={value.reinvest}
              onChange={(_, checked) => update('reinvest', checked)}
            />
          }
          label={
            <Box>
              <Typography>Reinvertir ganancia mensual al TNA</Typography>
              <Typography variant="caption" color="text.secondary">
                Simula interés compuesto: cada cuota cobrada se proyecta al fin del período al TNA elegido
              </Typography>
            </Box>
          }
        />
      </Box>
    </Stack>
  );
}
