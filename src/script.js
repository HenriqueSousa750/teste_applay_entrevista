//ler do local storage aqui
let candidatos = [
  { id: "1", cpf: "42604610876", nome: "Lucas Vieira Dias", celular: "11957770782", email: "lvdias98@gmail.com", sexo: "Masculino", nascimento: "01/12/1998", skills: { html: true, css: true, js: true } },
  { id: "2", cpf: "42604610876", nome: "Nelson Santana", celular: "11957770782", email: "lvdias98@gmail.com", sexo: "Masculino", nascimento: "01/12/1998", skills: { html: true, css: true, js: true } },
];
let lista_atual = JSON.parse(localStorage.getItem('lista_usuarios')) || candidatos;

function abrirModal(candidato) {
  if (candidato) {
    document.getElementById("id").value = candidato.id;
    document.getElementById("cpf").value = candidato.cpf;
    document.getElementById("nome").value = candidato.nome;
    document.getElementById("celular").value = candidato.celular;
    document.getElementById("email").value = candidato.email;
    if(candidato.sexo=='Masculino'){
      document.getElementById("sexoMasculino").checked = true;
    }else{
      document.getElementById("sexoFeminino").checked = true;
    }
    document.getElementById("nascimento").value = candidato.nascimento.split('/').reverse().join('-');
    document.getElementById("skillHtml").checked = candidato.skills.html;
    document.getElementById("skillCss").checked = candidato.skills.css;
    document.getElementById("skillJs").checked = candidato.skills.js;
    document.getElementById("skillSQL").checked = candidato.skills.sql;
      

  }
  
  $('#candidatoModal').modal('show');
  $('#celular').mask('(00) 0000-0000');
  $('#cpf').mask('000.000.000-00', {reverse: true});
 
}

function fecharModal() {
  $('#candidatoModal').modal('hide');
  $('body').removeClass('modal-open');
  $('body').removeAttr('style');
  $('.modal-backdrop').remove();

  document.getElementById("id").value = "";
  document.getElementById("cpf").value = "";
  document.getElementById("nome").value = "";
  document.getElementById("celular").value = "";
  document.getElementById("email").value = "";
  document.getElementById("sexoMasculino").checked = true;
  document.getElementById("nascimento").value = '';
  document.getElementById("skillHtml").checked = false;
  document.getElementById("skillCss").checked = false;
  document.getElementById("skillJs").checked = false;
  document.getElementById("skillSQL").checked = false;
}
function mostrarErro(tipo){
  
  alert(tipo);

}
function salvar() {
  let id = document.getElementById("id").value;
  let cpf = document.getElementById("cpf").value;
  let nome = document.getElementById("nome").value;
  let celular = document.getElementById("celular").value;
  let email = document.getElementById("email").value;
  let nascimento = document.getElementById("nascimento").value.split('-').reverse().join('/');
  let sexo = document.getElementById("sexoMasculino").checked;
  let skillHtml = document.getElementById("skillHtml").checked;
  let skillCss = document.getElementById("skillCss").checked;
  let skillJs = document.getElementById("skillJs").checked;
  let skillSQL = document.getElementById("skillSQL").checked;
  
  //validação de campos
  
  if (cpf.trim() === "") {mostrarErro("cpf obrigatorio"); return;}
  if (nome.trim() === "") {mostrarErro("nome obrigatório"); return;}
  if (celular.trim() === "") {mostrarErro("celular obrigatório"); return;}
  if (email.trim() === "") {mostrarErro("email obrigatório"); return;}
  if (nascimento.trim() === "") {mostrarErro("nascimento obrigatorio"); return;}
  
  //validação do nome 
   function validar_nome(){
    let regex = RegExp(/^[a-zA-Z]+\s+[a-zA-Z]+$/);
    
    if ( ! regex.test(nome.trim())){
      return false;
    }
    return true;
  }

  // validar CPF's
  let cpf_limpo = cpf.replace(/[^0-9]/g, "");
  function validar_cpf(){
  
    if (cpf_limpo.length == 11){
      let soma_1 = 0;
      let peso_1 = 10; 
      for (let i = 0; i< 9; i++){
        soma_1 += peso_1 * Number(cpf_limpo[i]);
        peso_1 -= 1;
      }
      let resto_1 = soma_1 % 11;
      let digito;
      if (resto_1 < 2){
        digito = 0;
      }
      else{
        digito = 11 - resto_1;
      }

      if( digito == Number(cpf_limpo[9])){
        let peso_2 = 11;
        let soma_2 = 0;
        for (let j = 0; j< 10; j++){
          soma_2 += peso_2 * Number(cpf_limpo[j]);
          peso_2 -= 1;
        }
        let resto_2 = soma_2 % 11;
        if (resto_2 < 2){
          digito = 0;
        }
        else{
          digito = 11 - resto_2;
        }
        if ( (digito == Number(cpf_limpo[10]))){
          console.log("cpf valido");
          return true;
        }else{
          
          console.log("invalido");
          return false;
        }
      }else{
        
        console.log("invalido");
        return false;
        
      }

    }else{
      return false;

    }
  }
  function cpf_cadastrado(cpf_limpo){
    let lista_atual = JSON.parse(localStorage.getItem('lista_usuarios')) || candidatos;
    let existe = lista_atual.some(candidato => candidato.cpf === cpf_limpo);
    /*let existe = false;
    lista_atual.forEach(candidato => {
      if (candidato.cpf === cpf_limpo){
        existe = true;
      }
           
    });*/
    return existe;  
  }
  
  //validar idade
  let ano =  parseInt(nascimento.slice(-4), 10);
  let idade = 2026 - ano ;

  //validar botões
  function validar_botoes(){
    if (skillCss || skillHtml || skillJs || skillSQL){
      return true;
    }else{
      return false;
    }
    
  }
  
  // Fazer validações aqui
    if (!validar_cpf()){mostrarErro('CPF invalido'); return;}
    if (cpf_cadastrado(cpf_limpo) && id == ''){ mostrarErro('Este CPF já está cadastrado no sistema.'); return; }
    if (!validar_nome()){mostrarErro('Nome invalido'); return;}
    if (idade <= 16) {mostrarErro('Voce precisa ter mais de 16 anos'); return ;}
    if (!validar_botoes()){mostrarErro('Você precisa de pelo menos uma habilidade!'); return;}
    

    
           let candidato = {
              id: id!=''?id:new Date().getTime(),
              cpf: cpf_limpo,
              nome: nome,
              celular: celular,
              email: email,
              sexo: sexo?'Masculino':'Feminino',
              nascimento: nascimento,
              skills: {
                html: skillHtml,
                css: skillCss,
                js: skillJs,
                sql : skillSQL 
              }
            };
            
            if(id!=''){
              let checkCandidato = lista_atual.find(e=>e.id == candidato.id);

              if (checkCandidato){
              checkCandidato.cpf = candidato.cpf;
              checkCandidato.nome = candidato.nome;
              checkCandidato.celular = candidato.celular;
              checkCandidato.email = candidato.email;
              checkCandidato.sexo = candidato.sexo;
              checkCandidato.nascimento = candidato.nascimento;
              checkCandidato.skills = candidato.skills;


            //salvar a lista de canditatos atualizada no local storage
              localStorage.setItem('lista_usuarios', JSON.stringify(lista_atual));
              alert("Cadastro atualizado com sucesso!");
              }
            }else{
              lista_atual.push(candidato);
              localStorage.setItem('lista_usuarios', JSON.stringify(lista_atual));
              alert("Cadastro realizado com sucesso!");
            }
            fecharModal();
            listarCandidatos(); 
}

function listarCandidatos() {
  let tabela = document.getElementById("table-body");
  tabela.innerHTML = '';

  for (let candidato of lista_atual) {
    let linha = document.createElement("tr");

    let colunaCpf = document.createElement("td");
    let colunaNome = document.createElement("td");
    let colunaCelular = document.createElement("td");
    let colunaEmail = document.createElement("td");
    let colunaSexo = document.createElement("td");
    let colunaNascimento = document.createElement("td");
    let colunaSkills = document.createElement("td");
    let colunaEditar = document.createElement("td");
    let colunaRemover = document.createElement("td");

    // Funcionalidades botão editar
    let botaoEditar = document.createElement("button");
    botaoEditar.innerHTML = '<i class="fa-solid fa-pen-to-square"></i>';
    botaoEditar.onclick = function () {
      console.log('editar');
      abrirModal(candidato);
    }

    // Funcionalidades botão remover
    let botaoRemover = document.createElement("button");
    botaoRemover.innerHTML = '<i class="fa-solid fa-trash-can"></i>';
    botaoRemover.onclick = function () {
      lista_atual = JSON.parse(localStorage.getItem('lista_usuarios')) || candidatos;
      let nova_lista = lista_atual.filter(c => String(c.id) !== String(candidato.id));
      localStorage.setItem('lista_usuarios', JSON.stringify(nova_lista));

      listarCandidatos();
      alert('Usuário removido');
    }

    let arrSkills = [];
    if(candidato.skills.html){
      arrSkills.push('HTML');
    }
    if(candidato.skills.css){
      arrSkills.push('CSS');
    }
    if(candidato.skills.js){
      arrSkills.push('JS');
    }
    if(candidato.skills.sql){
      arrSkills.push('SQL');
    }

    colunaCpf.appendChild(document.createTextNode(candidato.cpf));
    colunaNome.appendChild(document.createTextNode(candidato.nome));
    colunaCelular.appendChild(document.createTextNode(candidato.celular));
    colunaEmail.appendChild(document.createTextNode(candidato.email));
    colunaSexo.appendChild(document.createTextNode(candidato.sexo));
    colunaNascimento.appendChild(document.createTextNode(candidato.nascimento));
    colunaSkills.appendChild(document.createTextNode(arrSkills.join(', ')));
    colunaEditar.appendChild(botaoEditar);
    colunaRemover.appendChild(botaoRemover);

    linha.appendChild(colunaCpf);
    linha.appendChild(colunaNome);
    linha.appendChild(colunaCelular);
    linha.appendChild(colunaEmail);
    linha.appendChild(colunaSexo);
    linha.appendChild(colunaNascimento);
    linha.appendChild(colunaSkills);
    linha.appendChild(colunaEditar);
    linha.appendChild(colunaRemover);

    tabela.appendChild(linha);
  }
}

listarCandidatos();

//Trecho resposável pelo filtro da tabela
$(document).ready(function () {
  $("#search").on("keyup", function () {
    var value = $(this).val().toLowerCase();
    $("#candidatos tbody tr").filter(function () {
      $(this).toggle($(this).text().toLowerCase().indexOf(value) > -1);
    });
  });
});
