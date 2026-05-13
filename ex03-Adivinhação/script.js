let numeroSecreto = 7;
let palpite;
let tentativas = 0;

while (palpite != numeroSecreto) {
    palpite = prompt("Adivinhe o número secreto (entre 1 e 10):");
    tentativas++;

    if (palpite != numeroSecreto) {
        alert("Errado! Tenta novamente.");
    }
}

alert("Parabéns! Você acertou em " + tentativas + "tentativas.");