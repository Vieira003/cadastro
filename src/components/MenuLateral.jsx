import { useState } from 'react';

function MenuLateral({ aberto, setTela }) {
  const [cadastraAberto, setCadastraAberto] = useState(false);

  function alterarCadastro() {
    setCadastraAberto(!cadastraAberto);
  }

  return (
    <aside
      className={`menu-lateral bg-dark text-white ${
        aberto ? 'aberto' : 'fechado'
      }`}
    >
      <h2 className="h6 text-uppercase mb-3">Menu</h2>

      <div className="d-grid gap-2">
        <button
          className="btn btn-outline-light text-start"
          onClick={() => setTela('inicio')}
        >
          Início
        </button>

        <button
          className="btn btn-outline-light text-start"
          onClick={alterarCadastro}
        >
          Cadastro {cadastraAberto ? '▲' : '▼'}
        </button>

        {cadastraAberto && (
          <div className="ms-3 d-grid gap-2">
            <button
              className="btn btn-sm btn-dark text-start"
              onClick={() => setTela('equipamentos')}
            >
              Equipamentos
            </button>

            <button
              className="btn btn-sm btn-dark text-start"
              onClick={() => setTela('indicadores')}
            >
              Indicadores
            </button>

            <button
              className="btn btn-sm btn-dark text-start"
              onClick={() => setTela('medicoes')}
            >
              Medicoes
            </button>

            <button
              className="btn btn-sm btn-dark text-start"
              onClick={() => setTela('safras')}
            >
              Safras
            </button>

            <button
              className="btn btn-sm btn-dark text-start"
              onClick={() => setTela('tipo-informacao')}
            >
              Tipo de Informação
            </button>

            <button
              className="btn btn-sm btn-dark text-start"
              onClick={() => setTela('unidades')}
            >
              Unidades
            </button>

            <button
              className="btn btn-sm btn-dark text-start"
              onClick={() => setTela('unidadeMedida')}
            >
              Unidade de Medida
            </button>
            <button
              className="btn btn-sm btn-dark text-start"
              onClick={() => setTela('funcionarios')}
            >
              Funcionários
            </button>
          </div>
        )}
      </div>
    </aside>
  );
}

export default MenuLateral;
