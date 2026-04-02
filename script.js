// ex 1
function somma (numUno, numDue) {
    return numUno + numDue
};
console.log(somma(2, 3))

const sommaAnonima = function(numUno, numDue) {
    return numUno + numDue
}
console.log(sommaAnonima(5, 7))

const sommaArrow = (numUno, numDue) => numUno + numDue
console.log(sommaArrow(4, 9))

// ex 2
const quadrato = (num) => num * num
console.log(num)

// ex 3
const sottrazione = (a, b) => a - b;
const eseguiOperazione = (a, b, operazione) => operazione(a, b)
console.log(eseguiOperazione(7, 4, sottrazione))

// ex 4
const creaTimer = () => setTimeout("tempo scaduto", 1000)
console.log(creaTimer)

// ex 5
function stampaOgniSecondo (messaggio) {
    setInterval(messaggio, 1000)
}
console.log("è passato un altro secondo")
