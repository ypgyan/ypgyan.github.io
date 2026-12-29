---
titulo: Como o Sessions guarda uma sessão de estudo sem internet
resumo: A fila no celular, o teste que me fez mudar o reenvio e o limite de três dias para o ranking continuar justo.
data: 2026-12-29
assunto: Código
---

Imagine a cena: você estudou 45 minutos, abriu o app para registrar e o celular está sem sinal. O app mostra um erro, você deixa para depois e esquece. No outro dia, o ranking diz que você não estudou.

O Sessions é um app para músicos estudarem juntos. Um grupo cria um desafio, cada pessoa registra o que praticou e todos acompanham o ranking. O que eu quero do app é constância, então perder um registro por falta de internet seria perder o motivo de ele existir.

Neste texto eu conto como resolvi isso e o que não funcionou de primeira.

## Primeiro eu guardo, depois eu envio

Quando você toca em "Registrar sessão" sem internet, o app salva tudo no próprio celular: a duração, o instrumento, o que você estudou e uma cópia da foto, se tiver. A tela confirma o registro e mostra "Aguardando envio".

Essas sessões ficam numa fila, da mais antiga para a mais nova. O app tenta enviar a fila em quatro momentos:

- quando você abre o app;
- quando você volta para ele depois de usar outro;
- quando a internet volta;
- de tempos em tempos, com o app fechado, se o celular deixar.

Esse "se o celular deixar" é importante. Eu peço ao sistema para rodar o envio a cada 15 minutos, no mínimo, mas quem decide a hora é o iOS ou o Android. O iPhone, por exemplo, pode esperar até a madrugada. Por isso eu trato o envio com o app fechado como uma ajuda e conto com os outros três.

## O teste que me fez mudar o reenvio

A primeira versão parecia pronta. Aí veio um teste diferente: a internet do celular funcionava, mas a API estava fora do ar.

O app tentou enviar, não conseguiu e guardou a sessão. Até aí, tudo certo. O problema apareceu quando a API voltou, porque a sessão continuou parada. O app esperava o aviso de "a internet voltou", e esse aviso nunca chegou. Para o celular, a internet não tinha caído.

A correção foi tentar de novo sozinho enquanto o app está aberto, com um intervalo que aumenta:

```ts
const ESPERAS = [10_000, 20_000, 40_000, 60_000];

function proximaEspera(tentativa: number) {
  return ESPERAS[Math.min(tentativa, ESPERAS.length - 1)];
}
```

São 10 segundos, depois 20, depois 40 e, dali em diante, uma tentativa por minuto. O intervalo cresce para não encher de pedidos uma API que acabou de voltar.

Eu tinha juntado dois problemas num só. Estar sem internet e não conseguir falar com o servidor parecem a mesma coisa para quem usa, mas o código precisa tratar cada caso.

## E se a mesma sessão chegar duas vezes?

Tentar de novo traz outro risco. Pense nesta ordem:

1. o app envia a sessão;
2. a API salva;
3. a conexão cai antes de a resposta chegar.

O app não sabe que deu certo, então envia outra vez. Sem cuidado, seus 45 minutos virariam 90 no ranking.

Para evitar isso, o app cria o identificador da sessão na hora do registro e usa o mesmo em todas as tentativas. O pedido fica parecido com este:

```http
POST /v1/check-ins
```

```json
{
  "id": "0b9f6c1e-5a77-4c1b-9d53-2f1f8a7c4e10",
  "loggedAt": "2026-10-09T21:40:00-03:00",
  "loggedOn": "2026-10-09",
  "durationMinutes": 45,
  "instrument": "acoustic_guitar",
  "note": "Escalas maiores"
}
```

A primeira coisa que a API faz é procurar esse `id`. Se ele já existe e é seu, ela devolve a sessão que salvou antes e não conta de novo. O nome técnico disso é idempotência: repetir o mesmo pedido dá o mesmo resultado.

Isso também me deu tranquilidade no resto do código. Como repetir não causa estrago, o app pode tentar quantas vezes precisar.

## Em que dia a sessão conta?

Repare que o pedido leva duas informações de tempo: a hora exata (`loggedAt`) e o dia (`loggedOn`).

No começo, valia o dia em que a sessão chegava na API. Só que uma sessão de sexta, enviada no sábado, contaria no sábado. Para quem estudou na sexta, isso está errado.

Mudei a regra: vale o dia que estava na tela do celular quando você registrou. Se a tela dizia "Hoje, sex 9 out", é nesse dia que ela conta, mesmo que chegue depois.

## Por que existe um limite de 72 horas

A API aceita uma sessão até 72 horas depois do registro. Passou disso, ela recusa, e o app avisa: "Uma sessão não foi enviada. Ela foi registrada há mais de 3 dias."

Pode parecer duro com quem ficou sem sinal, mas o ranking é do grupo. Sem limite, alguém poderia mudar o resultado semanas depois. Pelo mesmo motivo, se o desafio acabou antes de a sessão chegar, ela fica no seu perfil e não entra naquele ranking. Resultado fechado continua fechado.

## O que eu levo daqui

Se você vai fazer algo parecido, eu começaria por três perguntas:

- O que acontece se o servidor cair e a internet continuar?
- O que acontece se o mesmo pedido chegar duas vezes?
- Até quando um registro atrasado ainda é justo com os outros?

A fila em si foi a parte simples. O trabalho estava nas respostas dessas perguntas, e a primeira eu só descobri testando.

O Sessions ainda está em desenvolvimento, então parte disso pode mudar quando mais gente usar. Se mudar, eu conto aqui. E se você já resolveu esse problema de outro jeito, me conta no LinkedIn.
