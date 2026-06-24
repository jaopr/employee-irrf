import { IrrfBracket } from '../types/Employee';

export const DEDUCAO_POR_DEPENDENTE = 189.59;

export const TABELA_IRRF: IrrfBracket[] = [
  { min: 0,       max: 2259.20, aliquota: 0,     parcelaADeduzir: 0 },
  { min: 2259.21, max: 2826.65, aliquota: 0.075, parcelaADeduzir: 169.44 },
  { min: 2826.66, max: 3751.05, aliquota: 0.15,  parcelaADeduzir: 381.44 },
  { min: 3751.06, max: 4664.68, aliquota: 0.225, parcelaADeduzir: 662.77 },
  { min: 4664.69, max: null,    aliquota: 0.275, parcelaADeduzir: 896.00 },
];

export function calcularSalarioBaseIR(
  salarioBruto: number,
  descontoPrevidencia: number,
  numeroDependentes: number
): number {
  const deducaoDependentes = DEDUCAO_POR_DEPENDENTE * numeroDependentes;
  const base = salarioBruto - descontoPrevidencia - deducaoDependentes;
  return Math.max(0, base);
}

export function calcularDescontoIRRF(salarioBaseIR: number): number {
  // "Acima de 4664,68" significa > 4664,68; as demais faixas usam >= min.
  // A última faixa não tem max, então é capturada pelo max === null.
  const faixa = TABELA_IRRF.find((b) => {
    if (b.max === null) return salarioBaseIR > 4664.68;
    return salarioBaseIR >= b.min && salarioBaseIR <= b.max;
  });

  if (!faixa || faixa.aliquota === 0) return 0;

  const desconto = salarioBaseIR * faixa.aliquota - faixa.parcelaADeduzir;
  return Math.max(0, desconto);
}

export function formatCurrency(value: number): string {
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

export function formatCPF(cpf: string): string {
  const digits = cpf.replace(/\D/g, '');
  if (digits.length !== 11) return cpf;
  return digits.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
}

export function maskCPF(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 11);
  if (digits.length <= 3) return digits;
  if (digits.length <= 6) return `${digits.slice(0, 3)}.${digits.slice(3)}`;
  if (digits.length <= 9) return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6)}`;
  return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6, 9)}-${digits.slice(9)}`;
}
