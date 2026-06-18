class Dispositivo{
    constructor(nome, ligado=false){
        this.nomeDispositivo = nome
        this.ligadoDispositivo = ligado
    }
    ligar(){
        this.ligadoDispositivo = true;
        return "Ligado! "  
    }
    desligar(){
        this.ligadoDispositivo = false
        return "Desligado! "
    }
}

class LampadaInteligente extends Dispositivo{
    constructor(nome, ligado, cor){
        super(nome, ligado)
        this.corLampada = cor
    }
    status(){
        let estado = this.ligadoDispositivo ? "Ligado. " : "Desligado. ";
        return "A lampada está " + estado + "A cor fica: " + this.corLampada
    }
}

const Controle1 = new LampadaInteligente("Led Controle", true, "Azul")
const Controle = new LampadaInteligente("Led Controle", false, "Vermelha")

console.log(Controle.status())
console.log(Controle1.status())