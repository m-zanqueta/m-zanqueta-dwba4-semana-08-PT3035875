// ── Classe Aluno ─────────────────────────────────────
class Aluno {
  constructor(primeiroNome, segundoNome, primeiraNota, segundaNota) {
    this.primeiroNome = primeiroNome;
    this.segundoNome  = segundoNome;
    this.primeiraNota = primeiraNota;
    this.segundaNota  = segundaNota;
  }

  nomeCompleto() {
    return this.primeiroNome + " " + this.segundoNome;
  }

  media() {
    return (this.primeiraNota * 0.6) + (this.segundaNota * 0.4);
  }

  situacao() {
    if (this.media() > 6) {
      return "Aprovado";
    } else {
      return "Reprovado";
    }
  }
}

// ── Array com 5 objetos Aluno ────────────────────────
var alunos = [
  new Aluno("João",   "da Silva",  7,   8.5),
  new Aluno("Maria",  "Oliveira",  9,   6  ),
  new Aluno("Carlos", "Souza",     5,   7  ),
  new Aluno("Ana",    "Lima",      4,   5  ),
  new Aluno("Rafael", "Mendes",    8,   9  )
];

// ── Função que percorre o array e mostra os dados ────
function exibirAlunos(listaAlunos) {
  for (var i = 0; i < listaAlunos.length; i++) {
    var aluno = listaAlunos[i];
    alert(
      "Nome completo: " + aluno.nomeCompleto() + "\n" +
      "Média: "         + aluno.media().toFixed(2) + "\n" +
      "Situação: "      + aluno.situacao()
    );
  }
}

// ── Execução ─────────────────────────────────────────
exibirAlunos(alunos);
