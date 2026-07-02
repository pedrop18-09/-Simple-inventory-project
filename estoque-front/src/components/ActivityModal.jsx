import { useEffect, useState } from "react"
import api from "../services/Api"

function ActivityModal() {
    const [audits, setAudits] = useState([])

    useEffect(() => {
        api.get("/audit")
            .then((response) => {
                setAudits(response.data)
            })
            .catch((error) => {
                console.log(error)
            })
    }, [])
    
    return (
        <div className="w-full max-w-4xl bg-white rounded-xl shadow-md border border-slate-200 p-6 mb-8">
            <h2 className="text-xl font-bold text-slate-800 mb-4 border-b border-slate-100 pb-2">
                Painel de Mudanças
            </h2>
            
            <div className="space-y-2 max-h-60 overflow-y-auto pr-2">
                {audits.length === 0 ? (
                    <p className="text-slate-500 text-sm italic py-4 text-center">Nenhuma ação foi feita!</p>
                ) : (
                    audits.map((audit) => (
                        <p 
                            key={audit.id} 
                            className="text-sm text-slate-700 bg-slate-50 p-3 rounded-md border border-slate-100 flex justify-between items-center"
                        >
                            <span>
                                <strong className="text-slate-900">{audit.entityName}</strong> {audit.description}
                            </span>
                            <span className="text-amber-600 font-medium text-xs whitespace-nowrap ml-4">
                                no dia {new Date(audit.date).toLocaleString("pt-BR")}
                            </span>
                        </p>
                    ))
                )}
            </div>
        </div>
    )
}

export default ActivityModal