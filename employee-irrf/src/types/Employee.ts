export interface Employee {
  id: string;
  nome: string;
  cpf: string;
  salarioBruto: number;
  descontoPrevidencia: number;
  numeroDependentes: number;
  salarioBaseIR: number;
  descontoIRRF: number;
}

export interface EmployeeFormData {
  nome: string;
  cpf: string;
  salarioBruto: string;
  descontoPrevidencia: string;
  numeroDependentes: string;
}

export interface IrrfBracket {
  min: number;
  max: number | null;
  aliquota: number;
  parcelaADeduzir: number;
}
