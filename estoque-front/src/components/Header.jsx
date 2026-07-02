import CreateButton from "./buttons/CreateButton"

function Header() {
    return (
        // O 'fixed' fixa o elemento na tela, 'top-0' e 'left-0' travam no topo, e 'z-50' garante que fique por cima de tudo ao scrollar
        <header className="fixed top-0 left-0 w-full bg-white/90 backdrop-blur-sm border-b border-slate-200 shadow-sm z-50">
            <div className="max-w-6xl mx-auto px-6 h-16 flex justify-between items-center">
                
                {/* Título/Logo do sistema alinhado à esquerda */}
                <h1 className="text-xl font-bold text-slate-800 tracking-tight flex items-center gap-2">
                    📦 <span className="hidden sm:inline">Controle de Estoque</span>
                </h1>
                
                {/* Botões alinhados totalmente à direita */}
                <div className="flex gap-3">
                    <CreateButton text="Criar produto" to="/createproduct" />
                    <CreateButton text="Criar fornecedor" to="/createsupplier" />
                </div>
                
            </div>
        </header>
    )
}

export default Header