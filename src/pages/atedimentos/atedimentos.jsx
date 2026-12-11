import { useState } from "react";
import dadosMock from "../login/login";
import login from "../../date/login";
import SideBar from "../../components/sidebar/sidebar";
import NavBar from "../../components/navbar/navBar"
import "./atendimentos.css"
import CardIndicadores from "./componentes/indicadores";
import ListaAtendimento from "./componentes/listaAtendimento";
import CardFiltros from "./componentes/filtros";



const PageAtendimentos = function () {
  const [dadosAtendimentos, setDadosAtendimentos] = useState(
    login.atendimentos,
  );

  return (
    <div className="mainPage">
      <SideBar/>
      <div className="rightSide">
        <NavBar titulo={"Atendimentos"}/>
        <div className="cabeca-container">
          <p>Gerencie os atendimentos do seu lava-jato</p>
          <button className="buttonCadastro">+ Novo Atendimento</button>
        </div>
        <CardIndicadores dados={dadosAtendimentos}/>
        <CardFiltros/>
        <ListaAtendimento dados={dadosAtendimentos}/>

        

      </div>
    </div>
  );
};

export default PageAtendimentos;
