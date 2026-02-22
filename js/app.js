let lista = [];

function adicionar(){
    let nome = document.getElementById("nome-amigo").value;

    if(lista.includes(nome)){
        alert("Nome já na lista");
        return;
    } else {
        if (nome == ""){
            alert("Preencha o campo de nome");
            return;
        } else {
            lista.push(nome);
            document.getElementById("lista-amigos").textContent = lista;
            document.getElementById("nome-amigo").value = "";
        }
    }
}

function sortear(){
    if(lista.length < 4){
        alert("Selecione pelo menos 4 nomes para sorteio");
        return;
    }

    embaralharLista(lista);
    let listaSorteio = [];
        for (let index = 0; index < lista.length; index++) {
            if(index == lista.length - 1){
                listaSorteio.push(`${lista[index]}-->${lista[0]}`)
            }else{
                listaSorteio.push(`${lista[index]}-->${lista[index+1]}`)
            }
        }
    document.getElementById("lista-sorteio").innerHTML = listaSorteio.join("<br>");   
}


function reiniciar(){
    lista = [];
    document.getElementById("lista-amigos").textContent = lista;
    document.getElementById("lista-sorteio").textContent = lista;
    document.getElementById("nome-amigo").value = ""
}

function embaralharLista(lista) {
    for (let i = lista.length - 1; i > 0; i--){
        let j = Math.floor(Math.random()*(i + 1));
        [lista[i], lista[j]] = [lista[j], lista[i]];
    }
}