window.alert("Jogo da tabuada")
let nome = prompt("Qual o seu nickname?")
let numero = Number(prompt(`${nome}, Digite um numero de 0 a 10`))
for(let i=0; i <= 10; i++){
    console.log(`O numero ${i} x ${numero} é = ${i*numero}`)
}
