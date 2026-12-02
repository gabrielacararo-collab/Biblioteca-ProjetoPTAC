const ouvintes = {};

export function adicionarOuvinte(nomeEvento, funcao) {
  if (!ouvintes[nomeEvento]) {
    ouvintes[nomeEvento] = [];
  }

  ouvintes[nomeEvento].push(funcao);
}

export function removerOuvinte(nomeEvento, funcao) {
    if (!ouvintes[nomeEvento]) return;

    ouvintes[nomeEvento] = ouvintes[nomeEvento].filter(
        (ouvinte) => ouvinte !== funcao
    );
}

export function emitirEvento(nomeEvento, dados) {
    if (!ouvintes[nomeEvento]) return;

    ouvintes[nomeEvento].forEach((ouvinte) => ouvinte(dados));
}