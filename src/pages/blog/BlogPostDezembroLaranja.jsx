
import React, { useEffect } from "react";
import { Helmet } from "react-helmet";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const BlogPostDezembroLaranja = () => {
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
  const canonical = `${siteUrl}/blog/dezembro-laranja-protecao-couro-cabeludo`;
  const imageBase = "/Blog/dezembro-laranja/";

  const title = "O laranja é a nossa cor. A proteção é o nosso propósito.";
  const subtitle = "Dezembro Laranja: um novo olhar sobre a proteção do couro cabeludo exposto.";
  const seoTitle = "Dezembro Laranja: proteção do couro cabeludo | BaldShield";
  const description = "Dezembro Laranja: conheça a importância da proteção solar do couro cabeludo exposto, da prevenção do câncer de pele e dos cuidados diários.";
  const publishedDate = "2026-12-03T18:09:11-03:00";
  const modifiedDate = "2026-12-03T18:09:11-03:00";
  const category = "Saúde & Bem-estar";

  const images = {
    hero: {
      src: `${imageBase}blog-baldshield-dezembro-laranja-conscientizacao-prevencao-cancer-pele.webp`,
      alt: "Imagem da campanha BaldShield Dezembro Laranja de conscientização sobre a prevenção do câncer de pele."
    },
    ribbon: {
      src: `${imageBase}blog-baldshield-dezembro-laranja-laco-conscientizacao.webp`,
      alt: "Laço laranja de conscientização sobre a prevenção do câncer de pele na campanha BaldShield."
    },
    protection: {
      src: `${imageBase}blog-baldshield-dezembro-laranja-protecao-solar-couro-cabeludo.webp`,
      alt: "Homem careca aplicando protetor solar no couro cabeludo exposto."
    },
    daily: {
      src: `${imageBase}blog-baldshield-dezembro-laranja-protecao-solar-diaria.webp`,
      alt: "Homem careca com óculos de sol ao ar livre, representando os cuidados diários com a exposição solar."
    },
    diversity: {
      src: `${imageBase}blog-baldshield-dezembro-laranja-exposicao-solar-diversidade.webp`,
      alt: "Pessoas com couro cabeludo exposto representando diversidade e a importância da proteção solar."
    },
    campaign: {
      src: `${imageBase}blog-baldshield-dezembro-laranja-campanha-institucional.webp`,
      alt: "Campanha institucional BaldShield Dezembro Laranja: O laranja é a nossa cor. A proteção é o nosso propósito. Cuidar da cabeça também é cuidar da vida."
    }
  };

  const references = [
    {
      id: 1,
      text: "Parisi AV, Smith D, Schouten P, Turnbull DJ. Solar ultraviolet protection provided by human head hair. Photochemistry and Photobiology. 2009;85(1):250–254.",
      label: "PubMed",
      url: "https://pubmed.ncbi.nlm.nih.gov/18764896/"
    },
    {
      id: 2,
      text: "Sociedade Brasileira de Dermatologia.",
      label: "Dezembro Laranja — Campanha Nacional de Prevenção do Câncer de Pele",
      url: "https://sbd.org.br/campanha/dezembrolaranja/"
    },
    {
      id: 3,
      text: "Instituto Nacional de Câncer.",
      label: "Estimativa 2026–2028: Incidência de Câncer no Brasil",
      url: "https://www.gov.br/inca/pt-br/assuntos/cancer/numeros/estimativa/sintese-de-resultados-e-comentarios"
    },
    {
      id: 4,
      text: "Ministério da Saúde.",
      label: "Câncer de pele: prevenção, sintomas e fatores de risco",
      url: "https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/c/cancer-de-pele"
    },
    {
      id: 5,
      text: "Melanomas of the scalp: is hair coverage preventing early diagnosis?",
      label: "PubMed",
      url: "https://pubmed.ncbi.nlm.nih.gov/33128467/"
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
    timeRequired: "PT5M",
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
      { "@type": "Thing", name: "Dezembro Laranja" },
      { "@type": "Thing", name: "Prevenção do câncer de pele" },
      { "@type": "Thing", name: "Proteção solar do couro cabeludo" },
      { "@type": "Thing", name: "Fotoproteção" },
      { "@type": "Thing", name: "Diagnóstico precoce" },
      { "@type": "Thing", name: "Autocuidado" }
    ],
    keywords: [
      "Dezembro Laranja 2026",
      "proteção solar do couro cabeludo",
      "prevenção do câncer de pele",
      "couro cabeludo exposto",
      "fotoproteção para carecas",
      "BaldShield"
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
          content={`${siteUrl}${images.campaign.src}`}
        />
        <meta property="og:image:type" content="image/webp" />
        <meta property="og:image:alt" content={images.campaign.alt} />
        <meta property="article:published_time" content={publishedDate} />
        <meta property="article:modified_time" content={modifiedDate} />
        <meta property="article:section" content={category} />

        {/* Twitter / X Cards */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <meta
          name="twitter:image"
          content={`${siteUrl}${images.campaign.src}`}
        />
        <meta name="twitter:image:alt" content={images.campaign.alt} />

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
              Dezembro Laranja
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
              <time dateTime={publishedDate}>03 dez. 2026</time>
              <span aria-hidden="true">•</span>
              <span>BaldShield Editorial</span>
              <span aria-hidden="true">•</span>
              <span>5 min de leitura</span>
            </div>
          </header>

          {/* Imagem principal */}
          <figure className="mb-14 overflow-hidden rounded-[2rem] border border-zinc-800 bg-zinc-950">
            <img
              src={images.hero.src}
              alt={images.hero.alt}
              className="h-auto w-full"
              loading="eager"
              fetchpriority="high"
            />
          </figure>

          <div className="mx-auto max-w-3xl text-lg leading-relaxed text-zinc-300">

            {/* Seção 01 */}
            <section aria-labelledby="pele-exposta">
              <h2
                id="pele-exposta"
                className={headingClass}
                style={headingStyle}
              >
                A pele mais perto do sol. E uma das mais esquecidas.
              </h2>

              <p className={paragraphClass}>
                O Dezembro Laranja nos convida a refletir sobre a prevenção
                do câncer de pele. Mas queremos chamar a atenção para uma
                região que nem sempre recebe o cuidado que merece: o couro
                cabeludo.
              </p>

              <p className={paragraphClass}>
                Você protege o rosto, os braços e os ombros. Mas quando foi
                a última vez que pensou na proteção solar da sua cabeça?
              </p>

              <p className={paragraphClass}>
                Para quem é careca, possui cabelos raspados ou apresenta
                rarefação capilar, essa região fica mais diretamente exposta
                à radiação ultravioleta, com a redução da barreira física
                parcial oferecida pelos cabelos.
                <Reference number={1} />
              </p>

              <p className={paragraphClass}>
                Não porque a calvície seja um problema.
              </p>

              <p className={paragraphClass}>
                Mas porque toda pele exposta merece proteção.
              </p>
            </section>

            {/* Seção 02 */}
            <section aria-labelledby="uma-cor">
              <h2
                id="uma-cor"
                className={headingClass}
                style={headingStyle}
              >
                Uma cor. Dois significados. Um propósito.
              </h2>

              <Photo image={images.ribbon} />

              <p className={paragraphClass}>
                Desde 2014, a Sociedade Brasileira de Dermatologia promove
                o Dezembro Laranja, uma campanha nacional dedicada à
                conscientização sobre a prevenção e o diagnóstico precoce
                do câncer de pele.
                <Reference number={2} />
              </p>

              <p className={paragraphClass}>
                O laranja nos remete ao sol, ao calor e à importância
                da proteção.
              </p>

              <p className={paragraphClass}>
                Para a BaldShield, essa cor também carrega uma identidade.
                Representa energia, atitude, confiança e a coragem de
                assumir quem somos.
              </p>

              <p className={paragraphClass}>
                Neste dezembro, esses significados se encontram.
              </p>

              <p className={paragraphClass}>
                Não precisamos mudar nossas cores para abraçar essa causa.
                Precisamos ampliar o seu significado.
              </p>

              <p className={paragraphClass}>
                <strong className="text-primary">
                  O laranja é a nossa cor. A proteção é o nosso propósito.
                </strong>
              </p>
            </section>

            {/* Seção 03 */}
            <section aria-labelledby="memoria-da-pele">
              <h2
                id="memoria-da-pele"
                className={headingClass}
                style={headingStyle}
              >
                O sol tem memória. A pele também.
              </h2>

              <Photo image={images.protection} />

              <p className={paragraphClass}>
                Segundo o Instituto Nacional de Câncer (INCA), o Brasil
                deve registrar mais de 272 mil novos casos de câncer de
                pele por ano entre 2026 e 2028.
                <Reference number={3} />
              </p>

              <p className={paragraphClass}>
                Por trás desses números existem pessoas, histórias e uma
                necessidade coletiva de transformar informação em hábitos
                de prevenção.
              </p>

              <p className={paragraphClass}>
                Uma queimadura solar pode desaparecer em poucos dias.
                Os danos provocados pela radiação ultravioleta, entretanto,
                podem se acumular ao longo da vida.
              </p>

              <p className={paragraphClass}>
                E não estamos falando apenas de longos dias na praia.
              </p>

              <p className={paragraphClass}>
                Estamos falando da caminhada pela manhã, do almoço ao ar
                livre, da corrida de domingo e dos pequenos momentos de
                exposição que fazem parte da nossa rotina.
              </p>

              <p className={paragraphClass}>
                O sol não está presente apenas nas férias.
              </p>

              <p className={paragraphClass}>
                A proteção também não deveria estar.
              </p>
            </section>

            {/* Seção 04 */}
            <section aria-labelledby="prevencao">
              <h2
                id="prevencao"
                className={headingClass}
                style={headingStyle}
              >
                Prevenir não é viver com medo
              </h2>

              <Photo image={images.daily} />

              <p className={paragraphClass}>
                O sol faz parte de uma vida ativa. Está presente no esporte,
                nas viagens, nos encontros e nas experiências que nos fazem
                sentir livres.
              </p>

              <p className={paragraphClass}>
                Não queremos viver longe dele.
              </p>

              <p className={paragraphClass}>
                Queremos viver bem com ele.
              </p>

              <p className={paragraphClass}>
                Para isso, algumas atitudes merecem espaço na rotina:
              </p>

              <ul className="mb-8 list-disc space-y-4 pl-6 marker:text-primary">
                <li>
                  Utilize protetor solar de amplo espectro, com FPS 30 ou
                  superior, inclusive no couro cabeludo exposto.
                </li>
                <li>
                  Reaplique a proteção a cada duas horas durante a exposição
                  solar e após nadar ou transpirar intensamente, conforme
                  as orientações do produto.
                </li>
                <li>
                  Utilize chapéus ou outras coberturas que ofereçam
                  proteção adequada.
                </li>
                <li>
                  Procure áreas de sombra e evite a exposição direta
                  nos horários de maior intensidade solar.
                </li>
                <li>
                  Observe regularmente sua pele e mantenha o acompanhamento
                  dermatológico.
                  <Reference number={4} />
                </li>
              </ul>

              <p className={paragraphClass}>
                A fotoproteção é um conjunto de hábitos, não uma medida
                isolada.
              </p>
            </section>

            {/* Seção 05 */}
            <section aria-labelledby="conheca-sua-pele">
              <h2
                id="conheca-sua-pele"
                className={headingClass}
                style={headingStyle}
              >
                Conheça a pele que você nem sempre consegue ver
              </h2>

              <p className={paragraphClass}>
                Grande parte do couro cabeludo está fora do nosso campo
                natural de visão. Essa característica pode dificultar
                a identificação de alterações importantes.
              </p>

              <p className={paragraphClass}>
                Estudos científicos reforçam a necessidade de incluir essa
                região nas avaliações dermatológicas, independentemente
                da presença ou ausência de cabelos.
                <Reference number={5} />
              </p>

              <p className={paragraphClass}>
                Uma mancha que muda de aparência, uma lesão que cresce,
                uma ferida que não cicatriza ou um sinal que apresenta
                sangramento merecem atenção profissional.
              </p>

              <p className={paragraphClass}>
                Utilize espelhos ou peça ajuda a alguém de confiança
                para observar essa região.
              </p>

              <p className={paragraphClass}>
                Nem toda alteração significa câncer de pele, mas o
                diagnóstico precoce pode fazer uma diferença significativa
                no tratamento.
              </p>

              <p className={paragraphClass}>
                <strong className="text-white">
                  Cuidar também é aprender a observar.
                </strong>
              </p>
            </section>

            {/* Seção 06 */}
            <section aria-labelledby="protecao-sem-idade">
              <h2
                id="protecao-sem-idade"
                className={headingClass}
                style={headingStyle}
              >
                A proteção é uma atitude, não uma questão de idade
              </h2>

              <Photo image={images.diversity} />

              <p className={paragraphClass}>
                Seja aos 25, aos 40 ou aos 70 anos, independentemente
                do gênero, do tom de pele ou da razão pela qual o couro
                cabeludo está exposto, a proteção solar merece espaço
                na rotina.
              </p>

              <p className={paragraphClass}>
                O autocuidado não é uma tentativa de esconder quem somos.
              </p>

              <p className={paragraphClass}>
                É uma maneira de valorizar quem somos e quem ainda
                queremos ser.
              </p>

              <p className={paragraphClass}>
                Essa é a visão que move a BaldShield. Uma visão que vai
                além da estética e dos produtos, que reconhece a informação,
                a prevenção e a confiança como partes essenciais do cuidado.
              </p>
            </section>

            {/* Seção 07 */}
            <section aria-labelledby="protecao-continua">
              <h2
                id="protecao-continua"
                className={headingClass}
                style={headingStyle}
              >
                Dezembro termina. A proteção continua.
              </h2>

              <p className={paragraphClass}>
                Em algumas semanas, as luzes laranjas serão apagadas.
                As campanhas darão espaço a outras causas. O calendário
                avançará.
              </p>

              <p className={paragraphClass}>
                Mas o sol continuará nascendo.
              </p>

              <p className={paragraphClass}>
                O verdadeiro legado do Dezembro Laranja está nos hábitos
                que permanecem depois dele.
              </p>

              <p className={paragraphClass}>
                Que proteger a cabeça deixe de ser uma preocupação
                ocasional e passe a ser uma atitude cotidiana.
              </p>

              <p className={paragraphClass}>
                Porque cuidar da cabeça também é cuidar da vida.
              </p>

              <div className="my-10">
                <p
                  className="mb-3 text-2xl font-bold text-primary md:text-3xl"
                  style={headingStyle}
                >
                  O laranja é a nossa cor.
                </p>

                <p
                  className="mb-8 text-2xl font-bold text-white md:text-3xl"
                  style={headingStyle}
                >
                  A proteção é o nosso propósito.
                </p>

                <p className="mb-2 font-bold text-white">
                  BaldShield.
                </p>

                <p className="italic text-zinc-300">
                  Confidence for the Bold.
                </p>
              </div>

              <Photo image={images.campaign} />
            </section>

            {/* Informação de utilidade pública */}
            <aside
              aria-labelledby="informacao-que-transforma"
              className="my-14 rounded-3xl border border-primary/40 bg-zinc-950 p-6 md:p-8"
            >
              <h2
                id="informacao-que-transforma"
                className="mb-5 text-2xl font-bold text-primary md:text-3xl"
                style={headingStyle}
              >
                Informação que transforma
              </h2>

              <p className={paragraphClass}>
                No dia <time dateTime="2026-12-05">5 de dezembro de 2026</time>,
                das 9h às 15h, a Sociedade Brasileira de Dermatologia
                promoverá avaliações dermatológicas gratuitas em serviços
                credenciados pelo Brasil.
              </p>

              <p>
                Consulte os locais de atendimento no{" "}
                <a
                  href="https://sbd.org.br/campanha/dezembrolaranja/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  site oficial do Dezembro Laranja
                </a>
                .
              </p>
            </aside>

            {/* Conteúdo relacionado */}
            <section
              aria-labelledby="conteudo-relacionado"
              className="my-12 border-t border-zinc-800 pt-8"
            >
              <h2
                id="conteudo-relacionado"
                className="mb-4 text-2xl font-bold text-white"
                style={headingStyle}
              >
                Continue a leitura
              </h2>

              <p className="mb-4">
                Conheça também nosso artigo sobre envelhecimento saudável
                e os cuidados com o couro cabeludo ao longo da vida.
              </p>

              <a
                href="/blog/envelhecimento-couro-cabeludo-healthy-aging"
                className={linkClass}
              >
                Envelhecer bem também começa pela cabeça.
              </a>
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
                <em>
                  Este artigo integra a iniciativa editorial independente
                  da BaldShield de conscientização sobre a prevenção do
                  câncer de pele. Seu conteúdo possui caráter informativo
                  e não substitui a avaliação ou orientação de um
                  dermatologista.
                </em>
              </p>
            </section>

          </div>
        </article>
      </main>

      <Footer />
    </>
  );
};

export default BlogPostDezembroLaranja;
