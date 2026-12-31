(() => {
  const $ = (selector) => document.querySelector(selector);

  const progressFill = $("#progressFill");
  const letterFlow = $("#letterFlow");
  const closingParagraphs = $("#closingParagraphs");
  const printButton = $("#printButton");

  function renderHeader() {
    $("#coverEyebrow").textContent = CARTA.capa.eyebrow;
    $("#coverTitle").textContent = CARTA.capa.titulo;
    $("#coverSubtitle").textContent = CARTA.capa.subtitulo;

    $("#letterDate").textContent = CARTA.cabecalho.data;
    $("#letterSalutation").textContent = CARTA.cabecalho.saudacao;
  }

  function createPhotoFigure(foto) {
    const figure = document.createElement("figure");
    figure.className = "scrapbook-photo";
    figure.style.setProperty("--tilt", foto.inclinacao || "-1.2deg");

    const tape = document.createElement("span");
    tape.className = `washi-tape tape-${foto.fita || "kraft"}`;
    tape.setAttribute("aria-hidden", "true");
    const tapeRotation = foto.inclinacao && foto.inclinacao.startsWith("-") ? "2.8deg" : "-2.8deg";
    tape.style.setProperty("--tape-rot", tapeRotation);

    const frame = document.createElement("div");
    frame.className = "photo-frame";

    const img = document.createElement("img");
    img.src = foto.src;
    img.alt = foto.alt || foto.legenda;
    img.loading = "lazy";
    img.decoding = "async";
    frame.append(img);

    const figcaption = document.createElement("figcaption");
    figcaption.className = "photo-caption";

    if (foto.tag) {
      const tag = document.createElement("span");
      tag.className = "photo-tag";
      tag.textContent = foto.tag;
      figcaption.append(tag);
    }

    const captionText = document.createElement("p");
    captionText.textContent = foto.legenda;
    figcaption.append(captionText);

    figure.append(tape, frame, figcaption);
    return figure;
  }

  function renderBlocks() {
    const fragment = document.createDocumentFragment();

    for (const bloco of CARTA.blocos) {
      if (bloco.tipo === "texto") {
        const section = document.createElement("section");
        section.className = "text-block reveal";

        if (bloco.capitulo) {
          const heading = document.createElement("h3");
          heading.className = "chapter-label";
          heading.textContent = bloco.capitulo;
          section.append(heading);
        }

        for (const texto of bloco.paragrafos) {
          const p = document.createElement("p");
          p.textContent = texto;
          section.append(p);
        }

        fragment.append(section);
      } else if (bloco.tipo === "citacao") {
        const quote = document.createElement("blockquote");
        quote.className = "pull-quote reveal";
        quote.textContent = `“${bloco.texto}”`;
        fragment.append(quote);
      } else if (bloco.tipo === "foto") {
        const wrap = document.createElement("div");
        const align = bloco.alinhamento ? `align-${bloco.alinhamento}` : "";
        wrap.className = `photo-block ${align} reveal`.trim();
        wrap.append(createPhotoFigure(bloco));
        fragment.append(wrap);
      } else if (bloco.tipo === "par-fotos") {
        const pair = document.createElement("div");
        pair.className = "photo-pair reveal";
        for (const foto of bloco.fotos) {
          pair.append(createPhotoFigure(foto));
        }
        fragment.append(pair);
      }
    }

    letterFlow.append(fragment);
  }

  function renderClosing() {
    for (const texto of CARTA.encerramento.paragrafos) {
      const p = document.createElement("p");
      p.textContent = texto;
      closingParagraphs.append(p);
    }

    $("#signatureLead").textContent = CARTA.encerramento.despedida;
    $("#signatureName").textContent = CARTA.encerramento.assinatura;
    $("#signaturePs").textContent = CARTA.encerramento.ps;
  }

  function setupScrollReveal() {
    const items = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -36px 0px" }
    );

    items.forEach((el) => observer.observe(el));
  }

  function setupReadingProgress() {
    function update() {
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      progressFill.style.width = `${(ratio * 100).toFixed(1)}%`;
    }

    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    update();
  }

  renderHeader();
  renderBlocks();
  renderClosing();
  setupScrollReveal();
  setupReadingProgress();

  printButton.addEventListener("click", () => window.print());
})();
