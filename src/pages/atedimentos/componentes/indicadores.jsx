import "./indicadores.css";
import { FaCarRear } from "react-icons/fa6";
import { FaCheckCircle } from "react-icons/fa";
import { FaClock } from "react-icons/fa6";

const CardIndicadores = function ({ dados }) {
  const valoresIndicadores = dados.reduce((acc, atendimento) => {
    
    
      acc.totalAtendimentos++;
      if (atendimento.status) {
        acc.totalConcluidas++;
      } else {
        acc.emAndamento++;
      }

      return acc;
    },
    {
      totalAtendimentos: 0,
      totalConcluidas: 0,
      emAndamento: 0,
    },
  );

  return (
    <div className="card-Indicadores">
      <div className="card">
        <div className="icone backgroundCar">
          <FaCarRear className="fontIcon" color="#201de1ff" />
        </div>
        <div className="card-informacoes">
          <p className="tittle">Total</p>
          <p className="valorCard">{valoresIndicadores.totalAtendimentos}</p>
          <p>porcentagem</p>
        </div>
      </div>

      <div className="card">
        <div className="icone backgroundCheck">
          <FaCheckCircle className="fontIcon" color="#1de15eff"/>
        </div>
        <div className="card-informacoes">
          <p className="tittle">Concluídas</p>
          <p className="valorCard">{valoresIndicadores.totalConcluidas}</p>
          <p>porcentagem</p>
        </div>
      </div>

      <div className="card">
        <div className="icone backgroundClock">
          <FaClock className="fontIcon" color="#e17c1dff"/>
        </div>
        <div className="card-informacoes">
          <p className="tittle">Em andamento</p>
          <p className="valorCard">{valoresIndicadores.emAndamento}</p>
          <p>porcentagem</p>
        </div>
      </div>
    </div>
  );
};

export default CardIndicadores;
