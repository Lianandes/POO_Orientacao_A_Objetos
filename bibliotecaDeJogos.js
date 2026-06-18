class Jogo {
    constructor(titulo, plataforma){
        this.tituloJogo = titulo
        this.plataformaJogo = plataforma
    }
    jogar(){
        return "Iniciando " + this.tituloJogo + " no " + this.plataformaJogo
    }
}

class JogoRPG extends Jogo {
    constructor(titulo, plataforma, horasDeJogo){
        super(titulo, plataforma)
        this.horasDeJogoRPG = horasDeJogo
    }
    save(){
        return this.jogar() + " possui mais de " + this.horasDeJogoRPG + "h Jogadas."
    }
}

const LaraCroft = new JogoRPG("LaraCroft", "Xbox One", 11)

console.log(LaraCroft.save())