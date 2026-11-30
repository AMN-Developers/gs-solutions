import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import { NextSeo } from "next-seo";
import { useState } from "react";
import {
  FiArrowDown,
  FiArrowRight,
  FiFileText,
  FiMapPin,
  FiPlay,
  FiShield,
} from "react-icons/fi";
import { serializeSchema } from "@/libs/wordpress";
import styles from "@/styles/quem-somos.module.css";

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.gshomesolutions.com.br"
).replace(/\/$/, "");
const canonical = `${siteUrl}/quem-somos`;
const title = "Quem somos | G&S Home Solutions";
const description =
  "Conheça a G&S Home Solutions, fabricante brasileira de produtos para higienização profissional, impermeabilização de tecidos e limpeza, fundada em 2015 em Suzano.";
const videoId = "nQQ8AF8-otE";
const videoPoster = "/institucional-gs.jpg";
const whatsapp = "https://wa.me/5511913591344";

const sections = [
  ["historia", "Nossa história"],
  ["atuacao", "O que fabricamos"],
  ["qualidade", "Qualidade e suporte"],
  ["perguntas", "Perguntas frequentes"],
] as const;

const milestones = [
  [
    "2015",
    "O início da G&S",
    "Geraldo e Sidney fundam a G&S Home Solutions e lançam o Lótus HS 1000 Impertudo em aerossol, voltado a lojistas.",
  ],
  [
    "2016–2017",
    "A linha profissional ganha forma",
    "Chegam o Lótus Eco, o Lótus Safe e o Pré-Imper. A G&S passa também a vender impermeabilizantes em embalagens de 20 litros.",
  ],
  [
    "2018–2019",
    "Da proteção à higienização",
    "Lótus All-01, Tira-Manchas e Max-Fresh ampliam a atuação no cuidado com tecidos. Em 2019, a empresa obtém sua primeira certificação ISO 9001.",
  ],
  [
    "2020–2021",
    "Novas aplicações para a linha Lótus",
    "O Fireguard estreia na linha de proteção de tecidos. A G&S também inicia o projeto de uma nova unidade fabril. Em 2021, chegam Lótus Desinfekt e Lótus Tech Block.",
  ],
  [
    "2022",
    "Mais opções para limpeza e proteção",
    "Multi-C, CitruSolv e Acqua-Pro ampliam as opções de higienização profissional e impermeabilização à base de água.",
  ],
] as const;

const lines = [
  {
    name: "Lótus",
    image: "/card-lotus.webp",
    title: "Higienização e impermeabilização de tecidos",
    text: "Detergentes, tira-manchas e impermeabilizantes para estofados e outras superfícies têxteis.",
    href: "/lotus",
  },
  {
    name: "Limpoo",
    image: "/card-limpoo.webp",
    title: "Limpeza profissional de superfícies",
    text: "Produtos para limpeza de pisos, remoção de resíduos e limpeza pós-obra.",
    href: "/produtoslimpoo",
  },
];

const resources = [
  {
    icon: FiShield,
    title: "Certificados e homologações",
    text: "Consulte as informações publicadas pela G&S sobre ISO 9001, Anvisa e os demais documentos da empresa.",
    label: "Consultar certificados",
    href: "/certificado",
  },
  {
    icon: FiFileText,
    title: "Orientação para quem aplica",
    text: "Consulte o manual profissional ou encontre boletins técnicos e fichas de segurança nas páginas dos produtos.",
    label: "Abrir manual profissional",
    href: "/manual/manualdeuso.pdf",
  },
  {
    icon: FiMapPin,
    title: "Onde comprar",
    text: "Encontre um distribuidor por região para comprar os produtos das linhas G&S.",
    label: "Encontrar distribuidores",
    href: "/distribuidores",
  },
];

const faqs = [
  {
    question: "Quem é a G&S Home Solutions?",
    answer:
      "A G&S Home Solutions é uma fabricante brasileira de produtos para higienização de estofados, impermeabilização de tecidos e limpeza profissional. A empresa foi fundada em 2015 por Geraldo e Sidney.",
  },
  {
    question: "Onde fica a G&S Home Solutions?",
    answer:
      "A G&S Home Solutions fica na Rua Edna Pereira Galafassi, 32, em Suzano (SP), CEP 08655-239.",
  },
  {
    question: "Qual é a diferença entre as linhas Lótus e Limpoo?",
    answer:
      "A linha Lótus reúne produtos para higienização e impermeabilização de tecidos e estofados. A linha Limpoo atende à limpeza profissional de superfícies, inclusive pisos e aplicações pós-obra.",
  },
  {
    question: "Como consultar os certificados e as homologações da G&S?",
    answer:
      "As informações sobre certificações e homologações estão reunidas na página de Certificados e Homologações da G&S.",
    href: "/certificado",
    label: "Consultar certificados e homologações",
  },
  {
    question: "A G&S oferece suporte técnico para profissionais?",
    answer:
      "Sim. A equipe orienta sobre escolha de produtos, diluição e procedimentos de higienização e impermeabilização. O suporte atende pelo WhatsApp (11) 91359-1344.",
    href: whatsapp,
    label: "Falar com a equipe G&S",
  },
  {
    question: "Onde compro os produtos da G&S Home Solutions?",
    answer:
      "Você pode comprar diretamente da fábrica pelo WhatsApp ou consultar a rede de distribuidores da G&S para encontrar um parceiro na sua região.",
    href: "/distribuidores",
    label: "Buscar um distribuidor",
  },
];

const organizationId = `${siteUrl}/#organization`;
const breadcrumbId = `${canonical}#breadcrumb`;
const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": organizationId,
      name: "G&S Home Solutions",
      url: `${siteUrl}/`,
      logo: `${siteUrl}/logo.png`,
      foundingDate: "2015",
      telephone: "+55 11 91359-1344",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Rua Edna Pereira Galafassi, 32",
        addressLocality: "Suzano",
        addressRegion: "SP",
        postalCode: "08655-239",
        addressCountry: "BR",
      },
    },
    {
      "@type": "AboutPage",
      "@id": `${canonical}#page`,
      url: canonical,
      name: title,
      description,
      inLanguage: "pt-BR",
      mainEntity: { "@id": organizationId },
      breadcrumb: { "@id": breadcrumbId },
    },
    {
      "@type": "BreadcrumbList",
      "@id": breadcrumbId,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
        {
          "@type": "ListItem",
          position: 2,
          name: "Quem somos",
          item: canonical,
        },
      ],
    },
  ],
};

export default function QuemSomos() {
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);

  return (
    <div className={styles.page}>
      <NextSeo
        title={title}
        description={description}
        canonical={canonical}
        openGraph={{
          title,
          description,
          url: canonical,
          type: "website",
          locale: "pt_BR",
          site_name: "G&S Home Solutions",
          images: [
            { url: `${siteUrl}${videoPoster}`, alt: "G&S Home Solutions" },
          ],
        }}
      />
      <Head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeSchema(schema) }}
        />
      </Head>

      <section className={styles.hero} aria-labelledby="quem-somos-titulo">
        <div className={styles.heroArt} aria-hidden="true">
          <Image
            src="/card-lotus.webp"
            alt=""
            fill
            priority
            sizes="(max-width: 760px) 100vw, 68vw"
            className={styles.heroPhoto}
          />
        </div>
        <div className={styles.container}>
          <nav className={styles.breadcrumb} aria-label="Trilha de navegação">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Quem somos</span>
          </nav>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>Desde 2015 · Suzano, SP</p>
            <h1 id="quem-somos-titulo">
              Quem é a<br /> G&amp;S Home Solutions?
            </h1>
            <p className={styles.heroLead}>
              Somos uma fabricante brasileira de produtos para higienização
              profissional de estofados, impermeabilização de tecidos e limpeza
              de superfícies.
            </p>
            <div className={styles.heroActions}>
              <a className={styles.primaryButton} href="#historia">
                Conheça nossa história <FiArrowDown aria-hidden="true" />
              </a>
              <a className={styles.textLink} href="#atuacao">
                Conheça nossas marcas <FiArrowRight aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <nav className={styles.sectionNav} aria-label="Nesta página">
        <div className={styles.container}>
          {sections.map(([id, label]) => (
            <a href={`#${id}`} key={id}>
              {label}
            </a>
          ))}
        </div>
      </nav>

      <section
        id="historia"
        className={styles.section}
        aria-labelledby="historia-titulo"
      >
        <div className={`${styles.container} ${styles.storyGrid}`}>
          <div className={styles.storyPanel}>
            <p className={styles.eyebrow}>Nossa história</p>
            <h2 id="historia-titulo">Tudo começou com um impermeabilizante</h2>
            <p className={styles.lead}>
              Em 2015, Geraldo e Sidney fundaram a G&amp;S Home Solutions para
              aplicar o conhecimento da indústria química têxtil ao cuidado com
              tecidos. O primeiro produto foi um impermeabilizante em aerossol.
              A partir dele, a empresa ampliou o catálogo para atender também
              quem trabalha com higienização de estofados e limpeza
              profissional.
            </p>
            <div className={styles.video}>
              {isVideoPlaying ? (
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1`}
                  title="Vídeo institucional da G&S Home Solutions"
                  allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                  allowFullScreen
                />
              ) : (
                <button type="button" onClick={() => setIsVideoPlaying(true)}>
                  <Image
                    src={videoPoster}
                    alt=""
                    fill
                    sizes="(max-width: 760px) 100vw, 40vw"
                  />
                  <span>
                    <FiPlay aria-hidden="true" /> Assistir ao vídeo
                    institucional
                  </span>
                </button>
              )}
            </div>
            <a
              className={styles.textLink}
              href={`https://www.youtube.com/watch?v=${videoId}`}
            >
              Abrir vídeo no YouTube <FiArrowRight aria-hidden="true" />
            </a>
          </div>
          <ol
            className={styles.timeline}
            aria-label="Marcos da G&S Home Solutions"
          >
            {milestones.map(([year, heading, text]) => (
              <li key={year}>
                <span>{year}</span>
                <h3>{heading}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section
        id="atuacao"
        className={`${styles.section} ${styles.brands}`}
        aria-labelledby="atuacao-titulo"
      >
        <div className={styles.container}>
          <h2 id="atuacao-titulo">O que a G&amp;S fabrica</h2>
          <p className={styles.lead}>
            Duas marcas para quem cuida de tecidos e superfícies no dia a dia.
          </p>
          <div className={styles.brandGrid}>
            {lines.map((line) => (
              <Link
                className={styles.brandCard}
                key={line.name}
                href={line.href}
              >
                <Image
                  src={line.image}
                  alt=""
                  fill
                  sizes="(max-width: 760px) 100vw, 50vw"
                />
                <div>
                  <p className={styles.eyebrow}>{line.name}</p>
                  <h3>{line.title}</h3>
                  <p>{line.text}</p>
                  <span>
                    Conhecer a linha {line.name}{" "}
                    <FiArrowRight aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section
        id="qualidade"
        className={styles.section}
        aria-labelledby="qualidade-titulo"
      >
        <div className={styles.container}>
          <h2 id="qualidade-titulo">Qualidade e suporte técnico</h2>
          <div className={styles.resourceGrid}>
            {resources.map(
              ({ icon: Icon, title: heading, text, label, href }) => (
                <div className={styles.resource} key={href}>
                  <Icon aria-hidden="true" />
                  <h3>{heading}</h3>
                  <p>{text}</p>
                  <Link href={href} className={styles.textLink}>
                    {label} <FiArrowRight aria-hidden="true" />
                  </Link>
                </div>
              ),
            )}
          </div>
          <Link href="/sustentabilidade" className={styles.textLink}>
            Conheça as iniciativas de sustentabilidade da G&amp;S{" "}
            <FiArrowRight aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section
        id="perguntas"
        className={`${styles.section} ${styles.faq}`}
        aria-labelledby="perguntas-titulo"
      >
        <div className={`${styles.container} ${styles.storyGrid}`}>
          <h2 id="perguntas-titulo">Perguntas frequentes sobre a G&amp;S</h2>
          <div>
            {faqs.map(({ question, answer, href, label }) => (
              <details key={question}>
                <summary>{question}</summary>
                <p>{answer}</p>
                {href && (
                  <Link className={styles.textLink} href={href}>
                    {label} <FiArrowRight aria-hidden="true" />
                  </Link>
                )}
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.contact} aria-labelledby="contato-titulo">
        <div className={styles.container}>
          <div>
            <h2 id="contato-titulo">
              Precisa de ajuda para escolher um produto?
            </h2>
            <p>Converse com a equipe da G&amp;S sobre a sua aplicação.</p>
          </div>
          <a href={whatsapp} className={styles.primaryButton}>
            Falar com a G&amp;S <FiArrowRight aria-hidden="true" />
          </a>
        </div>
      </section>
    </div>
  );
}
