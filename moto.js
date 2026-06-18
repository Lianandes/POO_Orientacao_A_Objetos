class Veiculo{
    constructor(marca, ano){
        this.marcaVeiculo = marca
        this.anoVeiculo = ano
    }
}

class Moto extends Veiculo{
    constructor(marca, ano, cilindradas){
        super(marca, ano)
        this.cilindradasMoto = cilindradas
    }
    empinar(){
        return "A moto da marca " + this.marcaVeiculo + " do ano " + this.anoVeiculo + " de " + this.cilindradasMoto + " cc está empinando!"
    }
}

const nomeMoto = new Moto("Moto Verde", 2020, 1000)

console.log(nomeMoto.empinar())