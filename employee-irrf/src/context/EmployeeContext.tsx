import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { Employee, EmployeeFormData } from '../types/Employee';
import {
  calcularSalarioBaseIR,
  calcularDescontoIRRF,
} from '../utils/irrfCalculator';

// ── State ────────────────────────────────────────────────────────────────────

interface EmployeeState {
  employees: Employee[];
  filterNome: string;
  filterCPF: string;
}

const initialState: EmployeeState = {
  employees: [],
  filterNome: '',
  filterCPF: '',
};

// ── Actions ──────────────────────────────────────────────────────────────────

type Action =
  | { type: 'ADD_EMPLOYEE'; payload: EmployeeFormData }
  | { type: 'UPDATE_EMPLOYEE'; payload: { id: string; data: EmployeeFormData } }
  | { type: 'DELETE_EMPLOYEE'; payload: string }
  | { type: 'SET_FILTER_NOME'; payload: string }
  | { type: 'SET_FILTER_CPF'; payload: string };

// ── Helpers ──────────────────────────────────────────────────────────────────

function buildEmployee(id: string, data: EmployeeFormData): Employee {
  const salarioBruto = parseFloat(data.salarioBruto) || 0;
  const descontoPrevidencia = parseFloat(data.descontoPrevidencia) || 0;
  const numeroDependentes = parseInt(data.numeroDependentes) || 0;

  const salarioBaseIR = calcularSalarioBaseIR(
    salarioBruto,
    descontoPrevidencia,
    numeroDependentes
  );
  const descontoIRRF = calcularDescontoIRRF(salarioBaseIR);

  return {
    id,
    nome: data.nome.trim(),
    cpf: data.cpf.replace(/\D/g, ''),
    salarioBruto,
    descontoPrevidencia,
    numeroDependentes,
    salarioBaseIR,
    descontoIRRF,
  };
}

// ── Reducer ──────────────────────────────────────────────────────────────────

function employeeReducer(state: EmployeeState, action: Action): EmployeeState {
  switch (action.type) {
    case 'ADD_EMPLOYEE':
      return {
        ...state,
        employees: [
          ...state.employees,
          buildEmployee(uuidv4(), action.payload),
        ],
      };

    case 'UPDATE_EMPLOYEE':
      return {
        ...state,
        employees: state.employees.map((emp) =>
          emp.id === action.payload.id
            ? buildEmployee(emp.id, action.payload.data)
            : emp
        ),
      };

    case 'DELETE_EMPLOYEE':
      return {
        ...state,
        employees: state.employees.filter((emp) => emp.id !== action.payload),
      };

    case 'SET_FILTER_NOME':
      return { ...state, filterNome: action.payload };

    case 'SET_FILTER_CPF':
      return { ...state, filterCPF: action.payload };

    default:
      return state;
  }
}

// ── Context ──────────────────────────────────────────────────────────────────

interface EmployeeContextValue {
  state: EmployeeState;
  filteredEmployees: Employee[];
  addEmployee: (data: EmployeeFormData) => void;
  updateEmployee: (id: string, data: EmployeeFormData) => void;
  deleteEmployee: (id: string) => void;
  setFilterNome: (value: string) => void;
  setFilterCPF: (value: string) => void;
}

const EmployeeContext = createContext<EmployeeContextValue | undefined>(
  undefined
);

export function EmployeeProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(employeeReducer, initialState);

  const filteredEmployees = state.employees.filter((emp) => {
    const nomeMatch = emp.nome
      .toLowerCase()
      .includes(state.filterNome.toLowerCase());
    const cpfMatch = emp.cpf.includes(state.filterCPF.replace(/\D/g, ''));
    return nomeMatch && cpfMatch;
  });

  const addEmployee = (data: EmployeeFormData) =>
    dispatch({ type: 'ADD_EMPLOYEE', payload: data });

  const updateEmployee = (id: string, data: EmployeeFormData) =>
    dispatch({ type: 'UPDATE_EMPLOYEE', payload: { id, data } });

  const deleteEmployee = (id: string) =>
    dispatch({ type: 'DELETE_EMPLOYEE', payload: id });

  const setFilterNome = (value: string) =>
    dispatch({ type: 'SET_FILTER_NOME', payload: value });

  const setFilterCPF = (value: string) =>
    dispatch({ type: 'SET_FILTER_CPF', payload: value });

  return (
    <EmployeeContext.Provider
      value={{
        state,
        filteredEmployees,
        addEmployee,
        updateEmployee,
        deleteEmployee,
        setFilterNome,
        setFilterCPF,
      }}
    >
      {children}
    </EmployeeContext.Provider>
  );
}

export function useEmployees(): EmployeeContextValue {
  const ctx = useContext(EmployeeContext);
  if (!ctx) throw new Error('useEmployees must be used within EmployeeProvider');
  return ctx;
}
