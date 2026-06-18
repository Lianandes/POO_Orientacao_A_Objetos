class Midia{
    constructor(titulo){
        this.tituloFilme = titulo
    }
}

class Filme extends Midia{
        constructor(titulo, duracao){
            super(titulo)
            this.duracaoEmMinutos = duracao
        }
        detalhe(){
            return "O filme " + this.tituloFilme + " tem " + this.duracaoEmMinutos + " minutos de duração."
        }
}

const superMan = new Filme("Superman", 120)

console.log(superMan.detalhe())