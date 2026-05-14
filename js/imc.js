function calcularIMC() {
    const peso = parseFloat(document.getElementById('weight').value);
    const altura = parseFloat(document.getElementById('height').value);
    const resultado = document.getElementById('resultText');

    if (isNaN(peso) || isNaN(altura) || peso <= 0 || altura <= 0) {
        resultado.textContent = 'Por favor, insira valores válidos.';
        return;
    }

    const imc = peso / (altura * altura);
    let classificacao;

    if (imc < 18.5) {
        classificacao = 'Abaixo do peso';
    } else if (imc < 25) {
        classificacao = 'Peso normal';
    } else if (imc < 30) {
        classificacao = 'Sobrepeso';
    } else {
        classificacao = 'Obesidade';
    }

    resultado.textContent = `Seu IMC é ${imc.toFixed(2)} (${classificacao}).`;
}

function limparCampos() {
    document.getElementById('imcForm').reset();
    document.getElementById('resultText').textContent = 'Preencha os campos e clique em "Calcular"';
}
