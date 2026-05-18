import {
  Card,
  CardContent,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material';
import { type CalculatorResult, formatARS } from '../utils/calculator';

interface Props {
  result: CalculatorResult;
  reinvest: boolean;
}

export function CashflowTable({ result, reinvest }: Props) {
  return (
    <Card>
      <CardContent>
        <Stack spacing={1} mb={2}>
          <Typography variant="h6">Cashflow mensual</Typography>
          <Typography variant="caption" color="text.secondary">
            Detalle mes a mes del flujo de caja real del negocio.
          </Typography>
        </Stack>

        <TableContainer>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell>Mes</TableCell>
                <TableCell align="right">Ingreso</TableCell>
                <TableCell align="right">Costos (MP + IIBB)</TableCell>
                <TableCell align="right">Neto</TableCell>
                <TableCell align="right">Acumulado neto</TableCell>
                <TableCell align="right">Capital expuesto</TableCell>
                {reinvest && (
                  <TableCell align="right">Proyectado al final (TNA)</TableCell>
                )}
              </TableRow>
            </TableHead>
            <TableBody>
              {result.rows.map((row) => (
                <TableRow key={row.month}>
                  <TableCell>
                    {row.month === 0 ? 'Mes 0 (Señal)' : `Mes ${row.month}`}
                  </TableCell>
                  <TableCell align="right">
                    {row.inflow > 0 ? formatARS(row.inflow) : '—'}
                  </TableCell>
                  <TableCell align="right" sx={{ color: 'error.main' }}>
                    {row.fees > 0 ? `-${formatARS(row.fees)}` : '—'}
                  </TableCell>
                  <TableCell align="right" sx={{ fontWeight: 600 }}>
                    {row.netInflow > 0 ? formatARS(row.netInflow) : '—'}
                  </TableCell>
                  <TableCell align="right" sx={{ color: 'text.secondary' }}>
                    {formatARS(row.cumulativeNet)}
                  </TableCell>
                  <TableCell align="right" sx={{ color: row.capitalExposed > 0 ? 'warning.main' : 'success.main' }}>
                    {formatARS(row.capitalExposed)}
                  </TableCell>
                  {reinvest && (
                    <TableCell align="right" sx={{ color: 'primary.main', fontWeight: 600 }}>
                      {formatARS(row.projectedToEnd)}
                    </TableCell>
                  )}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </CardContent>
    </Card>
  );
}
