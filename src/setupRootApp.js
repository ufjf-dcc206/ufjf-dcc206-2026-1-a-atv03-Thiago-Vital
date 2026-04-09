export function setupRootApp(){ 
  const divRoot = document.createElement("div");
  divRoot = append(criaTitulo);
  divRoot.append(criaLista);  
  return divRoot;
}

function criaTitulo(){
    const divH1 = document.createElement("h1");
  divH1.textContent = "App de lista";
  return h1;
}

function criaLista(){
  const div = document.createElement("div");
  const ol = document.createElement("ol");
  ol.id = "lista";
  div.append(ol);
  const btnAtualizar = document.createElement("button");
  btnAtualizar.id - "atualizar";
  btnAtualizar.textContent = "Atualizar";
  div.append(btnAtualizar);
  return ol;
}

function setupEvents(root){
  const btnAtualizar = root.querySelector("#atualizar");
  btnAtualizar.addEventListener("click", ()=>{
    const lista = getLista();
    ol.innerHTML = "";
    for(let i=0; i<lista.length; i++){
      const li = document.createElement("li");
      li = textContent = lista[i];
      ol.append(li);
    }
  })
}
