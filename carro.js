// Orientação Objetos

// Classe é o molde (Carro, pode ter varias opções)
class Carro {
    // Quais informações o molde vai ter quando for criado.
    constructor(modelo, marca, ano, placa, velocidadeFinal) {

        // Atributos é as caracteristicas.
        // This é para define qual é o objeto/Molde. carroDoDavi.ano = EsseCarro.ano.
        this.modeloDoCarro = modelo
        this.marcaDoCarro = marca
        this.anoDoCarro = ano
        this.placaDoCarro = placa
        this.velocidadeFinalDoCarro = velocidadeFinal
    }

    // Método, A ação / comportamento
    velocidadeFinalDosCarros() {
        return "A velocidade do carro é: " + this.velocidadeFinalDoCarro + "Km/h"
    }
}

// Objetos criados.
const carroDoJailson = new Carro("Fiat 147", "Fiat", 1992, "AB12C64", 120)
const carroDoDavi = new Carro("Dolphin", "BYD", 2024, "AB12C56", 150)

// Exibição do resultado.
console.log("Os dados do 1° carro é: Modelo do Carro: " + carroDoJailson.modeloDoCarro + ", Marca do carro: " + carroDoJailson.marcaDoCarro + ", Ano do Carro: " + carroDoJailson.anoDoCarro + ", Placa do carro: " + carroDoJailson.placaDoCarro + "Velocidade é: " + carroDoJailson.velocidadeFinalDosCarros())
console.log("Os dados do 2° carro é: Modelo do Carro: " + carroDoDavi.modeloDoCarro + ", Marca do carro: " + carroDoDavi.marcaDoCarro + ", Ano do Carro: " + carroDoDavi.anoDoCarro + ", Placa do carro: " + carroDoDavi.placaDoCarro)