/*
  Componente de avisos do site.

  Entrada única: uma linha de <script defer> nas páginas públicas. Este
  arquivo carrega sozinho a config e o CSS do próprio módulo.

  Não toca em dataLayer, GTM, consent, formulários nem no iframe do
  orçamento. Sem dependência externa. Fora da janela de datas o componente
  não renderiza nada e não registra listener nenhum.

  Para mudar o aviso, edite notices-config.js. Não é preciso mexer aqui.
*/

(function () {
  "use strict";

  var BASE = "/components/site-notices/";
  var PREFIXO_STORAGE = "at-notice-dismissed:";
  var Z_INDEX_ABAIXO_DO_CONSENT = 9000; // consent usa 9998/9999/10000

  /* ---------- storage tolerante ---------- */
  function jaFechou(id) {
    try {
      return localStorage.getItem(PREFIXO_STORAGE + id) === "1";
    } catch (e) {
      return false; // storage bloqueado: mostra, e o fechamento vale pela sessão
    }
  }

  function marcaFechado(id) {
    try {
      localStorage.setItem(PREFIXO_STORAGE + id, "1");
    } catch (e) {
      /* sem storage o aviso volta na próxima visita, e tudo bem */
    }
  }

  /* ---------- janela de datas ---------- */
  function dentroDaJanela(aviso, agora) {
    if (!aviso || !aviso.id || !aviso.inicio || !aviso.fim) return false;
    var inicio = Date.parse(aviso.inicio);
    var fim = Date.parse(aviso.fim);
    if (isNaN(inicio) || isNaN(fim)) return false;
    return agora >= inicio && agora <= fim;
  }

  function avisoAtivo() {
    var lista = window.AT_SITE_NOTICES;
    if (!Array.isArray(lista) || !lista.length) return null;
    var agora = Date.now();
    for (var i = 0; i < lista.length; i++) {
      if (dentroDaJanela(lista[i], agora)) return lista[i];
    }
    return null;
  }

  /* ---------- tema de Natal ---------- */
  // Desenho fixo do próprio módulo, sem nenhum texto vindo da config.
  var CENA_NATAL =
    '<svg viewBox="0 0 380 124" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">' +
    '<circle cx="66" cy="32" r="13" fill="#f3e9c6"/>' +
    '<g fill="#3f5287"><path d="M300 60l22 48h-44z"/><path d="M336 70l18 38h-36z"/><path d="M92 72l18 36h-36z"/></g>' +
    '<path d="M184 98h12v14h-12z" fill="#7a5230"/>' +
    '<path d="M190 22l22 32h-44z" fill="#2f8f5b"/><path d="M190 40l30 38h-60z" fill="#28804f"/><path d="M190 60l40 42h-80z" fill="#217044"/>' +
    '<path d="M190 8l3 8h9l-7 5 3 9-8-5-8 5 3-9-7-5h9z" fill="#f6c445"/>' +
    '<g class="at-notice-luzes"><circle cx="184" cy="46" r="3" fill="#f6c445"/><circle cx="200" cy="50" r="3" fill="#e5484d"/>' +
    '<circle cx="174" cy="71" r="3" fill="#e5484d"/><circle cx="192" cy="70" r="3" fill="#8ec5ff"/><circle cx="208" cy="73" r="3" fill="#f6c445"/>' +
    '<circle cx="166" cy="95" r="3" fill="#8ec5ff"/><circle cx="190" cy="93" r="3" fill="#f6c445"/><circle cx="214" cy="96" r="3" fill="#e5484d"/></g>' +
    '<path d="M0 110Q95 96 190 108T380 104V124H0z" fill="#fff"/></svg>';

  function criaCenaNatal() {
    var cena = document.createElement("div");
    cena.className = "at-notice-cena";
    cena.setAttribute("aria-hidden", "true");
    cena.innerHTML = CENA_NATAL;
    for (var i = 0; i < 24; i++) {
      var floco = document.createElement("span");
      var lado = 2 + (i % 3) * 1.5 + "px";
      floco.className = "at-notice-floco";
      floco.style.left = ((i * 37) % 100) + "%";
      floco.style.top = ((i * 29) % 90) - 8 + "px";
      floco.style.width = lado;
      floco.style.height = lado;
      floco.style.animationDuration = 4 + ((i * 7) % 5) + "s";
      floco.style.animationDelay = "-" + ((i * 13) % 9) + "s";
      cena.appendChild(floco);
    }
    return cena;
  }

  function paragrafo(classe, texto) {
    var p = document.createElement("p");
    p.className = classe;
    p.textContent = texto;
    return p;
  }

  /* ---------- render ---------- */
  function carregaCss() {
    if (document.querySelector('link[data-at-notices="1"]')) return;
    var link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = BASE + "notices.css";
    link.setAttribute("data-at-notices", "1");
    document.head.appendChild(link);
  }

  function renderiza(aviso) {
    if (document.getElementById("at-notice")) return;
    carregaCss();

    var caixa = document.createElement("aside");
    caixa.id = "at-notice";
    caixa.className =
      aviso.tema === "natal" ? "at-notice at-notice-natal" : "at-notice";
    caixa.setAttribute("role", "status");
    caixa.setAttribute("aria-live", "polite");
    caixa.setAttribute("aria-label", aviso.titulo || "Aviso");

    var fechar = document.createElement("button");
    fechar.type = "button";
    fechar.className = "at-notice-x";
    fechar.setAttribute("aria-label", "Fechar aviso");
    fechar.textContent = "×";

    var titulo = document.createElement("p");
    titulo.className = "at-notice-titulo";
    titulo.textContent = aviso.titulo || "";

    var corpo = document.createElement("p");
    corpo.className = "at-notice-corpo";
    corpo.textContent = aviso.corpo || "";

    var ok = document.createElement("button");
    ok.type = "button";
    ok.className = "at-notice-botao";
    ok.textContent = aviso.botao || "Entendi";

    if (aviso.tema === "natal") caixa.appendChild(criaCenaNatal());
    caixa.appendChild(fechar);
    caixa.appendChild(titulo);
    caixa.appendChild(corpo);
    (aviso.linhas || []).forEach(function (linha) {
      var p = paragrafo("at-notice-linha", "");
      if (linha.rotulo) {
        var rotulo = document.createElement("strong");
        rotulo.className =
          "at-notice-rotulo at-notice-rotulo-" +
          (linha.tipo === "fechado" ? "fechado" : "aberto");
        rotulo.textContent = linha.rotulo;
        p.appendChild(rotulo);
      }
      p.appendChild(document.createTextNode(linha.texto || ""));
      caixa.appendChild(p);
    });
    if (aviso.fecho) caixa.appendChild(paragrafo("at-notice-fecho", aviso.fecho));
    caixa.appendChild(ok);
    caixa.style.zIndex = String(Z_INDEX_ABAIXO_DO_CONSENT);

    function encerra() {
      marcaFechado(aviso.id);
      caixa.classList.add("at-notice-saindo");
      document.removeEventListener("keydown", aoTeclar);
      setTimeout(function () {
        if (caixa.parentNode) caixa.parentNode.removeChild(caixa);
      }, 200);
    }

    function aoTeclar(ev) {
      // Não chama preventDefault nem stopPropagation: o Esc do modal do
      // orçamento e de qualquer outro componente continua funcionando.
      if (ev.key === "Escape" || ev.keyCode === 27) encerra();
    }

    fechar.addEventListener("click", encerra);
    ok.addEventListener("click", encerra);
    document.addEventListener("keydown", aoTeclar);

    document.body.appendChild(caixa);
    // A classe de entrada só entra no frame seguinte, para a transição rodar.
    requestAnimationFrame(function () {
      caixa.classList.add("at-notice-visivel");
    });
  }

  /* ---------- boot ---------- */
  function decide() {
    var aviso = avisoAtivo();
    if (!aviso) return; // fora de janela ou lista vazia: nada acontece
    if (jaFechou(aviso.id)) return;
    if (document.body) {
      renderiza(aviso);
    } else {
      document.addEventListener("DOMContentLoaded", function () {
        renderiza(aviso);
      });
    }
  }

  function carregaConfigEDecide() {
    if (window.AT_SITE_NOTICES) {
      decide();
      return;
    }
    var s = document.createElement("script");
    s.src = BASE + "notices-config.js";
    s.defer = true;
    s.onload = decide;
    s.onerror = function () {
      /* sem config não há aviso: falha silenciosa, nada quebra */
    };
    document.head.appendChild(s);
  }

  carregaConfigEDecide();
})();
