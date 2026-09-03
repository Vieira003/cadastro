import { useState } from 'react';
import Header from './components/Header';
import MenuLateral from './components/MenuLateral';
import Conteudo from './components/Conteudo';
import UnidadeMedida from './components/cadastros/UnidadeMedida';
import Medicoes from './components/cadastros/Medicoes';
import Unidades from './components/cadastros/Unidades';
import TipoInformaçao from './components/cadastros/TipoInformaçao';
import Indicadores from './components/cadastros/Indicadores';
import Equipamentos from './components/cadastros/Equipamento';
import Safras from './components/cadastros/Safras';
import Funcionarios from './components/cadastros/Funcionarios';
import './App.css';

function App() {
  const [menuAberto, setMenuAberto] = useState(true);
  const [tela, setTela] = useState('inicio');

  function alterarMenu() {
    setMenuAberto(!menuAberto);
  }

  return (
    <>
      <Header />

      <div className="layout">
        <MenuLateral
          aberto={menuAberto}
          setTela={setTela}
        />

        <main className="area-conteudo">
          <div className="p-3 border-bottom bg-white">
            <button
              className="btn btn-primary"
              onClick={alterarMenu}
            >
              ☰ Menu
            </button>
          </div>

          {tela === 'inicio' && <Conteudo />}
          {tela === 'unidadeMedida' && <UnidadeMedida />}
          {tela === 'medicoes' && <Medicoes />}
          {tela === 'unidades' && <Unidades />}
          {tela === 'tipo-informacao' && <TipoInformaçao />}
          {tela === 'indicadores' && <Indicadores />}
          {tela === 'equipamentos' && <Equipamentos />}
          {tela === 'safras' && <Safras />}
          {tela === 'funcionarios' && <Funcionarios />}
        </main>
      </div>
    </>
  );
}

export default App;
