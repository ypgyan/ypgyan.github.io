---
nome: Sessions
resumo: "Um app para músicos estudarem juntos. Amigos, bandas e turmas criam um desafio, cada um registra a sessão de estudo com foto e o grupo acompanha o ranking."
situacao: em desenvolvimento
linha: React Native, Go, em desenvolvimento
ordem: 1
pagina: true
destaques:
  - "Funciona sem internet: a sessão fica no celular e sobe quando o sinal volta"
  - "App para iOS e Android em React Native, com API em Go"
  - "Agentes de IA planejam, implementam e conferem cada tarefa"
ficha:
  - nome: "Situação"
    valor: "Em desenvolvimento"
  - nome: "App"
    valor: "React Native, para iOS e Android"
  - nome: "API"
    valor: "Go com PostgreSQL"
  - nome: "Quem faz"
    valor: "Eu, com agentes de IA"
passos:
  - titulo: "Crie um desafio"
    texto: "Escolha o nome, as datas e como o grupo pontua. Depois mande o convite por link ou código."
  - titulo: "Registre a sessão"
    texto: "Marque quanto tempo estudou, o instrumento e o que praticou. A foto é opcional."
  - titulo: "Acompanhe o grupo"
    texto: "O ranking muda a cada registro, e o grupo curte e comenta no feed."
decisoes:
  - titulo: "Funciona sem internet"
    texto: "Sem sinal, o app guarda a sessão no celular e envia quando a conexão volta."
  - titulo: "Ranking que se corrige"
    texto: "Calculo os pontos a partir das sessões. Se você edita uma, a posição muda na hora."
  - titulo: "Foto por outro caminho"
    texto: "O app envia a foto direto para o armazenamento. A API autoriza o envio e confere o resultado."
  - titulo: "Testes desde o começo"
    texto: "Escrevo testes junto com cada parte da API. Assim posso mudar o código sem estragar o ranking de ninguém."
textoRelacionado:
  slug: sessions-sem-internet
  chamada: Ler como funciona sem internet
---

Estudar um instrumento sozinho é fácil de abandonar. Ninguém vê, ninguém cobra e o progresso demora a aparecer. O Sessions junta amigos, banda ou turma num desafio para cada um continuar praticando.
