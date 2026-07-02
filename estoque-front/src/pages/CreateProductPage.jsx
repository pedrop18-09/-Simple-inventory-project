import { useEffect, useState } from "react"
import api from "../services/Api"
import { useNavigate } from "react-router-dom"
import { getErrorMessage } from "../utils/errorHandler"

function CreateProductPage(){
    const navigate = useNavigate()
    const [categories, setCategories] = useState([])
    const [suppliers, setSuppliers] = useState([])
    const unitMeasurements = [{label: "Grama", value: 0}, {label: "Quilograma", value: 1}, {label: "Mililitro", value: 2}, {label: "Litro", value: 3}]
    const [form, setForm] = useState({
        name: "",
        description: "",
        quantity: 0,
        price: 0,
        unitMeasurement: 0,
        categoryId: null,
        supplierId: null,
    })
    const [showCategoryModal, setShowCategoryModal] = useState(false)
    const [newCategoryName, setNewCategoryName] = useState("")
    const [productError, setProductError] = useState("")
    const [categoryError, setCategoryError] = useState("")

    function handleCreate(){
        api.post("/product", form)
        .then(() => {
            navigate("/home")
        })
        .catch((error) => {
            setProductError(getErrorMessage(error, "Erro ao criar o produto"))
        })
    }

    function handleCreateCategory(){
        api.post("/category", { name: newCategoryName })
        .then((response) => {
            setCategories([...categories, response.data])
            setShowCategoryModal(false)
            setNewCategoryName("")
            setCategoryError("")
        })
        .catch((error) => setCategoryError(getErrorMessage(error, "Erro ao criar a categoria")))
    }

    useEffect(() =>{
        api.get("/category")
        .then((response) => setCategories(response.data))
        .catch((error) => console.log(error))
    }, [])
    
    useEffect(() => {
        api.get("/supplier")
        .then((response) => setSuppliers(response.data))
        .catch((error) => console.log(error))
    }, [])

    const inputStyle = "w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-slate-400 bg-white text-slate-800"

    return (
        <div className="min-h-screen bg-slate-50 pt-24 pb-12 px-4 flex justify-center items-start">
            <div className="w-full max-w-xl bg-white rounded-xl shadow-md border border-slate-200 p-6 md:p-8">
                <h2 className="text-2xl font-bold text-slate-800 mb-6 border-b border-slate-100 pb-3">📦 Cadastrar Novo Produto</h2>

                {productError && (
                    <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-600 rounded-lg text-sm font-medium">
                        {productError}
                    </div>
                )}
                
                <div className="space-y-4">
                    <div>
                        <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Nome do Produto</label>
                        <input type="text" placeholder="Ex: Tomate Italiano" className={inputStyle} value={form.name} onChange={(e) => setForm({...form, name: e.target.value})}/>
                    </div>
                    
                    <div>
                        <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Descrição</label>
                        <input type="text" placeholder="Digite uma breve descrição" className={inputStyle} value={form.description} onChange={(e) => setForm({...form, description: e.target.value})}/>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Quantidade</label>
                            <input type="number" placeholder="0" className={inputStyle} value={form.quantity === 0 ? "" : form.quantity} onChange={(e) => setForm({...form, quantity: Number(e.target.value)})}/>
                        </div>

                        <div>
                            <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Preço (R$)</label>
                            <input type="number" placeholder="0.00" step="0.01" className={inputStyle} value={form.price === 0 ? "" : form.price} onChange={(e) => setForm({...form, price: Number(e.target.value)})}/>
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Unidade de Medida</label>
                        <select className={inputStyle} value={form.unitMeasurement} onChange={(e) => setForm({...form, unitMeasurement: Number(e.target.value)})}>
                            {unitMeasurements.map((unit) => (
                                <option key={unit.value} value={unit.value}>{unit.label}</option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Categoria</label>
                        <div className="flex gap-2">
                            <select className={inputStyle} value={form.categoryId ?? ""} onChange={(e) => setForm({...form, categoryId: e.target.value === "" ? null : e.target.value})}>
                                <option key="default" value="">Selecione uma categoria</option>
                                {categories.map((category) => (
                                    <option key={category.id} value={category.id}>{category.name}</option>
                                ))}
                            </select>
                            <button 
                                type="button" 
                                onClick={() => setShowCategoryModal(true)}
                                className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold px-3 rounded-lg border border-slate-300 text-sm whitespace-nowrap transition-colors"
                            >
                                + Nova
                            </button>
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Fornecedor</label>
                        <select className={inputStyle} value={form.supplierId ?? ""} onChange={(e) => setForm({...form, supplierId: e.target.value === "" ? null : e.target.value})}>
                            <option key="default-supplier" value="">Selecione um(a) fornecedor(a)</option>
                            {suppliers.map((supplier) => (
                                <option key={supplier.id} value={supplier.id}>{supplier.name}</option>
                            ))}
                        </select>
                    </div>

                    <div className="pt-4 flex justify-end">
                        <button 
                            onClick={handleCreate}
                            className="w-full sm:w-auto bg-emerald-700 hover:bg-emerald-800 text-white font-medium py-2.5 px-6 rounded-lg shadow-sm transition-colors"
                        >
                            Salvar Produto
                        </button>
                    </div>
                </div>
            </div>

            {/* MODAL DE CATEGORIA COM BACKGROUND ESCURECIDO */}
            {showCategoryModal && (
                <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex justify-center items-center z-50 p-4">
                    <div className="bg-white rounded-xl shadow-xl border border-slate-200 p-6 w-full max-w-md animate-in fade-in zoom-in-95 duration-150">
                        <h3 className="text-lg font-bold text-slate-800 mb-4">Nova Categoria</h3>
                        
                        {categoryError && (
                            <div className="mb-3 p-2.5 bg-red-50 border border-red-200 text-red-600 rounded-lg text-xs font-medium">
                                {categoryError}
                            </div>
                        )}

                        <input 
                            type="text" 
                            value={newCategoryName}
                            placeholder="Digite o nome da categoria"
                            className={`${inputStyle} mb-4`}
                            onChange={(e) => setNewCategoryName(e.target.value)}
                        />
                        
                        <div className="flex justify-end gap-2">
                            <button 
                                onClick={() => setShowCategoryModal(false)}
                                className="px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
                            >
                                Cancelar
                            </button>
                            <button 
                                onClick={handleCreateCategory}
                                className="px-4 py-2 text-sm font-medium text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg shadow-sm transition-colors"
                            >
                                Criar
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

export default CreateProductPage