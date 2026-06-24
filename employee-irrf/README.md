# 📋 Gestão de Funcionários — IRRF

Sistema web para gerenciamento de funcionários e cálculo automático do IRRF (Imposto de Renda Retido na Fonte).

---

## 🚀 Como rodar na sua máquina

### Pré-requisitos

Você precisa ter instalado:

- **Node.js** versão 16 ou superior → [nodejs.org](https://nodejs.org)
- **npm** (vem junto com o Node.js)

Para verificar se já está instalado, abra o terminal e digite:

```bash
node -v   # deve mostrar v16.x.x ou superior
npm -v    # deve mostrar 8.x.x ou superior
```

---

### Passo a passo

**1. Clone o repositório**

```bash
git clone <URL_DO_SEU_REPOSITÓRIO>
cd employee-irrf
```

Ou, se você baixou o arquivo ZIP, extraia e entre na pasta:

```bash
cd employee-irrf
```

**2. Instale as dependências**

```bash
npm install
```

Aguarde o download dos pacotes (pode levar 1–2 minutos na primeira vez).

**3. Inicie a aplicação**

```bash
npm start
```

A aplicação abrirá automaticamente no navegador em:

```
http://localhost:3000
```

---

## ✅ Funcionalidades implementadas

| Funcionalidade | Status |
|---|---|
| Cadastrar funcionário (Nome, CPF, Salário Bruto, Desc. Previdência, Dependentes) | ✅ |
| Editar funcionário cadastrado | ✅ |
| Excluir funcionário (com confirmação) | ✅ |
| Listar funcionários com todos os campos | ✅ |
| Filtrar por Nome | ✅ |
| Filtrar por CPF | ✅ |
| Cálculo automático do Salário Base IR | ✅ |
| Cálculo automático do Desconto IRRF | ✅ |
| Máscara automática no campo CPF | ✅ |
| Validação de formulário | ✅ |
| Layout responsivo (mobile) | ✅ |

---

## 🧮 Lógica de cálculo

### Salário Base IR
```
Salário Base IR = Salário Bruto − Desconto Previdência − (R$ 189,59 × Nº Dependentes)
```

### Desconto IRRF
```
Desconto IRRF = Salário Base IR × Alíquota − Parcela a Deduzir
```

### Tabela Progressiva IRRF

| Base de Cálculo | Alíquota | Parcela a Deduzir |
|---|---|---|
| Até R$ 2.259,20 | Isento | R$ 0,00 |
| De R$ 2.259,21 até R$ 2.826,65 | 7,5% | R$ 169,44 |
| De R$ 2.826,66 até R$ 3.751,05 | 15% | R$ 381,44 |
| De R$ 3.751,06 até R$ 4.664,68 | 22,5% | R$ 662,77 |
| Acima de R$ 4.664,68 | 27,5% | R$ 896,00 |

**Dedução por dependente:** R$ 189,59

---

## 🗂️ Estrutura do projeto

```
src/
├── components/
│   ├── EmployeeForm.tsx    # Formulário de cadastro/edição
│   ├── EmployeeTable.tsx   # Tabela de listagem + exclusão
│   └── FilterBar.tsx       # Filtros por nome e CPF
├── context/
│   └── EmployeeContext.tsx # Context API + useReducer (estado global)
├── types/
│   └── Employee.ts         # Interfaces TypeScript
├── utils/
│   └── irrfCalculator.ts   # Lógica de cálculo do IRRF
├── App.tsx                 # Componente raiz + orquestração
├── App.css                 # Estilos
└── index.tsx               # Entry point
```

---

## 🧪 Dados de teste

Um arquivo JSON com funcionários de exemplo está disponível em:

```
public/funcionarios-exemplo.json
```

Você pode usá-lo como referência para testar os cálculos manualmente.

---

## 🛠️ Tecnologias utilizadas

- **React 18** com **TypeScript**
- **Context API** + **useReducer** para gerenciamento de estado
- **CSS puro** (sem frameworks de estilo externos)
- **uuid** para geração de IDs únicos

---

## 💡 Scripts disponíveis

| Comando | Descrição |
|---|---|
| `npm start` | Inicia o servidor de desenvolvimento |
| `npm run build` | Gera a build otimizada para produção |
| `npm test` | Executa os testes |
