export interface CalculatorInput {
  basePrice: number;
  installments: number;
  installmentPrice: number;
  downPayment: number;
  tnaPercent: number;
  mpFeePercent: number;
  iibbPercent: number;
  defaultRatePercent: number;
  reinvest: boolean;
}

export interface MonthlyRow {
  month: number;
  inflow: number;
  fees: number;
  netInflow: number;
  cumulativeNet: number;
  projectedToEnd: number;
  capitalExposed: number;
}

export interface CalculatorResult {
  gross: number;
  mpFees: number;
  iibbCost: number;
  totalFees: number;
  net: number;
  opportunityCost: number;
  maxCapitalExposed: number;
  linearMargin: number;
  reinvestedTerminalValue: number;
  reinvestedMargin: number;
  irrMonthlyPercent: number;
  irrAnnualPercent: number;
  expectedMarginAfterDefault: number;
  rows: MonthlyRow[];
}

const round = (n: number) => Math.round(n * 100) / 100;

function irr(cashflow: number[], guess = 0.05): number {
  let r = guess;
  for (let i = 0; i < 200; i++) {
    let npv = 0;
    let dnpv = 0;
    for (let t = 0; t < cashflow.length; t++) {
      const cf = cashflow[t] ?? 0;
      const factor = (1 + r) ** t;
      npv += cf / factor;
      if (t > 0) dnpv -= (t * cf) / (factor * (1 + r));
    }
    if (Math.abs(npv) < 1e-6) return r;
    if (dnpv === 0) break;
    const next = r - npv / dnpv;
    if (!Number.isFinite(next)) break;
    r = next;
  }
  return r;
}

export function calculate(input: CalculatorInput): CalculatorResult {
  const {
    basePrice,
    installments,
    installmentPrice,
    downPayment,
    tnaPercent,
    mpFeePercent,
    iibbPercent,
    defaultRatePercent,
  } = input;

  const monthlyRate = tnaPercent / 100 / 12;
  const mpRate = mpFeePercent / 100;
  const iibbRate = iibbPercent / 100;

  const gross = installmentPrice * installments + downPayment;
  const mpFees = round(gross * mpRate);
  const iibbCost = round(gross * iibbRate);
  const totalFees = mpFees + iibbCost;
  const net = gross - totalFees;

  const opportunityCost = basePrice * (1 + monthlyRate) ** installments;
  const linearMargin = net - opportunityCost;

  const rows: MonthlyRow[] = [];
  const cashflow: number[] = [];

  const downPaymentNet = downPayment * (1 - mpRate - iibbRate);
  const installmentNet = installmentPrice * (1 - mpRate - iibbRate);

  let cumulative = downPaymentNet;
  let capitalExposed = basePrice - downPaymentNet;
  let terminalValue = 0;

  rows.push({
    month: 0,
    inflow: downPayment,
    fees: round(downPayment * (mpRate + iibbRate)),
    netInflow: round(downPaymentNet),
    cumulativeNet: round(cumulative),
    projectedToEnd: round(downPaymentNet * (1 + monthlyRate) ** installments),
    capitalExposed: round(capitalExposed),
  });
  terminalValue += downPaymentNet * (1 + monthlyRate) ** installments;
  cashflow.push(downPaymentNet - basePrice);

  for (let m = 1; m <= installments; m++) {
    cumulative += installmentNet;
    capitalExposed = Math.max(0, basePrice - cumulative);
    const monthsLeft = installments - m;
    const projection = installmentNet * (1 + monthlyRate) ** monthsLeft;

    rows.push({
      month: m,
      inflow: installmentPrice,
      fees: round(installmentPrice * (mpRate + iibbRate)),
      netInflow: round(installmentNet),
      cumulativeNet: round(cumulative),
      projectedToEnd: round(projection),
      capitalExposed: round(capitalExposed),
    });
    terminalValue += projection;
    cashflow.push(installmentNet);
  }

  const reinvestedTerminalValue = terminalValue;
  const reinvestedMargin = reinvestedTerminalValue - opportunityCost;

  const irrMonthly = irr(cashflow);
  const irrAnnualPercent = ((1 + irrMonthly) ** 12 - 1) * 100;

  const defaultRate = defaultRatePercent / 100;
  const avgRecovered = downPaymentNet + installmentNet * (installments / 2);
  const lossPerDefault = basePrice - avgRecovered;
  const expectedMarginAfterDefault = linearMargin - defaultRate * lossPerDefault;

  const maxCapitalExposed = Math.max(...rows.map((r) => r.capitalExposed));

  return {
    gross: round(gross),
    mpFees,
    iibbCost,
    totalFees: round(totalFees),
    net: round(net),
    opportunityCost: round(opportunityCost),
    maxCapitalExposed: round(maxCapitalExposed),
    linearMargin: round(linearMargin),
    reinvestedTerminalValue: round(reinvestedTerminalValue),
    reinvestedMargin: round(reinvestedMargin),
    irrMonthlyPercent: round(irrMonthly * 100),
    irrAnnualPercent: round(irrAnnualPercent),
    expectedMarginAfterDefault: round(expectedMarginAfterDefault),
    rows,
  };
}

export const DEFAULT_INPUT: CalculatorInput = {
  basePrice: 804000,
  installments: 6,
  installmentPrice: 170000,
  downPayment: 0,
  tnaPercent: 28,
  mpFeePercent: 6,
  iibbPercent: 3.5,
  defaultRatePercent: 5,
  reinvest: true,
};

export const formatARS = (value: number): string =>
  new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS',
    maximumFractionDigits: 0,
  }).format(value);

export const formatPercent = (value: number): string =>
  `${value.toFixed(2)}%`;
