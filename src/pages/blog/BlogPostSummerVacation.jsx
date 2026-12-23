
import React, { useEffect } from "react";
import { Helmet } from "react-helmet";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const BlogPostSummerVacation = () => {
   // Remove metadados estáticos conflitantes durante a exibição do artigo.
  useEffect(() => {
    const selectors = [
      'link[rel="canonical"]',
      'meta[name="description"]',
      'meta[name="robots"]',
      'meta[property^="og:"]',
      'meta[name^="twitter:"]'
    ];

    const staticTags = Array.from(
      document.head.querySelectorAll(selectors.join(","))
    ).filter(
      (tag) => !tag.hasAttribute("data-react-helmet")
    );

    const removedTags = staticTags.map((tag) => ({
      tag,
      placeholder: document.createComment(
        "baldshield-static-metadata"
      )
    }));

    removedTags.forEach(({ tag, placeholder }) => {
      tag.replaceWith(placeholder);
    });

    // Restaura os metadados originais ao sair do artigo.
    return () => {
      removedTags.forEach(({ tag, placeholder }) => {
        if (placeholder.parentNode) {
          placeholder.replaceWith(tag);
        }
      });
    };
  }, []);
  const siteUrl = "https://www.baldshield.com";
  const canonical = `${siteUrl}/blog/o-cuidado-nao-tira-ferias`;
  const imageBase = "/Blog/o-cuidado-nao-tira-ferias/";

  const title = "O cuidado não tira férias.";
  const subtitle = "Novos destinos. Novas experiências. Os mesmos cuidados.";
  const seoTitle = "Cuidados com o couro cabeludo no verão | BaldShield";
  const description = "Aproveite o verão com confiança. Descubra como pequenos hábitos de autocuidado ajudam a cuidar do couro cabeludo exposto durante as férias e viagens.";
  const publishedDate = "2026-12-23";
  const modifiedDate = "2026-12-23";
  const category = "Saúde & Bem-estar";

  const images = {
    hero: {
      src: `${imageBase}blog-baldshield-o-cuidado-nao-tira-ferias.webp`,
      alt: "Homem careca com barba grisalha e óculos de sol em uma praia tropical, representando liberdade, autocuidado e confiança durante as férias de verão."
    },
    freedom: {
      src: `${imageBase}blog-baldshield-verao-liberdade-novas-experiencias.webp`,
      alt: "Casal sorridente em uma praia tropical, com homem careca de barba grisalha e óculos de sol, representando liberdade, bem-estar e novas experiências durante as férias de verão."
    },
    daily: {
      src: `${imageBase}blog-baldshield-verao-daily-autocuidado.webp`,
      alt: "Kit BaldShield DAILY, composto por um CLEAN 120 ml e dois DEFENSE 30 g, ao lado de acessórios de viagem em um ambiente tropical, representando praticidade e autocuidado durante as férias."
    },
    closing: {
      src: `${imageBase}blog-baldshield-verao-confianca-bem-estar.webp`,
      alt: "Homem careca com barba grisalha, óculos de sol e camisa de linho à beira-mar durante o pôr do sol, representando confiança, liberdade e bem-estar nas férias de verão."
    }
  };

  const references = [
    {
        "id": 1,
        "text": "Instituto Nacional de Câncer (INCA).",
        "label": "Como se proteger do câncer de pele",
        "url": "https://www.gov.br/inca/pt-br/assuntos/causas-e-prevencao-do-cancer/exposicao-solar/como-se-proteger-do-cancer-de-pele"
    },
    {
        "id": 2,
        "text": "Organização Mundial da Saúde (OMS).",
        "label": "Radiação ultravioleta e saúde",
        "url": "https://www.who.int/news-room/fact-sheets/detail/ultraviolet-radiation"
    },
    {
        "id": 3,
        "text": "American Academy of Dermatology (AAD).",
        "label": "Orientações sobre aplicação de protetor solar",
        "url": "https://www.aad.org/public/everyday-care/sun-protection/shade-clothing-sunscreen/how-to-apply-sunscreen"
    }
];

  const organization = {
    "@type": "Organization",
    "@id": `${siteUrl}/#organization`,
    name: "BaldShield",
    url: `${siteUrl}/`
  };

  const schema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${canonical}#article`,
    url: canonical,
    headline: title,
    alternativeHeadline: subtitle,
    description,
    inLanguage: "pt-BR",
    datePublished: publishedDate,
    dateModified: modifiedDate,
    articleSection: category,
    isAccessibleForFree: true,
    timeRequired: "PT4M",
    author: {
      "@type": "Organization",
      name: "BaldShield Editorial",
      url: `${siteUrl}/blog`,
      parentOrganization: organization
    },
    publisher: organization,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": canonical
    },
    image: Object.values(images).map((image) => ({
        "@type": "ImageObject",
        url: `${siteUrl}${image.src}`,
        contentUrl: `${siteUrl}${image.src}`,
        description: image.alt
    })),
    about: [
      {
            "@type": "Thing",
            "name": "Verão"
      },
      {
            "@type": "Thing",
            "name": "Autocuidado"
      },
      {
            "@type": "Thing",
            "name": "Couro cabeludo exposto"
      },
      {
            "@type": "Thing",
            "name": "Fotoproteção"
      },
      {
            "@type": "Thing",
            "name": "Viagens"
      }
],
    keywords: [
      "cuidados com o couro cabeludo no verão",
      "férias",
      "autocuidado",
      "couro cabeludo exposto",
      "BaldShield DAILY"
],
    citation: references.map((reference) => ({
      "@type": "CreativeWork",
      name: `${reference.text} ${reference.label}`,
      url: reference.url
    }))
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "BaldShield",
        item: `${siteUrl}/`
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Blog",
        item: `${siteUrl}/blog`
      },
      {
        "@type": "ListItem",
        position: 3,
        name: title,
        item: canonical
      }
    ]
  };

  const headingClass =
    "mb-5 mt-14 text-left text-3xl font-bold text-white md:text-4xl";

  const paragraphClass = "mb-6";

  const imageClass =
    "my-12 overflow-hidden rounded-[2rem] border border-zinc-800 bg-zinc-950";

  const linkClass =
    "font-semibold text-primary underline underline-offset-4";

  const headingStyle = {
    fontFamily: "Playfair Display, serif"
  };

  const Photo = ({ image }) => (
    <figure className={imageClass}>
      <img
        src={image.src}
        alt={image.alt}
        className="h-auto w-full"
        loading="lazy"
        decoding="async"
      />
    </figure>
  );

  const Reference = ({ number }) => (
    <sup className="ml-1">
      <a
        href={`#referencia-${number}`}
        className="font-semibold text-primary"
        aria-label={`Consultar referência ${number}`}
      >
        [{number}]
      </a>
    </sup>
  );

  return (
    <>
      <Helmet>
        <html lang="pt-BR" />

        {/* SEO técnico */}
        <title>{seoTitle}</title>
        <meta name="description" content={description} />
        <meta
          name="robots"
          content="index, follow, max-image-preview:large, max-snippet:-1"
        />
        <meta name="author" content="BaldShield Editorial" />
        <link rel="canonical" href={canonical} />

        {/* Open Graph */}
        <meta property="og:type" content="article" />
        <meta property="og:site_name" content="BaldShield" />
        <meta property="og:locale" content="pt_BR" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={canonical} />
        <meta
          property="og:image"
          content={`${siteUrl}${images.freedom.src}`}
        />
        <meta property="og:image:type" content="image/webp" />
        <meta property="og:image:alt" content={images.freedom.alt} />
        <meta property="article:published_time" content={publishedDate} />
        <meta property="article:modified_time" content={modifiedDate} />
        <meta property="article:section" content={category} />

        {/* Twitter / X Cards */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <meta
          name="twitter:image"
          content={`${siteUrl}${images.freedom.src}`}
        />
        <meta name="twitter:image:alt" content={images.freedom.alt} />

        {/* Dados estruturados */}
        <script type="application/ld+json">
          {JSON.stringify(schema)}
        </script>

        <script type="application/ld+json">
          {JSON.stringify(breadcrumbSchema)}
        </script>
      </Helmet>

      <Header />

      <main className="bg-black text-zinc-200">
        <article
          lang="pt-BR"
          aria-labelledby="article-title"
          className="mx-auto max-w-5xl px-6 pb-24 pt-16 md:px-8 md:pt-24"
        >
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex flex-wrap items-center gap-2 text-sm text-zinc-500"
          >
            <a href="/" className="transition-colors hover:text-primary">
              Home
            </a>
            <span aria-hidden="true">/</span>
            <a href="/blog" className="transition-colors hover:text-primary">
              Blog
            </a>
            <span aria-hidden="true">/</span>
            <span aria-current="page" className="text-zinc-300">
              O cuidado não tira férias
            </span>
          </nav>

          {/* Cabeçalho editorial */}
          <header className="mb-12 max-w-4xl text-left">
            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.3em] text-primary">
              Saúde &amp; Bem-estar
            </p>

            <h1
              id="article-title"
              className="text-4xl font-bold leading-tight text-white md:text-6xl"
              style={headingStyle}
            >
              {title}
            </h1>

            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-zinc-300 md:text-xl">
              {subtitle}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3 text-sm text-zinc-500">
              <time dateTime={publishedDate}>23 dez. 2026</time>
              <span aria-hidden="true">•</span>
              <span>BaldShield Editorial</span>
              <span aria-hidden="true">•</span>
              <span>4 min de leitura</span>
            </div>
          </header>

          {/* Imagem principal */}
          <figure className="mx-auto mb-14 max-w-xl overflow-hidden rounded-[2rem] border border-zinc-800 bg-zinc-950">
            <img
              src={images.hero.src}
              alt={images.hero.alt}
              className="h-auto w-full"
              loading="eager"
              fetchpriority="high"
            />
          </figure>

          <div className="mx-auto max-w-3xl text-lg leading-relaxed text-zinc-300">

              <p className={paragraphClass}>O verão chegou. É tempo de desacelerar, preparar as malas, descobrir novos lugares, reencontrar pessoas queridas e aproveitar os pequenos prazeres da vida.</p>
              <p className={paragraphClass}>Seja em uma praia paradisíaca, em uma viagem com a família, à beira da piscina ou simplesmente em um passeio ao ar livre, essa época nos convida a viver novas experiências.</p>
              <p className={paragraphClass}>Mudamos de cenário, de horários e até de rotina. Mas existe algo que merece continuar presente: o cuidado com nós mesmos.</p>
              <p className={paragraphClass}>Afinal, o cuidado não tira férias.</p>
            <section aria-labelledby="chegou-a-hora">
              <h2 id="chegou-a-hora" className={headingClass} style={headingStyle}>01. Chegou a hora de aproveitar</h2>
              <Photo image={images.freedom} />
              <p className={paragraphClass}>Sentir a brisa do mar, caminhar pela areia, conhecer uma nova cidade ou assistir ao pôr do sol sem pressa.</p>
              <p className={paragraphClass}>O verão nos lembra que a vida também é feita desses momentos.</p>
              <p className={paragraphClass}>Para quem tem o couro cabeludo exposto, aproveitar essa liberdade significa também reconhecer as necessidades de uma região da pele que merece atenção especial.</p>
              <p className={paragraphClass}>Sol, calor, suor, vento, água salgada e cloro fazem parte das experiências dessa estação, mas também podem contribuir para o ressecamento, a irritação e o desconforto da pele.</p>
              <p className={paragraphClass}>Cuidar-se não significa abrir mão desses momentos. Significa aproveitá-los de forma mais consciente.</p>
            </section>
            <section aria-labelledby="o-sol">
              <h2 id="o-sol" className={headingClass} style={headingStyle}>02. O sol não tira férias</h2>
              <p className={paragraphClass}>Durante o verão, passamos mais tempo ao ar livre e, consequentemente, podemos aumentar nossa exposição à radiação ultravioleta.</p>
              <p className={paragraphClass}>O couro cabeludo exposto merece atenção especial por estar diretamente sujeito à incidência dos raios solares.</p>
              <p className={paragraphClass}>Mesmo em dias nublados, a radiação ultravioleta pode atingir nossa pele. Na praia, a reflexão da radiação pela areia e pela água também pode contribuir para essa exposição. <Reference number={2} /></p>
              <p className={paragraphClass}>O Instituto Nacional de Câncer (INCA) orienta que a proteção contra a radiação solar faça parte dos nossos hábitos diários. <Reference number={1} /></p>
              <p className={paragraphClass}>Entre as principais medidas de prevenção estão:</p>
              <ul className="mb-8 list-disc space-y-3 pl-6 marker:text-primary">
                <li>Evitar a exposição direta ao sol entre 10h e 16h.</li>
                <li>Buscar áreas de sombra.</li>
                <li>Utilizar chapéus que ofereçam cobertura adequada.</li>
                <li>Usar óculos de sol com proteção UV.</li>
                <li>Utilizar protetor solar de amplo espectro e respeitar as orientações de aplicação e reaplicação. <Reference number={3} /></li>
              </ul>
              <p className={paragraphClass}>Esses cuidados são importantes não apenas durante as férias, mas em todas as estações do ano.</p>
              <p className={paragraphClass}><strong className="text-white">Prevenir não significa deixar de viver. Significa cuidar do presente e do futuro.</strong></p>
            </section>
            <section aria-labelledby="o-cuidado">
              <h2 id="o-cuidado" className={headingClass} style={headingStyle}>03. O cuidado acompanha você</h2>
              <p className={paragraphClass}>Durante as férias, manter uma rotina de autocuidado não precisa ser complicado.</p>
              <p className={paragraphClass}>Pequenos hábitos podem ajudar a preservar a saúde e o conforto da pele do couro cabeludo, mesmo longe de casa.</p>
              <h3 className="mb-4 mt-8 text-2xl font-bold text-primary">Limpeza</h3>
              <p className={paragraphClass}>O calor e as atividades ao ar livre podem aumentar a transpiração e o acúmulo de impurezas. Uma limpeza suave ajuda a remover esses resíduos sem agredir a pele.</p>
              <h3 className="mb-4 mt-8 text-2xl font-bold text-primary">Hidratação</h3>
              <p className={paragraphClass}>O contato frequente com a água do mar, o cloro da piscina e o vento pode contribuir para o ressecamento da pele. A hidratação ajuda a preservar sua barreira natural e seu conforto.</p>
              <h3 className="mb-4 mt-8 text-2xl font-bold text-primary">Proteção</h3>
              <p className={paragraphClass}>Adotar medidas de proteção contra a exposição solar é fundamental. Chapéus, sombra e o uso adequado de protetor solar são aliados importantes durante as atividades ao ar livre. <Reference number={1} /> <Reference number={3} /></p>
              <p className={paragraphClass}>Não é necessário transformar as férias em uma rotina cheia de regras. Basta incorporar hábitos simples que façam sentido para o seu dia.</p>
            </section>
            <section aria-labelledby="bagagem">
              <h2 id="bagagem" className={headingClass} style={headingStyle}>04. O que levar na bagagem?</h2>
              <p className={paragraphClass}>Antes de sair para aproveitar o verão, reserve um espaço para os seus cuidados pessoais.</p>
              <p className={paragraphClass}><strong className="text-white">Seu checklist de verão:</strong></p>
              <ul className="mb-8 list-disc space-y-3 pl-6 marker:text-primary">
                <li>Produto de limpeza suave para o couro cabeludo.</li>
                <li>Hidratante adequado às necessidades da sua pele.</li>
                <li>Protetor solar de amplo espectro.</li>
                <li>Chapéu com cobertura adequada.</li>
                <li>Óculos de sol com proteção UV.</li>
                <li>Garrafa de água.</li>
                <li>Lenços para auxiliar na remoção do excesso de suor.</li>
              </ul>
              <p className={paragraphClass}>Mais do que levar muitos produtos, o importante é escolher aqueles que facilitam sua rotina e acompanham seu estilo de vida.</p>
              <p className={paragraphClass}>Afinal, praticidade também é uma forma de autocuidado.</p>
            </section>
            <section aria-labelledby="daily">
              <h2 id="daily" className={headingClass} style={headingStyle}>05. Novos destinos. O mesmo cuidado.</h2>
              <Photo image={images.daily} />
              <p className={paragraphClass}>Na BaldShield, acreditamos que o autocuidado deve acompanhar você em todos os momentos da vida.</p>
              <p className={paragraphClass}>Foi com esse propósito que desenvolvemos o <strong className="text-white">BaldShield DAILY</strong>, uma combinação que reúne:</p>
              <ul className="mb-8 list-disc space-y-3 pl-6 marker:text-primary">
                <li>1 CLEAN — 120 ml.</li>
                <li>2 DEFENSE — Acqua Fluid Hidratante FPS 70, 30 g cada.</li>
              </ul>
              <p className={paragraphClass}>Uma proposta pensada para facilitar a rotina diária de cuidados com o couro cabeludo exposto, dentro e fora de casa.</p>
              <p className={paragraphClass}>Um DEFENSE para sua rotina em casa. Outro para acompanhar você na mochila, na bolsa ou na bagagem.</p>
              <p className={paragraphClass}>Porque o cuidado começa em casa.</p>
              <p className={paragraphClass}><strong className="text-white">E acompanha você.</strong></p>
            </section>
            <section aria-labelledby="viva-o-verao">
              <h2 id="viva-o-verao" className={headingClass} style={headingStyle}>06. Viva o verão com confiança</h2>
              <p className={paragraphClass}>Não importa se o seu destino está do outro lado do mundo ou a poucos quilômetros de casa.</p>
              <p className={paragraphClass}>O que importa são as experiências que você vive, as pessoas com quem compartilha esses momentos e as histórias que leva consigo.</p>
              <p className={paragraphClass}>Na BaldShield, acreditamos que o autocuidado é uma expressão de liberdade, autoestima e respeito por quem somos.</p>
              <p className={paragraphClass}>Que este verão seja repleto de novas descobertas, boas memórias e momentos inesquecíveis.</p>
              <p className={paragraphClass}>Que você encontre tempo para descansar, sorrir, conhecer novos lugares e, principalmente, cuidar de si.</p>
              <p className={paragraphClass}>Viaje.</p>
              <p className={paragraphClass}>Explore.</p>
              <p className={paragraphClass}>Descanse.</p>
              <p className={paragraphClass}>Viva.</p>
              <p className={paragraphClass}><strong className="text-white">O cuidado não tira férias.</strong></p>
              <p className={paragraphClass}><strong className="text-white">BALDSHIELD®</strong></p>
              <p className={paragraphClass}>Exposed Scalp Care.</p>
              <p className={paragraphClass}>Confidence for the Bold.</p>
              <Photo image={images.closing} />
            </section>

            {/* Referências */}
            <section
              aria-labelledby="referencias"
              className="mt-14 border-t border-zinc-800 pt-10"
            >
              <h2
                id="referencias"
                className="mb-5 text-2xl font-bold text-white"
                style={headingStyle}
              >
                Referências científicas e institucionais
              </h2>

              <ol className="list-decimal space-y-4 pl-6 text-base">
                {references.map((reference) => (
                  <li
                    key={reference.id}
                    id={`referencia-${reference.id}`}
                    className="scroll-mt-32"
                  >
                    {reference.text}{" "}
                    <a
                      href={reference.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={linkClass}
                    >
                      {reference.label}
                    </a>
                    .
                  </li>
                ))}
              </ol>

              <p className="mt-8 text-sm leading-relaxed text-zinc-400">
                <em>Este conteúdo tem caráter educativo e informativo e não substitui a orientação de um profissional de saúde. As recomendações gerais sobre o uso de protetores solares não constituem uma indicação de substituição desses produtos pelos cosméticos BaldShield.</em>
              </p>
            </section>

          </div>
        </article>
      </main>

      <Footer />
    </>
  );
};

export default BlogPostSummerVacation;
