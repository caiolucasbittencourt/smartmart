# SmartMart

![Python](https://img.shields.io/badge/python-3670A0?style=for-the-badge&logo=python&logoColor=ffdd54)
![FastAPI](https://img.shields.io/badge/FastAPI-005571?style=for-the-badge&logo=fastapi)
![SQLite](https://img.shields.io/badge/sqlite-%2307405e.svg?style=for-the-badge&logo=sqlite&logoColor=white)
![Pandas](https://img.shields.io/badge/pandas-%23150458.svg?style=for-the-badge&logo=pandas&logoColor=white)
![React](https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB)
![TypeScript](https://img.shields.io/badge/typescript-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/vite-%23646CFF.svg?style=for-the-badge&logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/tailwindcss-%2338B2AC.svg?style=for-the-badge&logo=tailwind-css&logoColor=white)

O projeto consiste em um dashboard analítico para visualização de métricas de vendas e gestão de produtos.

## Tecnologias

- **React** (Vite + TypeScript)
- **Tailwind CSS** (Estilização)
- **Recharts** (Gráficos)
- **Axios** (Integração API)
- **Lucide React** (Ícones)
- **Feature-Sliced Design** (Arquitetura de pastas)
- **Python** (FastAPI)
- **SQLite** (Banco de dados relacional)
- **SQLAlchemy** (ORM)
- **Pandas** (Processamento de dados CSV)

### Pré-requisitos
- Node.js (v18+)
- Python (v3.10+)

### Front-end

```bash
cd frontend
npm install
npm run dev
```

### Back-end

```bash
cd backend
python -m venv .venv

# Windows
.\.venv\Scripts\activate
# Linux/Mac
source .venv/bin/activate

pip install -r requirements.txt
uvicorn app.main:app --reload
```