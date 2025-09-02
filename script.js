// script.js
function boasVindas(){
  const h=new Date().getHours();
  let msg="Bem-vindo ao Minimercado Conceito!";
  if(h>=5 && h<12) msg="Bom dia, seja bem-vindo ao Minimercado Conceito!";
  else if(h>=12 && h<18) msg="Boa tarde, seja bem-vindo ao Minimercado Conceito!";
  else msg="Boa noite, seja bem-vindo ao Minimercado Conceito!";
  const el=document.getElementById("boasvindas");
  if(el) el.innerText=msg;
}
function atualizarHora(){
  const el=document.getElementById("datahora");
  if(el) el.innerText=new Date().toLocaleString("pt-BR");
}
setInterval(atualizarHora,1000);
window.addEventListener("load",()=>{boasVindas(); atualizarHora();});

// Validação simples do cadastro
function validarCadastro(ev){
  const form = ev.target;
  const cpf = form.querySelector("#cpf");
  if(cpf && !/^\d{3}\.\d{3}\.\d{3}-\d{2}$/.test(cpf.value)){
    ev.preventDefault();
    alert("CPF inválido. Use o formato 000.000.000-00.");
    cpf.focus();
    return false;
  }
  return true;
}
