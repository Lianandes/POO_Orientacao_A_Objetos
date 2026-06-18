class Produto{
    constructor(nome, precoBase){
        this.nomeProduto = nome
        this.precoBaseProduto = precoBase
    }
}

class ProdutoImportado extends Produto{
    constructor(nome, precoBase, taxa){
        super(nome, precoBase)
        this.taxaProdutoImportado = taxa
    }
    calcularPrecoFinal(){
        let total = this.precoBaseProduto * (this.taxaProdutoImportado + 1);
        return "O preço do produto importado é: " + total 
    }
}

const Anel = new ProdutoImportado("Anel Inoxidável prata", 15, 0.15)

console.log(Anel.calcularPrecoFinal())