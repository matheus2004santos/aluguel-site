import { useState } from "react";

export default function Cadastro() {

  const [form, setForm] = useState({
    nome: "",
    email: "",
    senha: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Cadastro realizado!\nNome: ${form.nome}\nEmail: ${form.email}`);
    // Aqui você poderia enviar os dados para uma API
  };

  return (
    <div className="container">
    <div className="quadrado">
      <h2>Cadastro</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="nome"
          placeholder="Nome"
          value={form.nome}
          onChange={handleChange}
          required
           
        />
        
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />
        <input
          type="password"
          name="senha"
          placeholder="Senha"
          value={form.senha}
          onChange={handleChange}
          required
        />
        <button type="submit">Cadastrar</button>
      </form>
    </div>
    </div>



  );
}
