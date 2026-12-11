

import { CiCircleCheck} from "react-icons/ci";
import { FaPauseCircle } from "react-icons/fa";
import { HiClipboardList } from "react-icons/hi";

const CardIndicadores = ({ listaAtualServicos }) => {
  let totalServico = 0;
  let contadorAtivo = 0;
  let contadorInativo = 0;
    listaAtualServicos.forEach((servico) => {
      if (servico.status) {
        totalServico += 1;
        contadorAtivo += 1;
      } else {
        totalServico += 1;
        contadorInativo += 1;
      }
    });
    

  return (
    <div className="card-indicadores">
      <div className="card-indicadores-informacoes color-totalserviços">
        <HiClipboardList color="#0099ff"/>
        <p className="card-value">{totalServico}</p>
        <p className="card-descricao">total Serviços</p>
      </div>
      <div className="card-indicadores-informacoes color-ativos">
        <CiCircleCheck color="#012904ff"/>
        <p className="card-value">{contadorAtivo}</p>
        <p className="card-descricao ">ativos</p>
      </div>
      <div className="card-indicadores-informacoes color-inativos">
        <FaPauseCircle color="#ff7b00"/>
        <p className="card-value">{contadorInativo}</p>
        <p className="card-descricao ">inativos</p>
      </div>
    </div>
  );
};

export default CardIndicadores;
