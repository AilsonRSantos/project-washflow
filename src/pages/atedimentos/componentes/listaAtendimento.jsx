import "./listaAtendimento.css";
import { FaEye } from "react-icons/fa";
import { IoPencil } from "react-icons/io5";
import { ImBin } from "react-icons/im";
const ListaAtendimento = function ({ dados }) {



  return (
    <div className="container-lista">
      <div className="cabeca-lista">
        <span>#</span>
        <span>Cliente</span>
        <span>Veículo</span>
        <span>Serviço</span>
        <span>Status</span>
        <span>Data/Hora</span>
        <span>Ações</span>
      </div>
      <div className="container-atendimentos">
        {dados.map((atendimento) => 
          <div className="lista" key={atendimento.id}>
            <span className="item-lista">{atendimento.id}</span>
            <span className="item-lista">{atendimento.cliente}</span>
            <span className="item-lista">{atendimento.veiculo}</span>
            <span className="item-lista">{atendimento.servico}</span>
            <span className="item-lista">{atendimento.status ? "Concluído" : "Em Andamento"}</span>
            <span className="item-lista">{atendimento.data}</span>
            <span className="item-lista acoes">
              <button ><FaEye color="#05A6A6"/></button>
              <button><IoPencil color="#797979af"/></button>
              <button><ImBin color="#ff0000ff"/></button>
            </span>
          </div>
        )}
      </div>
      <div className="rodape-lista"></div>
    </div>
  );
};

export default ListaAtendimento;
