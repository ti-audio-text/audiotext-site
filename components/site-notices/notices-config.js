/*
  Avisos do site. Este arquivo é a única coisa que precisa mudar para
  publicar, alterar ou encerrar um aviso.

  COMO ADICIONAR UM AVISO
  1. Copie um bloco abaixo e coloque no início da lista.
  2. Troque o "id" por um valor novo e único. O id é o que controla quem já
     fechou o aviso: id novo significa que todo mundo vê de novo, id repetido
     significa que quem já fechou não vê mais.
  3. Escreva "titulo", "corpo" e "botao". Sem travessão na copy.
  4. Defina "inicio" e "fim" no formato ISO com o fuso de Brasília (-03:00).
     O aviso aparece a partir de "inicio" e some sozinho depois de "fim",
     sem precisar de novo deploy.

  OPCIONAIS
  "linhas": lista de { rotulo, texto, tipo } exibida abaixo do corpo. O tipo
  "fechado" pinta o rótulo de vermelho e "aberto" pinta de verde. Linha sem
  rótulo mostra só o texto.
  "fecho": frase final em destaque.
  "tema": "natal" troca o visual pelo cartão de Natal, centralizado e com
  título em caixa alta.

  REGRAS
  Só o primeiro aviso dentro da janela de datas é exibido. Se nenhum estiver
  na janela, nada é renderizado e o componente não faz mais nada.
  Para encerrar um aviso antes da hora, adiante o "fim" ou remova o bloco.
  Lista vazia é válido: o site simplesmente não mostra aviso nenhum.
*/

window.AT_SITE_NOTICES = [
  {
    id: "recesso-fim-de-ano-2026",
    tema: "natal",
    titulo: "Recesso de final de ano",
    corpo:
      "De 19/12 a 03/01 estaremos em recesso, com atendimento em horários limitados.",
    linhas: [
      {
        rotulo: "Sem expediente",
        texto: "21, 22, 24, 25, 28, 29 e 31/12 e 01/01",
        tipo: "fechado",
      },
      {
        rotulo: "Plantão, com atendimento normal",
        texto: "23 e 30/12, das 9h às 18h",
        tipo: "aberto",
      },
      { texto: "Retornamos no dia 04/01." },
    ],
    fecho: "Feliz Natal e um ótimo Ano Novo a todos!",
    botao: "Entendi",
    inicio: "2026-12-18T00:00:00-03:00",
    fim: "2027-01-03T23:59:59-03:00",
  },
  {
    id: "feriado-nsl-2026",
    titulo: "Aviso de feriado",
    corpo:
      "Na terça-feira, 8 de setembro, celebramos o feriado de Nossa Senhora da Luz, padroeira de Curitiba, e não haverá expediente. Nosso atendimento ficará limitado nesse dia. Você pode enviar seu orçamento normalmente pelo site. Os prazos das solicitações recebidas no feriado serão contados a partir de quarta-feira, 9 de setembro.",
    botao: "Entendi",
    inicio: "2026-09-07T00:00:00-03:00",
    fim: "2026-09-08T23:59:59-03:00",
  },
];
