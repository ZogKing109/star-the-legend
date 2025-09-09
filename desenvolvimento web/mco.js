
const entr = require('prompt-sync')({sigint:true});

n1 = parseInt(entr('num1: '))
n2 = parseInt(entr('num2: '))
console.log(`${n1 + n2}`)
