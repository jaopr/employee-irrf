import React, { useState } from 'react';
import { EmployeeProvider, useEmployees } from './context/EmployeeContext';
import EmployeeForm from './components/EmployeeForm';
import EmployeeTable from './components/EmployeeTable';
import FilterBar from './components/FilterBar';
import { Employee, EmployeeFormData } from './types/Employee';
import './App.css';

function Dashboard() {
  const { filteredEmployees, state, addEmployee, updateEmployee, deleteEmployee } =
    useEmployees();

  const [showForm, setShowForm] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);

  function handleAdd(data: EmployeeFormData) {
    addEmployee(data);
    setShowForm(false);
  }

  function handleUpdate(data: EmployeeFormData) {
    if (editingEmployee) {
      updateEmployee(editingEmployee.id, data);
      setEditingEmployee(null);
    }
  }

  function handleEdit(employee: Employee) {
    setEditingEmployee(employee);
    setShowForm(false);
  }

  function handleCancel() {
    setShowForm(false);
    setEditingEmployee(null);
  }

  const totalFuncionarios = state.employees.length;
  const totalIRRF = state.employees.reduce((sum, e) => sum + e.descontoIRRF, 0);
  const isentos = state.employees.filter((e) => e.descontoIRRF === 0).length;

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-brand">
          <div className="brand-logo">4tax</div>
          <div>
            <h1>Gestão de Funcionários</h1>
            <p>Controle de IRRF — Imposto de Renda Retido na Fonte</p>
          </div>
        </div>
        <button
          className="btn btn-primary"
          onClick={() => {
            setShowForm(true);
            setEditingEmployee(null);
          }}
        >
          Novo Funcionário
        </button>
      </header>

      <main className="app-main">
        <div className="stats-row">
          <div className="stat-card">
            <span className="stat-value">{totalFuncionarios}</span>
            <span className="stat-label">Funcionários</span>
          </div>
          <div className="stat-card">
            <span className="stat-value">{isentos}</span>
            <span className="stat-label">Isentos de IR</span>
          </div>
          <div className="stat-card">
            <span className="stat-value">
              {totalIRRF.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
            </span>
            <span className="stat-label">Total IRRF</span>
          </div>
        </div>

        <div className="section">
          <FilterBar />
          <div className="section-meta">
            <span className="result-count">
              {filteredEmployees.length} de {totalFuncionarios} funcionário
              {totalFuncionarios !== 1 ? 's' : ''}
            </span>
          </div>
          <EmployeeTable
            employees={filteredEmployees}
            onEdit={handleEdit}
            onDelete={deleteEmployee}
          />
        </div>
      </main>

      {(showForm || editingEmployee) && (
        <EmployeeForm
          onSubmit={showForm ? handleAdd : handleUpdate}
          onCancel={handleCancel}
          editingEmployee={editingEmployee}
        />
      )}
    </div>
  );
}

export default function App() {
  return (
    <EmployeeProvider>
      <Dashboard />
    </EmployeeProvider>
  );
}
