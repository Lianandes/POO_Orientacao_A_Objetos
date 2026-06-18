class Funcionario {
    constructor(nome, salario){
        this.nomeFuncionario = nome
        this.salarioFuncionario = salario
    }
    receberPagamento(){
        return "Pagamento de R$ " + this.salarioFuncionario + " realizado para " + this.nomeFuncionario;
    }
}
class Gerente extends Funcionario {
    constructor(nome, salario, bonus){
        super(nome, salario)
        this.bonusGerente = bonus
    }
    receberPagamento(){
        let soma = this.salarioFuncionario + this.bonusGerente;
        return "Pagamento de R$ " + soma + " com Bonus de " + this.bonusGerente + " foi realizado para " + this.nomeFuncionario;
    }
}

const Gabiruel = new Gerente("Gabiruel", 2200, 200)

console.log(Gabiruel.receberPagamento())