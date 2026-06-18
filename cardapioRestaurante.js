class Prato{
    constructor(nome, preco){
        this.nomePrato = nome
        this.precoPrato = preco
    }
    descrever(){
        return "Prato: " + this.nomePrato + " - R$ " + this.precoPrato
    }
}
class PratoVegano extends Prato{
    constructor(nome, preco){
        super(nome, preco)
    }
    descreverVegan(){
        return this.descrever() + "(100% Vegano)"
    }
}

const salada = new PratoVegano("Salada com Tomate e Alface", 25)

console.log(salada.descreverVegan())