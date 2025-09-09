var matriz = [[ ' ', ' ', ' '],
              [ ' ', ' ', ' '],
              [ ' ', ' ', ' ']
            ];

function jogar(){
  mostrarJogo();
  let vencedor1 = false;
  for(var turno = 0; turno < 9; turno++){
    var linha = prompt("Digite uma linha de 0 a 2: ");
    var coluna = prompt("Digite uma coluna de 0 a 2: ");
    if(matriz[linha][coluna] == ' '){
      if(turno % 2 == 0 ){  
        matriz[linha][coluna] = "X";
        mostrarJogo();
        vencedor1 = vitoria(turno);
          if (vencedor1 == true){ 
            break;
          }
      }
      else{
        matriz[linha][coluna] = "O";
        mostrarJogo();
        vencedor1 = vitoria(turno);
        if (vencedor1 == true){
          break;
        }
      }
    }
  }
}

function vitoria(turno){
  let vencedor = false;
  for(var i=0;i<3;i++){
    if(matriz[i][0] == "X" && matriz[i][1] == "X" && matriz[i][2] == "X"){
      console.log("O (X) é vencedor");
      return vencedor = true;
    }
    if(matriz[i][0] == "O" && matriz[i][1] == "O" && matriz[i][2] == "O"){
      console.log("O (O) é vencedor");
       return vencedor = true;
    }
    else if(turno ==9){
        console.log("O jogo deu em empate");
        return vencedor = true;
  }
  if(matriz[0][0] == "X" && matriz[1][1] == "X" && matriz[2][2] == "X"){
    console.log("O (X) é vencedor");
    return vencedor = true;
  }
  if(matriz[0][2] == "X" && matriz[1][1] == "X" && matriz[2][0] == "X"){
    console.log("O (X) é vencedor");
    return vencedor = true;
  }
  if(matriz[0][0] == "O" && matriz[1][1] == "O" && matriz[2][2] == "O"){
    console.log("O (O) é vencedor");
    return vencedor = true;
  }
  if(matriz[0][2] == "O" && matriz[1][1] == "O" && matriz[2][0] == "O"){
    console.log("O (O) é vencedor");
    return vencedor = true;
  }
  else if(turno ==9){
      console.log("O jogo deu em empate");
      return vencedor = true;
    }
}
return vencedor;
}

function mostrarJogo(){
  for(var i = 0; i < 3 ; i++){
    console.log(matriz[i][0] + "   |" + matriz[i][1] + "   |   " + matriz[i][2]);
    if(i < 2 ){
      console.log("---------------");
    }
  }
}


jogar();
