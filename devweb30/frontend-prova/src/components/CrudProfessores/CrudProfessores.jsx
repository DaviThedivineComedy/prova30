import { useState, useEffect } from "react";
import "./CrudProfessores.css"

const API = "http://localhost:4000/api/professores"

export default function CrudProf(){
    const [List, setList] = useState([])
    const [Form, setForm] = useState({
        id: null,
        nome: "",
        email: "",
        disciplina: "",
        titulacao: "",
        telefone: "",
        carga_horaria_semanal: "",
    });

    const inEditing = Form.id !== null;
    //carregar lista inicial da api
    useEffect(() => {
        async function CarregarProfessores() {
            const res = await fetch(API);
            const datas = await res.json();
            setList(datas || [])
        }
        CarregarProfessores();
    }, [List]);

    function handleChange(e){
        const { name, value } = e.target;
        setForm((f) => ({ ...f, [name]: value}));
    };

    function limparForm(){
        setForm({ 
        id: null,
        nome: "",
        email: "",
        disciplina: "",
        titulacao: "",
        telefone: "",
        carga_horaria_semanal: "",
        });
    };

    async function criarProfessor() {
        const res = await fetch(API, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                nome: Form.nome,
                email: Form.email,
                disciplina: Form.disciplina,
                titulacao: Form.titulacao,
                telefone: Number(Form.telefone),
                carga_horaria_semanal: Number(Form.carga_horaria_semanal)
            }),
        });
        const novo = await res.json();
        setList((antiga) => [novo, ...antiga]);
        limparForm();
    }

    async function atualizarPofessor() {
        const res = await fetch(`${API}/${Form.id}`, {
            method: "PUT",
            headers: {"Content-Type": "application/json" },
            body: JSON.stringify({
                nome: Form.nome,
                email: Form.email,
                disciplina: Form.disciplina,
                titulacao: Form.titulacao,
                telefone: Number(Form.telefone),
                carga_horaria_semanal: Number(Form.carga_horaria_semanal)
            })
        })
        const atualizado = await res.json();

        setList((itens) => 
            itens.map((a) => (a.id === atualizado.id ? atualizado : a))
        );
        limparForm();
    }

    async function removerProfessor(id) {
        const confirmar = window.confirm("Tem certeza que deseja remover este professor?");
        if (!confirmar) return;

        await fetch(`${API}/${id}`, { method: "DELETE"});
        setList((itens) => itens.filter((a) => a.id !== id));
    }

    function iniciarEdicao(professor){
        setForm(professor)
    }

    function onSubmit(e){
        e.preventDefault();
        if(inEditing) atualizarPofessor();
        else criarProfessor();
    }

    return(
        <div className="card crud">
      <h2 className="crud__title">Gestão de Professores</h2>
      <p className="crud__subtitle">CRUD simples de Professores consumindo API.</p>

      {/* FORMULÁRIO */}
      <form onSubmit={onSubmit} className="crud__form">
      <div className="form-row">
          <div className="form-field">
            <label className="label">Nome</label>
            <input
              className="input"
              type="text"
              name="nome"
              value={Form.nome}
              onChange={handleChange}
              placeholder="Ex.: Maria Oliveira"
            />
          </div>

          <div className="form-field">
            <label className="label"> E-mail </label>
            <input
            className="input"
            type="text"
            name="email"
            value={Form.email}
            onChange={handleChange}
            placeholder="Ex.: MariaOliveira@email.com"
            />
          </div>
        </div>
        <div className="form-row">
          <div className="form-field">
            <label className="label"> Disciplina </label>
            <input
            className="input"
            type="text"
            name="disciplina"
            value={Form.disciplina}
            onChange={handleChange}
            placeholder="Ex.: Ciencias, matematica etc."
            />
          </div>

          <div className="form-field">
            <label className="label"> Titulação </label>
            <input
            className="input"
            type="text"
            name="titulacao"
            value={Form.titulacao}
            onChange={handleChange}
            placeholder="Ex.: pedagogo, fisico, matematico, etc."
            />
          </div>
        </div>
        <div className="form-row">
          <div className="form-field">
            <label className="label"> Telefone </label>
            <input
            className="input"
            type="number"
            name="telefone"
            value={Form.telefone}
            onChange={handleChange}
            placeholder="Ex.: 24988682708"
            />
          </div>

          <div className="form-field">
            <label className="label"> Titulação </label>
            <input
            className="input"
            type="text"
            name="carga_horaria_semanal"
            value={Form.carga_horaria_semanal}
            onChange={handleChange}
            placeholder="Ex.: 40 horas semanais."
            />
          </div>
        </div>
        <div className="actions">
            <button type="submit" className="btn btn-primary">
                {inEditing ? "atualizar" : "Adcionar"}
            </button>
            <button type="button" onClick={limparForm} className="btn btn-ghost">
                Limpar
            </button>
        </div>
      </form>

      {/* LISTA */}
      <table className="table">
        <thead>
          <tr>
            <th className="th">Nome</th>
            <th className="th">email</th>
            <th className="th">disciplina</th>
            <th className="th">titulação</th>
            <th className="th">telefone</th>
            <th className="th">Carga horaria</th>
            <th className="th">Ações</th>
          </tr>
        </thead>
        <tbody>
          {List.length === 0 ? (
            <tr>
              <td className="td" colSpan={3}>—  nenhum Professor cadastrado —</td>
            </tr>
          ) : (
            List.map((a) => (
              <tr key={a.id}>
                <td className="td">{a.nome}</td>
                <td className="td">{a.email}</td>
                <td className="td">{a.disciplina}</td>
                <td className="td">{a.titulacao}</td>
                <td className="td">{a.telefone}</td>
                <td className="td">{a.carga_horaria_semanal}</td>
                <td className="td">
                  <div className="row-actions">
                    <button className="btn btn-small" onClick={() => iniciarEdicao(a)}>Editar</button>
                    <button className="btn btn-small" onClick={() => removerProfessor(a.id)}>Remover</button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
    );
};