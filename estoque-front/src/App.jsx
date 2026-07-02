import './App.css'
import EntityList from './components/EntityList.jsx';
import Header from './components/Header.jsx'
import ActivityModal from './components/ActivityModal.jsx';

function App() {
  return (
    // min-h-screen garante que o fundo cubra toda a tela, e bg-slate-50 traz o tom cinza-claro profissional
    <div className="min-h-screen bg-slate-50 w-full pb-12">
      
      {/* Header travado no topo */}
      <Header />

      {/* Container principal: centraliza tudo e dá o espaçamento por causa do header fixo */}
      <main className="pt-24 px-4 md:px-6 max-w-6xl mx-auto flex flex-col items-center w-full">
        
        {/* Painel de Mudanças centralizado no topo */}
        <ActivityModal />

        {/* Container das Listas: 
            grid-cols-1 em telas celulares (uma embaixo da outra) 
            md:grid-cols-2 em telas maiores (uma ao lado da outra) 
            gap-8 cria o espaçamento perfeito entre elas */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full items-start">
          
          <EntityList
            title="Produtos"
            endpoint="/product"
            detailRoute="/product"
          />

          <EntityList
            title="Fornecedores"
            endpoint="/supplier"
            detailRoute="/supplier"
          />
          
        </div>

      </main>
    </div>
  );
}

export default App;