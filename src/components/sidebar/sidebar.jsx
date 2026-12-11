import "./sidebar.css";
import logo from "../../assets/logo.png";
import Navigation from "../navbar/navBar";
import { useState } from "react";
import { Link } from "react-router";

const SideBar = () => {
  return (
    <div className="tela">
      <div className="containerSideBar">
        <div className="photo-logo">
          <img src={logo} alt="Icone Marca" />
        </div>
          <ul className="navigation">
            <li><Link className="link" to="/dashbord">DashBord</Link></li>
            <li><Link className="link" to="/atendimentos">Atendimentos</Link></li>
            <li><Link className="link" to= "/cliente">Cliente</Link></li>
            <li> <Link className="link" to="/servicos">Serviços</Link></li>
            <li>Financeiro</li>
            <li>Produtos</li>
            <li>Relatórios</li>
            <li>Configurações</li>
          </ul>

        <div className="logout">
          <h1>Sair</h1>
        </div>
      </div>
    </div>
  );
};

export default SideBar;
