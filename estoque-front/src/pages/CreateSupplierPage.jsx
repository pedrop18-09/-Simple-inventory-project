import { useState } from "react"
import api from "../services/Api"
import { useNavigate } from "react-router-dom"
import { getErrorMessage } from "../utils/errorHandler"

function CreateSupplierPage(){
    const navigate = useNavigate()
    const [form, setForm] = useState({
        name: "",
        email: "",
        phone: "",
        location: ""
    })
    const [supplierError, setSupplierError] = useState("")

    function handleCreate(){
        api.post("/supplier", form)
        .then(() => {
            navigate("/home")
        })
        .catch((error) => {
            setSupplierError(getErrorMessage(error, "Erro ao criar o fornecedor"))
        })
    }
    
    const inputStyle = "w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-slate-400 bg-white text-slate-800"

    return(
        <div className="min-h-screen bg-slate-50 pt-24 pb-12 px-4 flex justify-center items-start">
            <div className="w-full max-w-xl bg-white rounded-xl shadow-md border border-slate-200 p-6 md:p-8">
                <h2 className="text-2xl font-bold text-slate-800 mb-6 border-b border-slate-100 pb-3">🏢 Cadastrar Novo Fornecedor</h2>

                {supplierError && (
                    <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-600 rounded-lg text-sm font-medium">
                        {supplierError}
                    </div>
                )}

                <div className="space-y-4">
                    <div>
                        <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Nome da Empresa / Fornecedor</label>
                        <input type="text" placeholder="Ex: Distribuidora Vale Verde" className={inputStyle} value={form.name} onChange={(e) => setForm({...form , name: e.target.value})}/>
                    </div>

                    <div>
                        <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">E-mail de Contato</label>
                        <input type="email" placeholder="contato@empresa.com" className={inputStyle} value={form.email} onChange={(e) => setForm({...form , email: e.target.value})}/>
                    </div>

                    <div>
                        <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Telefone / Comercial</label>
                        <input type="text" placeholder="(00) 00000-0000" className={inputStyle} value={form.phone} onChange={(e) => setForm({...form , phone: e.target.value})}/>
                    </div>

                    <div>
                        <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Localização (Cidade, Estado)</label>
                        <input type="text" placeholder="Ex: Marília, SP" className={inputStyle} value={form.location} onChange={(e) => setForm({...form , location: e.target.value})}/>
                    </div>

                    <div className="pt-4 flex justify-end">
                        <button 
                            onClick={handleCreate}
                            className="w-full sm:w-auto bg-slate-600 hover:bg-slate-700 text-white font-medium py-2.5 px-6 rounded-lg shadow-sm transition-colors"
                        >
                            Salvar Fornecedor
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default CreateSupplierPage