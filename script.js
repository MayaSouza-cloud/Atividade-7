// criação de classe
class Parquimetro {
    constructor(valor) {
        this.valor = valor;
    }

    calcularTempo() {
        if (this.valor >= 3) {
            return 120;
        } else if (this.valor >= 1.75) {
            return 60;
        } else if (this.valor >= 1) {
            return 30;
        } else {
            return 0;
        }
    }

    calcularTroco() {
        if (this.valor >= 3) {
            return this.valor - 3;
        } else if (this.valor >= 1.75) {
            return this.valor - 1.75;
        } else if (this.valor >= 1) {
            return this.valor - 1;
        } else {
            return this.valor;
        }
    }
}

const formulario = document.getElementById('formulario');
const campoValor = document.getElementById('valor');
const resultado = document.getElementById('resultado');

formulario.addEventListener('submit', function(evento) {
    evento.preventDefault();

    const entrada = campoValor.value.trim().replace(',', '.');
    const valor = Number(entrada);

    if (entrada === '' || !Number.isFinite(valor)) {
        resultado.textContent = 'Informe um valor válido';
        return;
    }

    const parquimetro = new Parquimetro(valor);

    if (valor < 1) {
        resultado.textContent = 'Valor insuficiente';
    } else {
        resultado.textContent =
            `Tempo: ${parquimetro.calcularTempo()} minutos | Troco: R$ ${parquimetro.calcularTroco().toFixed(2).replace('.', ',')}`;
    }

    formulario.reset();
    campoValor.focus();
});