function criarCookie(nome, valor, expira){
    var dtExpira = "expires="+expira;
    document.cookie = nome + "=" + valor + "; " + dtExpira;
    //cookie final = nomeUsuario=nome; expires= Tue, 01 Jan 2115 12:00:00 UTC 
}

function lerCookie(nome){
    var vnome = nome + "=";
    //vnome -> nomeUsuario=
    var ca = document.cookie.split(';');
    //ca -> nomeUsuario=nome
    for(var i=0; i<ca.length; i++){
        var c = ca[i];
        while(c.charAt(0)==' '){
            c = c.substring(1);
        }
        if(c.indexOf(vnome) == 0)
            return c.substring(vnome.length,c.length);
    }
    return "";
}
function verificarCookie(){
    var username=lerCookie("nomeUsuario");
    if(username != ""){
        alert("Bem vindo novamente " + username);
    }else{
        username =  prompt("Digite seu nome:");
        if (username != "" && username != null){
            criarCookie(username, username, " Tue, 01 Jan 2115 12:00:00 UTC ");
        }
    }
}

function apagarCookie(username){
    username = prompt('Digite o user a ser apagado')
    criarCookie("text", text, " Tue, 01 Jan 1999 12:00:00 UTC ");
}

function cadastraUser(){
    username = prompt("Diz o nome de usuario: ");
    senha = prompt("Qual a senha: ");
    if(username != ""  && username != null){
        criarCookie(username, username,"Tue, 01 Jan 2115 12:00:00 UTC ");
    }
    else{
        alert("Usuario ja cadastrado");
    } 
}

function alterUser(){
    username = prompt("Diz o nome de usuario: ");
    var username=lerCookie(username);
    if(user == ""  && user == null){
        criarCookie(username, username, " Tue, 01 Jan 2115 12:00:00 UTC ");
    }
    else{
        alert("Usuario ja cadastrado");
    }
}
function tamanhopala(){
    var text = prompt("Digite um texto para modificar");
    var es = parseInt(prompt(`Qual sua escolha? \n 1: Modificar para maiúsculas \n 2: Modificar para minúsculas.`));
    
    if(es == 1){
        text = text.toUpperCase();
        alert(`Texto modificado: ${text}`);
    }
    if(es == 2){
        text = text.toLowerCase();
        alert(`Texto modificado: ${text}`);
    } else {
        alert("Escolha inválida.");
    }
}
