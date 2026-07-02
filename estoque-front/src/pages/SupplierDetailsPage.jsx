import { useEffect, useState } from "react"
import api from "../services/Api"
import { useNavigate, useParams } from "react-router-dom"
import { getErrorMessage } from "../utils/errorHandler"

function SupplierDetailsPage(){
    const navigate = useNavigate()
    const {id} = useParams()
    const [supplier, setSupplier] = useState(null)
    const [editedSupplier, setEditedSupplier] = useState(null)
    const [isEditing, setIsEditing] = useState(false)
    const [supplierError, setSupplierError] = useState("")

    function handleDelete(){
        if(window.confirm("Tem certeza que deseja excluir este fornecedor? Esta ação não pode ser desfeita.")) {
            api.delete(`/supplier/${id}`)
            .then(() => navigate("/home"))
            .catch((error) => console.log(error))
        }
    }

    function handleEdit(){
        setSupplierError("")
        api.put(`/supplier/${id}`, {
            name: editedSupplier.name,
            email: editedSupplier.email,
            phone: editedSupplier.phone,
            location: editedSupplier.location
        })
        .then((response) => {
            setSupplier(response.data)
            setIsEditing(false)
            navigate("/home")
        })
        .catch((error) =>{
             setSupplierError(getErrorMessage(error, "Erro ao atualizar o fornecedor"));
        })
    }

    useEffect(() => {
        api.get(`/supplier/${id}`)
        .then((response) => setSupplier(response.data))
        .catch((error) => console.log(error))
    }, [id])

    const inputStyle = "w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-slate-400 bg-white text-slate-800"
    const labelStyle = "block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1"

    return (
        <div className="min-h-screen bg-slate-50 pt-24 pb-12 px-4 flex justify-center items-start">
            {supplier && (
                <div className="w-full max-w-xl bg-white rounded-xl shadow-md border border-slate-200 p-6 md:p-8">
                    
                    {isEditing ? (
                        /* MODO DE EDIÇÃO */
                        <div className="space-y-4">
                            <h2 className="text-2xl font-bold text-slate-800 mb-4 border-b border-slate-100 pb-3">✏️ Editar Fornecedor</h2>

                            {supplierError && (
                                <div className="p-3 bg-red-50 border border-red-200 text-red-600 rounded-lg text-sm font-medium">
                                    {supplierError}
                                </div>
                            )}

                            <div>
                                <label className={labelStyle}>Nome da Empresa / Fornecedor</label>
                                <input type="text" className={inputStyle} value={editedSupplier.name} onChange={(e) => setEditedSupplier({...editedSupplier, name: e.target.value})}/>
                            </div>

                            <div>
                                <label className={labelStyle}>E-mail de Contato</label>
                                <input type="email" className={inputStyle} value={editedSupplier.email} onChange={(e) => setEditedSupplier({...editedSupplier, email: e.target.value})}/>
                            </div>

                            <div>
                                <label className={labelStyle}>Telefone Comercial</label>
                                <input type="text" className={inputStyle} value={editedSupplier.phone} onChange={(e) => setEditedSupplier({...editedSupplier, phone: e.target.value})}/>
                            </div>

                            <div>
                                <label className={labelStyle}>Localização (Cidade, Estado)</label>
                                <input type="text" className={inputStyle} value={editedSupplier.location} onChange={(e) => setEditedSupplier({...editedSupplier, location: e.target.value})}/>
                            </div>

                            <div className="pt-4 flex justify-end gap-3 border-t border-slate-100">
                                <button onClick={() => setIsEditing(false)} className="px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">
                                    Cancelar
                                </button>
                                <button onClick={handleEdit} className="px-5 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-sm transition-colors">
                                    Salvar Alterações
                                </button>
                            </div>
                        </div>
                    ) : (
                        /* MODO DE VISUALIZAÇÃO */
                        <div>
                            <div className="border-b border-slate-100 pb-4 mb-4">
                                <h2 className="text-2xl font-bold text-slate-900">{supplier.name}</h2>
                                <p className="text-xs text-slate-400 mt-0.5">ID Fornecedor: {supplier.id}</p>
                            </div>

                            <div className="space-y-4 text-sm text-slate-600 mb-6">
                                <div className="p-3 bg-slate-50 rounded-lg border border-slate-100">
                                    <strong className="text-slate-400 block text-xs uppercase tracking-wider mb-1">E-mail Corporativo</strong>
                                    <span className="text-slate-800 font-medium">{supplier.email || "Não informado"}</span>
                                </div>
                                
                                <div className="p-3 bg-slate-50 rounded-lg border border-slate-100">
                                    <strong className="text-slate-400 block text-xs uppercase tracking-wider mb-1">Telefone / Ramal</strong>
                                    <span className="text-slate-800 font-medium">{supplier.phone || "Não informado"}</span>
                                </div>

                                <div className="p-3 bg-slate-50 rounded-lg border border-slate-100">
                                    <strong className="text-slate-400 block text-xs uppercase tracking-wider mb-1">Sede / Localização</strong>
                                    <span className="text-slate-800 font-medium">{supplier.location || "Não informada"}</span>
                                </div>
                            </div>

                            <div className="flex justify-between items-center pt-4 border-t border-slate-100">
                                <button onClick={handleDelete} className="text-sm font-semibold text-red-600 hover:text-red-800 bg-red-50 hover:bg-red-100 px-4 py-2 rounded-lg transition-colors">
                                    Excluir Fornecedor
                                </button>
                                <button onClick={() => { setEditedSupplier(supplier); setIsEditing(true); }} className="px-5 py-2 text-sm font-medium text-white bg-slate-600 hover:bg-slate-700 rounded-lg shadow-sm transition-colors">
                                    Editar
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            )}
        </div>
    )
}

export default SupplierDetailsPage