function criarCookie(nome, valor, expira){
    var dtExpira = "expires="+expira;
    document.cookie = nome + "=" + valor + "; " + dtExpira;
    //cookie final = numero=num; expires= Tue, 01 Jan 2115 12:00:00 UTC 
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
    //username = num
    var num =lerCookie("tabuada");
    var es = parseInt(prompt(`qual sua escolha \n 1: ler tabuada gravada \n 2: criar uma nova.`))
    if(es == 1){
        lerCookie("tabuada")
        for(var on = 1; on <= 10; on++){
            document.write(`\n${num} X ${on} = ${num * on}<br>`);  
        }
    }
    else{
        num = prompt('Escolha um numero para a tabuada: ')
        for(var on = 1; on <= 10; on++){
            document.writeln(`${num} X ${on} = ${num * on}<br>`);  
        }
        if (num != "" && num != null){
            criarCookie('tabuada', num, " Tue, 01 Jan 2115 12:00:00 UTC ");
        }
    }

}
verificarCookie()