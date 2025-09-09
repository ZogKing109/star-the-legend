function cont(res){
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
    }
}
var cod = prompt('coloque o numero binario: ');
var pal = ' '
var letra = []
var x = 0
  for(var y = 0; y <= cod.length; y++){
      x++
      letra.push(cod[y]);
      if(x == 5){
          pal += (`${cont(`${letra[0]}${letra[1]}${letra[2]}${letra[3]}${letra[4]}`)}`)
          letra = []
          x = 0
      }
  
  }
  alert(`A palavra é: ${pal}`)
  console.log(`${cont(`${letra[0]}\n ${letra[1]}\n ${letra[2]}\n ${letra[3]}\n ${letra[4]}`)}`)
// 00100-01001-00001