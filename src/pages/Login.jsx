import { useState } from "react";
import Cadastro from './Cadastro.jsx';


export default function Login({ pessoas }) {


  const [cpf, setCpf] = useState("");
  const [nome, setNome] = useState("");
  const [nascimento, setNascimento] = useState("");
  const [mensagem, setMensagem] = useState("");





  const handleLogin = (e) => {
    e.preventDefault();

    const usuario = pessoas.find(
      (p) => p.cpf === cpf && p.nome === nome && p.nascimento === nascimento
    );

    if (usuario) {
      setMensagem("✅ Login realizado com sucesso!");
    } else {
      setMensagem("❌ Dados incorretos!");
    }
  };

  
   return ( 
     
      
    <div className="quadrado2"> 
       <h2>Login</h2>          
    <form onSubmit={handleLogin} className="p-4 flex flex-col gap-2">
      <input
        type="text"
        placeholder="CPF"
        value={cpf}
        onChange={(e) => setCpf(e.target.value)}
      />
      
      <input
        type="date"
        value={nascimento}
        onChange={(e) => setNascimento(e.target.value)}/>


     
      
    
      <button type="submit">Entrar </button>
    

      <p>{mensagem}</p>
    </form>
 </div> 
  
 )
 ;}