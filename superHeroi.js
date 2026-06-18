class Personagem {
    constructor(nomeReal, codeNome){
        this.nomeRealPersonagem = nomeReal
        this.codeNomePersonagem = codeNome
    }
    revelarIdentidade(){
        return "O " + this.nomeRealPersonagem + " é na verdade o " + this.codeNomePersonagem
    }
}
class SuperHeroi extends Personagem{
    constructor(nomeReal, codeNome, poder){
        super(nomeReal, codeNome)
        this.PoderSuperHeroi = poder
    }
    usarPoder(){
        return this.codeNomePersonagem + " usou seu " + this.PoderSuperHeroi + "!"
    }
}

const Superman = new SuperHeroi("Clark", "Superman", "Raio lazer")

console.log(Superman.usarPoder())
console.log(Superman.revelarIdentidade())