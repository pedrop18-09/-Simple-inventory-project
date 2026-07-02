import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import api from "../services/Api"
import { getErrorMessage } from "../utils/errorHandler"

function ProductDetailsPage(){
    const {id} = useParams()
    const [product, setProduct] = useState(null)
    const navigate = useNavigate()
    const [isEditing, setIsEditing] = useState(false)
    const unitMeasurement = [{label: "Grama", value: 0}, {label: "Quilograma", value: 1}, {label: "Mililitro", value: 2}, {label: "Litro", value: 3}]
    const [categories, setCategorires] = useState([])
    const [suppliers, setSuppliers] = useState([])
    const [editedProduct, setEditedProduct] = useState(null)
    const [productError, setProductError] = useState("")

    const getUnitLabel = (value) => {
        const unit = unitMeasurement.find(u => u.value === value)
        return unit ? unit.label : "Não informada"
    }

    function handleDelete(){
        if(window.confirm("Tem certeza que deseja excluir este produto?")) {
            api.delete(`/product/${id}`)
            .then(() => navigate("/home"))
            .catch((error) => console.log(error))
        }
    }
    
    function handleEdit(){
        setProductError("")
        api.put(`/product/${id}`, {
            name: editedProduct.name,
            description: editedProduct.description,
            quantity: editedProduct.quantity,
            price: editedProduct.price,
            unitMeasurement: Number(editedProduct.unitMeasurement),
            categoryId: editedProduct.categoryId,
            supplierId: editedProduct.supplierId
        })
        .then((response) =>{
            setProduct(response.data)
            setEditedProduct(response.data)
            setIsEditing(false)
            navigate("/home")
        })
        .catch((error) =>{
             setProductError(getErrorMessage(error, "Erro ao atualizar o produto"))
        })
    }

    useEffect(() => {
        api.get(`/product/${id}`)
        .then((response) => setProduct(response.data))
        .catch((error) => console.log(error))
    }, [id])

    useEffect(() =>{
        api.get("/category")
        .then((response) => setCategorires(response.data))
        .catch((error) => console.log(error))
    },[])

    useEffect(() =>{
        api.get("/supplier")
        .then((response) => setSuppliers(response.data))
        .catch((error) => console.log(error))
    },[])

    const inputStyle = "w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-slate-400 bg-white text-slate-800"
    const labelStyle = "block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1"

    return(
        <div className="min-h-screen bg-slate-50 pt-24 pb-12 px-4 flex justify-center items-start">
            {product && (
                <div className="w-full max-w-xl bg-white rounded-xl shadow-md border border-slate-200 p-6 md:p-8">
                    
                    {isEditing ? (
                        /* MODO DE EDIÇÃO */
                        <div className="space-y-4">
                            <h2 className="text-2xl font-bold text-slate-800 mb-4 border-b border-slate-100 pb-3">✏️ Editar Produto</h2>
                            
                            {productError && (
                                <div className="p-3 bg-red-50 border border-red-200 text-red-600 rounded-lg text-sm font-medium">
                                    {productError}
                                </div>
                            )}

                            <div>
                                <label className={labelStyle}>Nome do Produto</label>
                                <input type="text" className={inputStyle} value={editedProduct.name} onChange={(e) => setEditedProduct({...editedProduct, name: e.target.value})}/>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className={labelStyle}>Quantidade</label>
                                    <input type="number" className={inputStyle} value={editedProduct.quantity === 0 ? "" : editedProduct.quantity} onChange={(e) => setEditedProduct({...editedProduct, quantity: Number(e.target.value)})}/>
                                </div>
                                <div>
                                    <label className={labelStyle}>Preço (R$)</label>
                                    <input type="number" step="0.01" className={inputStyle} value={editedProduct.price === 0 ? "" : editedProduct.price} onChange={(e) => setEditedProduct({...editedProduct, price: Number(e.target.value)})}/>
                                </div>
                            </div>

                            <div>
                                <label className={labelStyle}>Descrição</label>
                                <input type="text" className={inputStyle} value={editedProduct.description} onChange={(e) => setEditedProduct({...editedProduct, description: e.target.value})}/>
                            </div>
                            
                            <div>
                                <label className={labelStyle}>Unidade de Medida</label>
                                <select className={inputStyle} value={editedProduct.unitMeasurement} onChange={(e) => setEditedProduct({...editedProduct, unitMeasurement : Number(e.target.value)})}>
                                    {unitMeasurement.map((unit) => (
                                        <option key={unit.value} value={unit.value}>{unit.label}</option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className={labelStyle}>Categoria</label>
                                <select className={inputStyle} value={editedProduct.categoryId ?? ""} onChange={(e) => setEditedProduct({...editedProduct, categoryId: e.target.value === "" ? null : e.target.value})}>
                                    <option value="">Sem categoria</option>
                                    {categories.map((category) => (
                                        <option key={category.id} value={category.id}>{category.name}</option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className={labelStyle}>Fornecedor</label>
                                <select className={inputStyle} value={editedProduct.supplierId ?? ""} onChange={(e) => setEditedProduct({...editedProduct, supplierId: e.target.value === "" ? null : e.target.value})}>
                                    <option value="">Sem fornecedor</option>
                                    {suppliers.map((supplier) => (
                                        <option key={supplier.id} value={supplier.id}>{supplier.name}</option>
                                    ))}
                                </select>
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
                            <div className="flex justify-between items-start border-b border-slate-100 pb-4 mb-4">
                                <div>
                                    <h2 className="text-2xl font-bold text-slate-900">{product.name}</h2>
                                    <p className="text-xs text-slate-400 mt-0.5">ID: {product.id}</p>
                                </div>
                                <span className="bg-slate-100 text-slate-700 text-xs font-bold px-2.5 py-1 rounded-full border border-slate-200">
                                    {getUnitLabel(product.unitMeasurement)}
                                </span>
                            </div>

                            <div className="grid grid-cols-2 gap-4 mb-6">
                                <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                                    <span className="block text-xs font-semibold text-slate-400 uppercase">Estoque Atual</span>
                                    <span className="text-xl font-bold text-slate-800">{product.quantity}</span>
                                </div>
                                <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                                    <span className="block text-xs font-semibold text-slate-400 uppercase">Preço Unitário</span>
                                    <span className="text-xl font-bold text-emerald-700">R$ {product.price.toFixed(2)}</span>
                                </div>
                            </div>

                            <div className="space-y-3 text-sm text-slate-600 mb-6">
                                <div className="py-2 border-b border-slate-50">
                                    <strong className="block text-xs uppercase tracking-wider text-slate-400 mb-0.5">Descrição:</strong>
                                    {product.description || <span className="italic text-slate-400">Nenhuma descrição informada.</span>}
                                </div>
                                <div className="py-2 border-b border-slate-50">
                                    <strong className="block text-xs uppercase tracking-wider text-slate-400 mb-0.5">Categoria:</strong>
                                    {product.categoryName || <span className="italic text-slate-400">Não Categorizado</span>}
                                </div>
                                <div className="py-2">
                                    <strong className="block text-xs uppercase tracking-wider text-slate-400 mb-0.5">Fornecedor Associado:</strong>
                                    {product.supplierName || <span className="italic text-slate-400">Nenhum fornecedor vinculado</span>}
                                </div>
                            </div>

                            <div className="flex justify-between items-center pt-4 border-t border-slate-100">
                                <button onClick={handleDelete} className="text-sm font-semibold text-red-600 hover:text-red-800 bg-red-50 hover:bg-red-100 px-4 py-2 rounded-lg transition-colors">
                                    Excluir Produto
                                </button>
                                <button onClick={() => { setEditedProduct(product); setIsEditing(true); }} className="px-5 py-2 text-sm font-medium text-white bg-slate-600 hover:bg-slate-700 rounded-lg shadow-sm transition-colors">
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

export default ProductDetailsPage