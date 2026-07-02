import { PlusIcon } from "lucide-react"
import { useNavigate } from "react-router-dom"

function CreateButton(props) {
    const navigate = useNavigate()
    
    // Define uma cor padrão caso você queira variar entre o verde e o azul da imagem
    const isProduct = props.text.toLowerCase().includes("produto")
    const bgClass = isProduct 
        ? "bg-emerald-700 hover:bg-emerald-800" 
        : "bg-slate-600 hover:bg-slate-700"

    return (
        <button 
            onClick={() => navigate(props.to)}
            className={`flex items-center gap-2 text-white font-medium text-sm py-2 px-4 rounded shadow-sm transition-colors ${bgClass}`}
        > 
            <PlusIcon size={16} /> 
            {props.text} 
        </button>
    )
}

export default CreateButton