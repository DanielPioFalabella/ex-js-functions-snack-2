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
const creaTimer = (tempo) => {
    return () => {
        setTimeout(() => {
            console.log("tempo scaduto!")
        }, tempo)
    }
}
console.log(creaTimer(2000))

// ex 5
function stampaOgniSecondo (messaggio) {
    setInterval(() => {
        console.log("è passato un altro secondo")
    }, 1000)
}
console.log(messaggio)

// ex 6
function creaContatoreAutomatico (intervallo) {
    let count = 0;

    return () => {
        count++
            setInterval(() => {
            console.log(`il contatore è a ${count}`)
        }, intervallo);
    }
}
console.log(creaContatoreAutomatico(1000))
console.log(creaContatoreAutomatico(2000))

// ex 7
function eseguiEferma (messaggio, intervallo, durata) {
    const timerInterval = setInterval(() => {
        console.log(messaggio)
    }, intervallo)

    setTimeout(() => {
        clearInterval(timerInterval)
    }, durata)
}
console.log(eseguiEferma("siamo a...", 1000, 3000))