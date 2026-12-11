import { useState } from "react";
import login from "../../../../date/login";

const ListaServico = function ({ dados, editarLista }) {
  // adiciona novo Serviço a lista de serviços
  const [mostrarButton, setMostrarButton] = useState(false);
  const [servicoId, setServicoId] = useState(0);
  const [mostrarCardEdicao, setMostrarCardEdicao] = useState(false);

  const [dadosFormularioServico, setDadosFormularioServico] = useState({
    nomeServico: "",
    precoServico: "",
    descricaoServico: "",
    tempoEstimadoServico: "",
  });

  const [dadosFormularioServicoIniciais, setDadosFormularioServicoIniciais] =
    useState({
      nomeServico: "",
      precoServico: "",
      descricaoServico: "",
      tempoEstimadoServico: "",
    });

  const ServicoAtualizado = [{ ...dadosFormularioServico, id: servicoId }];

  const SalvarAtualizacaoServico = function (e) {
    e.preventDefault();
    const ServicoAtualizado = {
      ...dadosFormularioServico,
      id: servicoId,
    };
    const edicao = dados.map((x) => {
      if (x.id === servicoId) {
        return ServicoAtualizado;
      } else {
        return x;
      }
    });
    editarLista(edicao);
    setDadosFormularioServico(dadosFormularioServicoIniciais);
    setMostrarCardEdicao(false);
  };

  const excluirServico = function () {
    const excluir = dados.filter((x) => x.id !== servicoId);
    editarLista(excluir);
    setMostrarButton(false);
  };

  const servicoSelecionado = function (id) {
    const servico = dados.find((e) => e.id === id);
    return servico;
  };

  const [inputBrowser, setInputBrowser] = useState("");

  const alternarStatus = function (id) {

    const listaAtualizada = dados.map((servico) => {
      if (servico.id === id) {
        return { ...servico, status: !servico.status };
      } else {
        return servico;
      }
    });

    editarLista(listaAtualizada);
  };

  const desativarTodos = function () {
    const listaAtualizada = dados.map((servico) => {
      return {...servico, status: false}
    })

    editarLista(listaAtualizada)
  }


  return (
    <div className="lista-servicos-content">
      <div className="header-list-input">
        <input
          type="text"
          placeholder="Buscar Serviço"
          onChange={(e) => {
            setInputBrowser(e.target.value);
          }}
        />
      </div>
      <div className="header-lista">
        <div className="teste">
          <p>Nome do Serviço</p>
          <p>Preço</p>
          <p>descrição</p>
          <p>status</p>
          <p>tempo estimado</p>
        </div>
      </div>

      <button onClick={() => {
        desativarTodos()
      }}>Desativar Todos</button>

      <div className="lista-servicos">
        {dados
          .filter((x) =>
            x.nomeServico.toLowerCase().includes(inputBrowser.toLowerCase()),
          )

          .map((x) => (
            <div
              className="servico"
              key={x.id}
              onClick={() => {
                setMostrarButton(true);
                setServicoId(x.id);
              }}
            >
              <div className="informacoes-servico">
                <p>{x.nomeServico}</p>
                <p>{x.precoServico}</p>
                <p>{x.descricaoServico}</p>

                <div
                  className={x.status ? "areaCirculoTrue" : "areaCirculoFalse"}
                >
                  <button
                    type="button"
                    aria-label={
                      x.status ? "Desativar serviço" : "Ativar serviço"
                    }
                    className="circulo"
                    onClick={() => {
                      alternarStatus(x.id);
                    }}
                  ></button>
                </div>
                <p>{x.tempoEstimadoServico}</p>
                <div className="novaEdicao">
                  <button
                    className="estiloButton"
                    onClick={() => {
                      setMostrarCardEdicao(true);
                      setDadosFormularioServico({
                        ...servicoSelecionado(x.id),
                      });
                    }}
                  >
                    Editar
                  </button>
                  <button
                    className="estiloButton"
                    onClick={() => {
                      excluirServico();
                    }}
                  >
                    Excluir
                  </button>
                </div>
              </div>
            </div>
          ))}
      </div>

      {mostrarCardEdicao && (
        <div className="inputsEdit">
          <div className="cabeca-modal-servico">
            <h1 className="tituloEditarServico">Editar Serviço</h1>
            <button
              onClick={() => {
                setMostrarCardEdicao(false);
              }}
            >
              X
            </button>
          </div>
          <form className="formInputs" onSubmit={SalvarAtualizacaoServico}>
            <label htmlFor="nomeServico">Nome Serviço:</label>
            <input
              value={dadosFormularioServico.nomeServico}
              type="text"
              name="nomeServico"
              id="nomeServico"
              onChange={(e) =>
                setDadosFormularioServico({
                  ...dadosFormularioServico,
                  nomeServico: e.target.value,
                })
              }
            />
            <label htmlFor="precoServico">Preço Servico:</label>
            <input
              value={dadosFormularioServico.precoServico}
              type="text"
              name="precoServico"
              id="precoServico"
              onChange={(e) =>
                setDadosFormularioServico({
                  ...dadosFormularioServico,
                  precoServico: e.target.value,
                })
              }
            />
            <label htmlFor="tempoEstimadoServico"> Tempo Estimado:</label>
            <input
              value={dadosFormularioServico.tempoEstimadoServico}
              type="text"
              name="tempoEstimadoServico"
              onChange={(e) =>
                setDadosFormularioServico({
                  ...dadosFormularioServico,
                  tempoEstimadoServico: e.target.value,
                })
              }
            />
            <label htmlFor="descricaoServico"> Descrição Serviço: </label>
            <textarea
              placeholder="Breve descrição deste serviço"
              value={dadosFormularioServico.descricaoServico}
              name="descricaoServico"
              id="descricaoServico"
              onChange={(e) =>
                setDadosFormularioServico({
                  ...dadosFormularioServico,
                  descricaoServico: e.target.value,
                })
              }
            ></textarea>
            <div className="footer-modal-servico">
              <button
                onClick={() => {
                  setMostrarCardEdicao(false);
                }}
                type="cancel"
                className="button-modal-servico-footer button-Color-Cancel"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="button-modal-servico-footer button-Color-Save"
              >
                Salvar
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default ListaServico;
