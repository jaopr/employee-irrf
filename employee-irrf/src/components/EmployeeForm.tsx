import React, { useState, useEffect } from 'react';
import { Employee, EmployeeFormData } from '../types/Employee';
import { maskCPF } from '../utils/irrfCalculator';

interface Props {
  onSubmit: (data: EmployeeFormData) => void;
  onCancel: () => void;
  editingEmployee?: Employee | null;
}

const emptyForm: EmployeeFormData = {
  nome: '',
  cpf: '',
  salarioBruto: '',
  descontoPrevidencia: '',
  numeroDependentes: '',
};

function validateCPF(cpf: string): boolean {
  const digits = cpf.replace(/\D/g, '');
  return digits.length === 11;
}

export default function EmployeeForm({ onSubmit, onCancel, editingEmployee }: Props) {
  const [form, setForm] = useState<EmployeeFormData>(emptyForm);
  const [errors, setErrors] = useState<Partial<EmployeeFormData>>({});

  useEffect(() => {
    if (editingEmployee) {
      setForm({
        nome: editingEmployee.nome,
        cpf: maskCPF(editingEmployee.cpf),
        salarioBruto: editingEmployee.salarioBruto.toString(),
        descontoPrevidencia: editingEmployee.descontoPrevidencia.toString(),
        numeroDependentes: editingEmployee.numeroDependentes.toString(),
      });
    } else {
      setForm(emptyForm);
    }
    setErrors({});
  }, [editingEmployee]);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    if (name === 'cpf') {
      setForm((prev) => ({ ...prev, cpf: maskCPF(value) }));
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }
    setErrors((prev) => ({ ...prev, [name]: '' }));
  }

  function validate(): boolean {
    const newErrors: Partial<EmployeeFormData> = {};
    if (!form.nome.trim()) newErrors.nome = 'Nome é obrigatório';
    if (!validateCPF(form.cpf)) newErrors.cpf = 'CPF inválido (deve ter 11 dígitos)';
    if (!form.salarioBruto || parseFloat(form.salarioBruto) <= 0)
      newErrors.salarioBruto = 'Salário bruto deve ser maior que zero';
    if (form.descontoPrevidencia === '' || parseFloat(form.descontoPrevidencia) < 0)
      newErrors.descontoPrevidencia = 'Desconto inválido';
    if (form.numeroDependentes === '' || parseInt(form.numeroDependentes) < 0)
      newErrors.numeroDependentes = 'Número de dependentes inválido';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (validate()) {
      onSubmit(form);
      setForm(emptyForm);
    }
  }

  return (
    <div className="modal-overlay">
      <div className="modal">
        <div className="modal-header">
          <h2>{editingEmployee ? 'Editar Funcionário' : 'Novo Funcionário'}</h2>
          <button className="btn-icon" onClick={onCancel} aria-label="Fechar">✕</button>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-grid">
            <div className="field full">
              <label htmlFor="nome">Nome completo</label>
              <input
                id="nome"
                name="nome"
                type="text"
                value={form.nome}
                onChange={handleChange}
                placeholder="Ex: João da Silva"
                className={errors.nome ? 'error' : ''}
              />
              {errors.nome && <span className="field-error">{errors.nome}</span>}
            </div>

            <div className="field">
              <label htmlFor="cpf">CPF</label>
              <input
                id="cpf"
                name="cpf"
                type="text"
                value={form.cpf}
                onChange={handleChange}
                placeholder="000.000.000-00"
                className={errors.cpf ? 'error' : ''}
              />
              {errors.cpf && <span className="field-error">{errors.cpf}</span>}
            </div>

            <div className="field">
              <label htmlFor="salarioBruto">Salário Bruto (R$)</label>
              <input
                id="salarioBruto"
                name="salarioBruto"
                type="number"
                min="0"
                step="0.01"
                value={form.salarioBruto}
                onChange={handleChange}
                placeholder="0,00"
                className={errors.salarioBruto ? 'error' : ''}
              />
              {errors.salarioBruto && <span className="field-error">{errors.salarioBruto}</span>}
            </div>

            <div className="field">
              <label htmlFor="descontoPrevidencia">Desconto Previdência (R$)</label>
              <input
                id="descontoPrevidencia"
                name="descontoPrevidencia"
                type="number"
                min="0"
                step="0.01"
                value={form.descontoPrevidencia}
                onChange={handleChange}
                placeholder="0,00"
                className={errors.descontoPrevidencia ? 'error' : ''}
              />
              {errors.descontoPrevidencia && (
                <span className="field-error">{errors.descontoPrevidencia}</span>
              )}
            </div>

            <div className="field">
              <label htmlFor="numeroDependentes">Nº de Dependentes</label>
              <input
                id="numeroDependentes"
                name="numeroDependentes"
                type="number"
                min="0"
                step="1"
                value={form.numeroDependentes}
                onChange={handleChange}
                placeholder="0"
                className={errors.numeroDependentes ? 'error' : ''}
              />
              {errors.numeroDependentes && (
                <span className="field-error">{errors.numeroDependentes}</span>
              )}
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onCancel}>
              Cancelar
            </button>
            <button type="submit" className="btn btn-primary">
              {editingEmployee ? 'Salvar alterações' : 'Cadastrar'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
