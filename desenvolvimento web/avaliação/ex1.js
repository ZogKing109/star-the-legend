/*
(3,5)Receber um código binário e converter em palavra. Cada letra em
binário terá um total de 5 dígitos. É permitido receber a entrada com algum
limitador entre as letras, porém terá desconto na nota.
Exemplo de entrada:
001000100100001
Saída:
Dia
*/

var entrada = "001000100100001";



function cont(res){
  while(res = entrada.substring(x, x + 5)){
    switch(res){
      case "00001":
        return "a"
        break;
      case "00010":
        return "b"
        break;
      case "00011":
        return "c"
        break;
      case "00100":
        return "d"
        break;
      case "00101":
        return "e"
        break;
      case "00110":
        return "f"
        break;
      case "00111":
        return "g"
        break;
      case "01000":
        return "h"
        break;
      case "01001":
        return "i"
        break;
      case "01010":
        return "j"
        break;
      case "01011":
        return "k"
        break;
      case "01011":
        return "k"
        break;
      case '01100':
        return 'l'
        break;
      case '01101':
        return 'm'
        break;
      case "01110":
        return "n"
        break;
      case "01111":
        return "o"
        break;
      case "10000":
        return "p"
        break;
      case "10001":
        return "q"
        break;
      case "10010":
        return 'r'
        break;
      case "10011":
        return 's'
        break;
      case "10100":
        return 't'
        break;
      case "10101":
        return "u"
        break;
      case "10110":
        return "v"
        break;
      case "10111":
        return "w"
        break;
      case "11000":
        return "x"
        break;
      case "11001":
        return "y"
        break;
      case "11010":
        return "z"
        break;
      default:
        break; 
    }
  }
}

console.log(cont);

