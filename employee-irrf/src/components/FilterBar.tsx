import React from 'react';
import { maskCPF } from '../utils/irrfCalculator';
import { useEmployees } from '../context/EmployeeContext';

export default function FilterBar() {
  const { state, setFilterNome, setFilterCPF } = useEmployees();

  return (
    <div className="filter-bar">
      <div className="filter-field">
        <label htmlFor="filterNome">Filtrar por nome</label>
        <input
          id="filterNome"
          type="text"
          value={state.filterNome}
          onChange={(e) => setFilterNome(e.target.value)}
          placeholder="Digite o nome..."
        />
      </div>
      <div className="filter-field">
        <label htmlFor="filterCPF">Filtrar por CPF</label>
        <input
          id="filterCPF"
          type="text"
          value={state.filterCPF}
          onChange={(e) => setFilterCPF(maskCPF(e.target.value))}
          placeholder="000.000.000-00"
        />
      </div>
    </div>
  );
}
