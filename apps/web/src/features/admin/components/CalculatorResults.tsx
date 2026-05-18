import {
  Box,
  Card,
  CardContent,
  Chip,
  Divider,
  Stack,
  Typography,
} from '@mui/material';
import {
  type CalculatorResult,
  formatARS,
  formatPercent,
} from '../utils/calculator';

interface Props {
  result: CalculatorResult;
  reinvest: boolean;
}

interface MetricProps {
  label: string;
  value: string;
  hint?: string;
  positive?: boolean;
  negative?: boolean;
  big?: boolean;
}

function Metric({ label, value, hint, positive, negative, big }: MetricProps) {
  const color = positive ? 'success.main' : negative ? 'error.main' : 'text.primary';
  return (
    <Box>
      <Typography variant="caption" color="text.secondary" sx={{ textTransform: 'uppercase', letterSpacing: 0.5 }}>
        {label}
      </Typography>
      <Typography variant={big ? 'h4' : 'h6'} color={color} sx={{ fontWeight: 700, lineHeight: 1.2 }}>
        {value}
      </Typography>
      {hint && (
        <Typography variant="caption" color="text.secondary">
          {hint}
        </Typography>
      )}
    </Box>
  );
}

export function CalculatorResults({ result, reinvest }: Props) {
  const finalMargin = reinvest ? result.reinvestedMargin : result.linearMargin;
  const finalMarginLabel = reinvest ? 'Margen con reinversión' : 'Margen lineal';
  const isProfit = finalMargin > 0;

  return (
    <Stack spacing={3}>
      <Card sx={{ bgcolor: isProfit ? 'success.main' : 'error.main', color: 'white' }}>
        <CardContent>
          <Typography variant="overline" sx={{ opacity: 0.9 }}>
            {finalMarginLabel}
          </Typography>
          <Typography variant="h3" sx={{ fontWeight: 800, mb: 1 }}>
            {formatARS(finalMargin)}
          </Typography>
          <Stack direction="row" spacing={1} flexWrap="wrap">
            <Chip
              label={`TIR ${formatPercent(result.irrAnnualPercent)} anual`}
              size="small"
              sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: 'white' }}
            />
            <Chip
              label={`Tras default: ${formatARS(result.expectedMarginAfterDefault)}`}
              size="small"
              sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: 'white' }}
            />
          </Stack>
        </CardContent>
      </Card>

      <Card>
        <CardContent>
          <Typography variant="subtitle2" color="text.secondary" gutterBottom>
            Desglose
          </Typography>
          <Stack spacing={2.5}>
            <Metric label="Bruto cobrado" value={formatARS(result.gross)} />
            <Divider />
            <Metric
              label="Comisión MP"
              value={`-${formatARS(result.mpFees)}`}
              negative
            />
            <Metric
              label="IIBB"
              value={`-${formatARS(result.iibbCost)}`}
              negative
            />
            <Metric
              label="Total costos"
              value={`-${formatARS(result.totalFees)}`}
              negative
            />
            <Divider />
            <Metric
              label="Neto en mano"
              value={formatARS(result.net)}
              big
            />
            <Divider />
            <Metric
              label="Costo oportunidad (capital al TNA)"
              value={formatARS(result.opportunityCost)}
              hint="Lo que ganarías invirtiendo el capital en plazo fijo / LECAP"
            />
            <Metric
              label="Capital máximo expuesto"
              value={formatARS(result.maxCapitalExposed)}
              hint="Pico de plata inmovilizada"
            />
            {reinvest && (
              <>
                <Divider />
                <Metric
                  label="Valor terminal con reinversión"
                  value={formatARS(result.reinvestedTerminalValue)}
                  hint="Cada cuota proyectada al fin del período al TNA"
                />
              </>
            )}
          </Stack>
        </CardContent>
      </Card>
    </Stack>
  );
}
