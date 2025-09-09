
var x1 = 1
var y1 = 3
var x2 = 3
var y2 = 1
var altura = y1 - y2
var base = (x1,y1) - (x2,y2)
var epotenusa = Math.sqrt((altura*altura) + (base*base))
console.log(`A altura e ${altura}`)
console.log(`A base é ${base}`)
function calculos(){
    var perimetro =altura + base + epotenusa;
    var area = (altura * base) / 2;
    console.log(`O perimetro é ${perimetro}`)
    console.log(`A area é ${area}`)
}
calculos()
