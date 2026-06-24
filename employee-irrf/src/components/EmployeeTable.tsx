import React, { useState } from 'react';
import { Employee } from '../types/Employee';
import { formatCurrency, formatCPF } from '../utils/irrfCalculator';

interface Props {
  employees: Employee[];
  onEdit: (employee: Employee) => void;
  onDelete: (id: string) => void;
}

export default function EmployeeTable({ employees, onEdit, onDelete }: Props) {
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  function handleDeleteClick(id: string) {
    setConfirmDeleteId(id);
  }

  function handleConfirmDelete() {
    if (confirmDeleteId) {
      onDelete(confirmDeleteId);
      setConfirmDeleteId(null);
    }
  }

  if (employees.length === 0) {
    return (
      <div className="empty-state">
        
        <p>Nenhum funcionário cadastrado.</p>
        <p className="empty-hint">Clique em "Novo Funcionário" para começar.</p>
      </div>
    );
  }

  return (
    <>
      <div className="table-wrapper">
        <table className="employee-table">
          <thead>
            <tr>
              <th>Nome</th>
              <th>CPF</th>
              <th>Salário Bruto</th>
              <th>Desc. Previdência</th>
              <th>Dependentes</th>
              <th>Desc. IRRF</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((emp) => (
              <tr key={emp.id}>
                <td data-label="Nome">
                  <span className="employee-name">{emp.nome}</span>
                </td>
                <td data-label="CPF">{formatCPF(emp.cpf)}</td>
                <td data-label="Salário Bruto">{formatCurrency(emp.salarioBruto)}</td>
                <td data-label="Desc. Previdência">{formatCurrency(emp.descontoPrevidencia)}</td>
                <td data-label="Dependentes">
                  <span className="badge">{emp.numeroDependentes}</span>
                </td>
                <td data-label="Desc. IRRF">
                  <span className={emp.descontoIRRF === 0 ? 'irrf-isento' : 'irrf-value'}>
                    {emp.descontoIRRF === 0 ? 'Isento' : formatCurrency(emp.descontoIRRF)}
                  </span>
                </td>
                <td data-label="Ações">
                  <div className="action-buttons">
                    <button
                      className="btn-action btn-edit"
                      onClick={() => onEdit(emp)}
                      title="Editar"
                    >
                      Editar
                    </button>
                    <button
                      className="btn-action btn-delete"
                      onClick={() => handleDeleteClick(emp.id)}
                      title="Excluir"
                    >
                      Excluir
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {confirmDeleteId && (
        <div className="modal-overlay">
          <div className="modal modal-small">
            <div className="modal-header">
              <h2>Confirmar exclusão</h2>
            </div>
            <p style={{ padding: '0 1.5rem' }}>
              Tem certeza que deseja excluir este funcionário? Esta ação não pode ser desfeita.
            </p>
            <div className="modal-footer">
              <button
                className="btn btn-secondary"
                onClick={() => setConfirmDeleteId(null)}
              >
                Cancelar
              </button>
              <button className="btn btn-danger" onClick={handleConfirmDelete}>
                Excluir
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
