import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/Api";
// Importando um ícone sutil de lupa para a barra de pesquisa
import { SearchIcon } from "lucide-react";

function EntityList({ title, endpoint, detailRoute }) {
    const [items, setItems] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        api.get(endpoint)
            .then((response) => {
                setItems(response.data);
            })
            .catch((error) => {
                console.log(error);
            });
    }, [endpoint]);

    // Filtra a lista com base no texto digitado (ignora maiúsculas/minúsculas)
    const filteredItems = items.filter((item) =>
        item.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="w-full bg-white rounded-xl shadow-md border border-slate-200 overflow-hidden">
            {/* CABEÇALHO DA LISTA */}
            <div className="p-5 border-b border-slate-100 bg-slate-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <h2 className="text-xl font-bold text-slate-800">{title}</h2>
                
                {/* BARRA DE PESQUISA INTEGRADA */}
                <div className="relative flex items-center">
                    <SearchIcon className="absolute left-3 text-slate-400 w-4 h-4 pointer-events-none" />
                    <input
                        type="text"
                        placeholder={`Buscar ${title.toLowerCase()}...`}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full sm:w-64 pl-9 pr-4 py-1.5 bg-white border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-slate-400 text-slate-800 placeholder-slate-400 transition-all"
                    />
                </div>
            </div>

            {/* CORPO DA LISTA */}
            <div className="divide-y divide-slate-100">
                {filteredItems.length === 0 ? (
                    <p className="p-5 text-slate-500 text-sm italic text-center">
                        {searchTerm 
                            ? "Nenhum resultado encontrado para a busca." 
                            : `Nenhum(a) ${title.toLowerCase()} cadastrado(a).`
                        }
                    </p>
                ) : (
                    filteredItems.map((item) => (
                        <div 
                            key={item.id} 
                            className="flex justify-between items-center p-4 hover:bg-slate-50/80 transition-colors"
                        >
                            <span className="text-slate-700 font-medium text-sm">{item.name}</span>

                            <button
                                onClick={() => navigate(`${detailRoute}/${item.id}`)}
                                className="text-sm font-semibold text-slate-500 hover:text-slate-800 bg-slate-100 hover:bg-slate-200 py-1.5 px-3 rounded-md transition-colors"
                            >
                                Detalhes
                            </button>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}

export default EntityList;