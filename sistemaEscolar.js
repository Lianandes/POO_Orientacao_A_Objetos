class MembroEscolar {
    constructor(nome, matricula){
        this.nomeMembro = nome
        this.matriculaMembro = matricula
    }
    dadosBasicos(){
        return "A(o) " + this.nomeMembro + " é matriculado em: " + this.matriculaMembro
    }
}
class Aluno extends MembroEscolar{
    constructor(nome, matricula, nota){
        super(nome, matricula)
        this.notaAluno = nota
    }
    verificarAprovacao(){
        let status = this.notaAluno < 7 ? "Foi reprovado." : "Foi aprovado!";
        return this.dadosBasicos() + status
    }
}

const alunoLiam = new Aluno("Liam", "Seila ", 5)

console.log(alunoLiam.verificarAprovacao())