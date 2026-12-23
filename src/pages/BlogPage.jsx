import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';

  const posts = [
    
    {
      slug: "/blog/o-cuidado-nao-tira-ferias",
      title: "O cuidado não tira férias.",
      excerpt:
        "O verão é tempo de liberdade, descanso e novas experiências. Descubra como pequenos hábitos de autocuidado podem acompanhar você em qualquer destino. Afinal, o cuidado não tira férias.",
      category: "Saúde & Bem-estar",
      date: "23 dez. 2026",
      isNew: true,
      image:
        "/Blog/o-cuidado-nao-tira-ferias/blog-baldshield-o-cuidado-nao-tira-ferias.webp",
    },
   
    {
      slug: "/blog/dezembro-laranja-protecao-couro-cabeludo",
      title: "O laranja é a nossa cor. A proteção é o nosso propósito.",
      excerpt:
        "Dezembro Laranja: um novo olhar sobre a proteção do couro cabeludo exposto. Conheça a importância da fotoproteção, da prevenção do câncer de pele e dos hábitos de cuidado que devem permanecer durante todo o ano.",
      category: "Saúde & Bem-estar",
      date: "03 dez. 2026",
      isNew: true,
      image:
        "/Blog/dezembro-laranja/blog-baldshield-dezembro-laranja-conscientizacao-prevencao-cancer-pele.webp",
    },

    {
      slug: "/blog/envelhecimento-couro-cabeludo-healthy-aging",
      title: "Envelhecer bem também começa pela cabeça.",
      excerpt:
        "Envelhecer bem não significa tentar parecer mais jovem. Significa cuidar de si em cada etapa da vida. Descubra como o tempo e a exposição solar transformam a pele do couro cabeludo e por que pequenos hábitos podem fazer diferença na construção de uma longevidade saudável.",
      category: "Saúde & Bem-estar",
      date: "30 nov. 2026",
      isNew: false,
      image:
        "/Blog/envelhecimento-couro-cabeludo/blog-baldshield-envelhecimento-saudavel-couro-cabeludo.webp",
    },

    {
      slug: "/blog/baldshield-nossa-historia-finalmente-ser-visto",
      title: "BaldShield: não é sobre ter cabelo. É sobre finalmente ser visto.",
      excerpt:
        "Nove meses de dedicação, escolhas e sonhos. Conheça a história de como nasceu a BaldShield, uma marca brasileira criada para quem sempre mereceu ser visto e cuidado.",
      category: "Nossa História",
      date: "13 nov. 2026",
      isNew: false,
      image:
        "/Blog/lancamento-baldshield-2026/blog-baldshield-capa-finalmente-ser-visto.webp",
    },

    
    {
      slug: "/blog/novembro-azul-coragem-cuidar-saude",
      title: "Novembro Azul: coragem também é falar sobre a própria saúde",
      excerpt:
        "Existem conversas que exigem coragem. Entenda a importância do diagnóstico precoce, da informação e do cuidado com a saúde masculina.",
      category: "Saúde Masculina",
      date: "02 nov. 2026",
      isNew: false,
      image:
        "/Blog/novembro-azul-2026/baldshield-novembro-azul-2026-coragem-saude-masculina.webp",
    },



    {
      slug: "/blog/como-reaplicar-protetor-solar-na-careca",
      title: "Protetor solar na careca: quando e como reaplicar ao longo do dia?",
      excerpt:
        "Aplicar protetor solar pela manhã é suficiente? Entenda quando e como reaplicar no couro cabeludo exposto, mesmo usando FPS elevado, e descubra como incluir a proteção na rotina.",
      category: "Cuidados & Scalp Care",
      date: "28 out. 2026",
      isNew: false,
      image:
        "/Blog/reaplicacao-protetor-solar-2026/baldshield-protetor-solar-careca-reaplicacao-2026.webp",
    },

    {
      slug: "/blog/como-escolher-produtos-couro-cabeludo-exposto",
      title: "Como escolher produtos para o couro cabeludo exposto? 7 critérios antes de comprar",
      excerpt:
        "Entre skincare e haircare, como escolher produtos para o couro cabeludo exposto? Conheça 7 critérios para avaliar formulação, procedência, segurança e regularização na Anvisa.",
      category: "Cuidados & Scalp Care",
      date: "19 out. 2026",
      isNew: false,
      image:
        "/Blog/como-escolher-produtos-2026/baldshield-como-escolher-produtos-couro-cabeludo-exposto.webp",
    },


    {
      slug: "/blog/outubro-rosa-cuidado-couro-cabeludo",
      title: "Outubro Rosa: quando o cabelo cai, o cuidado com a pele continua",
      excerpt:
        "Entre as transformações que podem acompanhar o tratamento do câncer de mama, a perda dos cabelos é uma experiência profundamente pessoal. Um olhar sobre identidade, sensibilidade e acolhimento.",
      category: "Saúde & Bem-estar",
      date: "12 out. 2026",
      isNew: false,
      image:
        "/Blog/outubro-rosa-2026/outubro-rosa-cuidado-couro-cabeludo-baldshield.webp",
    },


    {
      slug: "/blog/exposed-scalp-care-couro-cabeludo-exposto",
      title: "Exposed Scalp Care: o cuidado com o couro cabeludo exposto",
      excerpt:
        "Quando o cabelo deixa de ser a cobertura permanente do couro cabeludo, a condição de exposição muda. Conheça o conceito de Exposed Scalp Care.",
      category: "Scalp Care & BaldShield",
      date: "04 out. 2026",
      isNew: false,
      image:
        "/Blog/exposed-scalp-care/exposed-scalp-care-baldshield.webp",
    },

    {
      slug: "/blog/coceira-couro-cabeludo-exposto",
      title: "Por que o couro cabeludo exposto pode coçar?",
      excerpt:
        "Nem toda coceira significa pele seca. Entenda alguns dos fatores que podem estar por trás do incômodo no couro cabeludo exposto.",
      category: "Cuidados & Scalp Care",
      date: "28 set. 2026",
      isNew: false,
      image:
        "/Blog/coceira-couro-cabeludo-exposto/coceira-couro-cabeludo-exposto-baldshield.webp",
    },
  
    {
    slug: "/blog/quantos-brasileiros-vivem-com-pouco-ou-nenhum-cabelo",
    title: "Quantos brasileiros vivem com pouco ou nenhum cabelo?",
    excerpt:
      "Milhões de brasileiros convivem com algum grau de perda capilar. Mas quantos vivem hoje com o couro cabeludo parcial ou totalmente exposto?",
    category: "Comportamento & Scalp Care",
    date: "22 set. 2026",
    isNew: false,
    image:
      "/Blog/quantos-brasileiros-cabelo/quantos-brasileiros-pouco-nenhum-cabelo-baldshield.webp",
  },

  
  {
  slug: "/blog/bone-protege-ou-prejudica-couro-cabeludo-exposto",
  title: "Boné protege ou prejudica o couro cabeludo exposto?",
  excerpt:
    "Estilo, proteção e conforto. Entenda o que o boné realmente faz pelo couro cabeludo exposto — e quais são os seus limites.",
  category: "Comportamento & Scalp Care",
  date: "13 set. 2026",
  isNew: false,
  image:
    "/Blog/bone-couro-cabeludo/bone-protege-couro-cabeludo-exposto-baldshield.webp",
  },

  {
  slug: "/blog/acido-hialuronico-couro-cabeludo-exposto",
  title: "Ácido hialurônico no couro cabeludo exposto: faz sentido?",
  excerpt:
    "Um dos ativos mais conhecidos do skincare também pode fazer parte do cuidado do couro cabeludo exposto. Entenda sua relação com hidratação, formulação e scalp care.",
  category: "Ciência & Scalp Care",
  date: "07 set. 2026",
  isNew: false,
  image:
    "/Blog/acido-hialuronico/acido-hialuronico-couro-cabeludo-exposto-baldshield.webp",
  },
  
  {
  slug: "/blog/protetor-solar-careca-couro-cabeludo",
  title: "Seu protetor solar termina na testa?",
  excerpt:
    "Você protege o rosto do sol. Mas, quando o couro cabeludo está exposto, por que a rotina deveria terminar exatamente na testa?",
  category: "Proteção & Prevenção",
  date: "26 ago. 2026",
  isNew: false,
  image:
    "/Blog/protetor-solar-careca/protetor-solar-careca-couro-cabeludo-baldshield.webp",
  },
  
  
  {
  slug: "/blog/couro-cabeludo-exposto-skincare-scalp-care",
  title: "O couro cabeludo exposto ainda cabe no skincare tradicional?",
  excerpt:
    "Entre skincare, haircare e scalp care, existe uma região que ainda ocupa um espaço particular: o couro cabeludo permanentemente exposto.",
  category: "Scalp Care",
  date: "19 ago. 2026",
  isNew: false,
  image:
    "/Blog/couro-cabeludo-exposto/scalp-care-quem-nao-tem-cabelo-baldshield.webp",
  },

  {
  slug: "/blog/skincare-para-careca-couro-cabeludo-exposto",
  title:
    "Existe skincare para careca? O mercado começa a olhar para o couro cabeludo exposto",
  excerpt:
    "Entenda por que o scalp care começa a olhar para o couro cabeludo exposto como uma área de pele que merece cuidados próprios.",
  category: "Scalp Care",
  date: "11 ago. 2026",
  isNew: false,
  image:
    "/Blog/skincare-careca/scalp-care-careca-couro-cabeludo-exposto-baldshield.webp",
  },
    
  {
  slug: "/blog/como-raspar-a-cabeca-corretamente",
  title: "Como raspar a cabeça corretamente: o guia definitivo",
  excerpt:
    "Aprenda como preparar a pele, usar a lâmina corretamente e evitar irritações para manter o couro cabeludo saudável.",
  category: "Scalp Care",
  date: "03 ago. 2026",
  isNew: false,
  image:
    "/Blog/como-raspar-a-cabeca/como-raspar-cabeca-corretamente-baldshield.webp",
  },
  
  {
  slug: "/blog/couro-cabeludo-sensivel-por-que-ele-pode-ficar-irritado",
  title:
    "Couro cabeludo sensível: por que ele pode ficar irritado mesmo sem cabelos?",
  excerpt:
    "Descubra por que o couro cabeludo continua vulnerável mesmo sem cabelos e quais cuidados ajudam a proteger sua barreira natural.",
  category: "Saúde do couro cabeludo",
  date: "24 jul. 2026",
  isNew: false,
  image:
    "/Blog/couro-cabeludo-sensivel/couro-cabeludo-sensivel-irritacao-baldshield.webp",
  },
  
  {
  slug: "/blog/por-que-minha-careca-fica-oleosa-tao-rapido",
  title: "Por que minha careca fica oleosa tão rápido?",
  excerpt:
    "Entenda por que o couro cabeludo continua produzindo oleosidade mesmo sem cabelos e como manter a pele equilibrada.",
  category: "Oleosidade",
  date: "16 jul. 2026",
  isNew: false,
  image:
    "/Blog/oleosidade-couro-cabeludo/homem-careca-oleosidade-couro-cabeludo-baldshield.webp",
  },
  
  
  {
  slug: "/blog/por-que-homens-carecas-deveriam-proteger-o-couro-cabeludo",
  title: "Por que homens carecas deveriam proteger o couro cabeludo todos os dias?",
  excerpt:
    "Entenda por que proteger diariamente o couro cabeludo é um dos cuidados mais importantes para homens carecas.",
  category: "Proteção",
  date: "30 jun. 2026",
  isNew: false,
  image:
    "/Blog/protecao-couro-cabeludo/homem-careca-protecao-couro-cabeludo-baldshield.webp",
  },
  
  {
  slug: "/blog/por-que-homens-carecas-deveriam-hidratar-o-couro-cabeludo",
  title: "Por que homens carecas deveriam hidratar o couro cabeludo?",
  excerpt:
    "Descubra por que a hidratação é essencial para manter o couro cabeludo saudável, confortável e com melhor aparência.",
  category: "Hidratação",
  date: "23 jun. 2026",
  isNew: false,
  image:
    "/Blog/hidratacao-couro-cabeludo/homem-careca-hidratacao-couro-cabeludo-baldshield.webp",
  },
  
  
  {
  slug: "/blog/por-que-homens-carecas-deveriam-limpar-o-couro-cabeludo",
  title: "Por que homens carecas deveriam limpar o couro cabeludo?",
  excerpt:
  "Descubra por que a limpeza adequada é o primeiro passo para manter o couro cabeludo saudável, equilibrado e preparado para hidratação e proteção.",
  category: "Limpeza",
  date: "15 jun. 2026",
  isNew: false,
  image:
  "/Blog/limpeza-couro-cabeludo/homem-careca-limpeza-couro-cabeludo-baldshield.webp",
  },

  {
  slug: "/blog/por-que-minha-careca-brilha-na-camera",
  title: "Por que minha careca parece mais brilhante na câmera?",
  excerpt:
    "Entenda como iluminação, câmeras, telas e reflexos podem alterar a aparência do couro cabeludo em videoconferências.",
  category: "Aparência digital",
  date: "09 jun. 2026",
  isNew: false,
  },
  {
    slug: '/blog/o-que-e-scalp-defense-system',
    title: 'O que é o Scalp Defense System™?',
    excerpt:
      'Conheça o método criado pela BaldShield para cuidar do couro cabeludo exposto através dos pilares Clean, Hydrate, Protect e Control.',
    category: 'Scalp Defense System™',
    date: '05 jun. 2026',
    isNew: false,
  },
  {
    slug: '/blog/rotina-ideal-para-homens-carecas',
    title: 'A rotina ideal para homens carecas',
    excerpt:
      'Muito além da estética: por que o couro cabeludo exposto exige cuidados específicos no dia a dia.',
    category: 'Scalp care',
  },
  {
    slug: '/blog/o-segredo-do-carvao-de-bambu',
    title: 'O segredo por trás do carvão de bambu',
    excerpt:
      'Como os lenços anti-oleosidade ajudam a controlar o brilho da pele e do couro cabeludo.',
    category: 'Cuidados',
  },
  {
    slug: '/blog/risco-invisivel-no-couro-cabeludo',
    title: 'O risco invisível no couro cabeludo',
    excerpt:
      'Por que homens com pouco ou nenhum cabelo precisam redobrar o cuidado com o sol e a pele exposta.',
    category: 'Prevenção',
  },
  {
    slug: '/blog/dia-zero-careca-confianca',
    title: 'O Dia Zero: o maior upgrade de confiança de um homem',
    excerpt:
      'O momento em que você para de esconder e assume o controle.',
    category: 'Identidade',
  },
  {
    slug: '/blog/por-que-a-careca-brilha',
    title: 'Por que a careca brilha?',
    excerpt:
      'A ciência do couro cabeludo e o segredo do acabamento matte premium.',
    category: 'Scalp care',
  },
];

const BlogPage = () => {
  return (
    <>
      <Helmet>
        <title>Blog BaldShield | Cuidados para couro cabeludo</title>
        <meta
          name="description"
          content="Conteúdos sobre cuidado, proteção e controle de brilho para homens carecas."
        />
      </Helmet>

      <div className="min-h-screen bg-black text-white">
        <Header />

        <section className="px-6 py-24 md:px-12 lg:px-20">
          <div className="mx-auto max-w-6xl">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.35em] text-primary">
              Blog BaldShield
            </p>

            <h1
              className="mb-6 max-w-4xl text-5xl font-bold leading-tight md:text-6xl"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Conteúdo para quem assumiu a careca.
            </h1>

            <p className="mb-12 max-w-2xl text-lg leading-relaxed text-gray-300">
              Dicas práticas sobre brilho, proteção solar, oleosidade e cuidado
              diário com o couro cabeludo exposto.
            </p>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => (
                <Link
                  key={post.slug}
                  to={post.slug}
                  className="group rounded-[2rem] border border-white/10 bg-white/5 p-6 transition hover:border-primary/50 hover:bg-white/10"
                >
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <span className="inline-block text-xs font-semibold uppercase tracking-[0.25em] text-primary">
                      {post.category}
                    </span>

                    {post.isNew && (
                      <span className="rounded-full border border-primary/40 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-primary">
                        Novo
                      </span>
                    )}
                  </div>

                  {post.date && (
                    <p className="mb-3 text-xs uppercase tracking-[0.18em] text-zinc-500">
                      {post.date}
                    </p>
                  )}

                  <h2
                    className="mb-4 text-2xl font-bold transition group-hover:text-primary"
                    style={{ fontFamily: 'Playfair Display, serif' }}
                  >
                    {post.title}
                  </h2>

                  <p className="mb-6 text-gray-300">{post.excerpt}</p>

                  <span className="font-semibold text-primary">
                    Ler artigo →
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
};

export default BlogPage;