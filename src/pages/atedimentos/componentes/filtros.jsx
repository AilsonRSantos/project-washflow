import "./filtros.css"
import { FiFilter } from "react-icons/fi";


const CardFiltros = function({listaAtendimentos}) {
    return (
        <div className="card-Filtros">
            <div className="tittle-Card">
                <FiFilter/>
                <h1>Filtros</h1>
            </div>
            <div className="containerInputs">
                <select name="status" id="status-select" className="estilo-Inputs">
                    <option value="">Todos os Status</option>
                    <option value="concluido">Concluido</option>
                    <option value="em andamento">Em andamento</option>
                </select>

                <select name="servicos" id="servico-select" className="estilo-Inputs">
                    <option value="">Todos os serviços</option>
                    {/* tem que receber todos os serviços */}
                </select>
                <input type="text" name="filtro" id="filtro" placeholder="Buscar..." />
            </div>
        </div>
    )
}


export default CardFiltros