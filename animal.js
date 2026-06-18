class Animal {
    constructor(nome) {
        this.nomeAnimal = nome
    }
    emitirsom() {
        return this.nomeAnimal + " faz som, "
    }
}

class Cachorro extends Animal {
    constructor(nome) {
        super(nome)
    }
    latir() {
        return this.emitirsom() + "Au au!"
    }
}

const fred = new Cachorro("Fred")

console.log(fred.latir())