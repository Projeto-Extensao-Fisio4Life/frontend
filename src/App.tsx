import { useState } from "react";
import logoDark from "./assets/brand/logo-dark.png";
import logoLight from "./assets/brand/logo-light.png";
import heroImage from "./assets/hero-physio.png";
import samirImage from "./assets/samir-asbahan.png";
import movementImage from "./assets/specialty-movement.jpg";
import runningImage from "./assets/specialty-running.jpg";
import trainingImage from "./assets/specialty-training.jpg";
import mobilityImage from "./assets/specialty-mobility.jpg";
import unitMoema from "./assets/unit-moema.jpg";
import unitParaiso from "./assets/unit-paraiso.jpg";
import annaBeatrizImage from "./assets/team/anna-beatriz.jpg";
import fabricioLuzImage from "./assets/team/fabricio-luz.jpg";
import luizFernandoImage from "./assets/team/luiz-fernando.jpg";
import moniqueMartinsImage from "./assets/team/monique-martins.jpg";
import nathaliaPontoniImage from "./assets/team/nathalia-pontoni.jpg";
import viniciusLorenteImage from "./assets/team/vinicius-lorente.jpg";

const bookingUrl =
  "https://wa.me/5511930710406?text=Ol%C3%A1%2C%20gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o.";

const navItems = [
  ["Início", "#inicio"],
  ["Sobre", "#sobre"],
  ["Especialidades", "#especialidades"],
  ["Profissionais", "#profissionais"],
  ["Unidades", "#unidades"],
  ["Contato", "#contato"],
];

const specialties = [
  {
    name: "Coluna",
    description:
      "Cuidado especializado para restaurar mobilidade, função e confiança nos movimentos.",
    image: mobilityImage,
  },
  {
    name: "Tornozelo",
    description: "Avaliação funcional e reabilitação para as demandas da rotina e do esporte.",
    image: runningImage,
  },
  {
    name: "Quadril",
    description:
      "Tratamento individualizado para mobilidade, estabilidade e retorno às atividades.",
    image: movementImage,
  },
  {
    name: "Ombro",
    description: "Recuperação do movimento com planejamento orientado pelas suas necessidades.",
    image: heroImage,
  },
  {
    name: "Joelho",
    description: "Reabilitação ortopédica e esportiva com acompanhamento próximo da evolução.",
    image: trainingImage,
  },
  {
    name: "Pé",
    description: "Abordagem funcional para recuperar segurança no apoio, na marcha e no esporte.",
    image: runningImage,
  },
];

const journey = [
  ["01", "Avaliação individual", "Entendemos seu histórico, sua rotina e seus objetivos."],
  ["02", "Identificação das necessidades", "Analisamos movimento, função e demandas específicas."],
  ["03", "Planejamento do tratamento", "Definimos um plano personalizado e baseado em evidências."],
  [
    "04",
    "Acompanhamento da evolução",
    "Ajustamos cada etapa de acordo com sua resposta ao cuidado.",
  ],
  [
    "05",
    "Recuperação funcional",
    "Preparamos o retorno seguro às atividades que importam para você.",
  ],
];

const teamMembers = [
  {
    name: "Dr. Fabricio Luz",
    crefito: "CREFITO 277735-F",
    image: fabricioLuzImage,
    qualifications: [
      "Graduado em Fisioterapia pelas Faculdades Metropolitanas Unidas.",
      "Especialista em Fisioterapia Musculoesquelética pela Irmandade da Santa Casa de Misericórdia de São Paulo.",
      "Especialista em Dor pela Fisio em Ortopedia.",
    ],
  },
  {
    name: "Dra. Monique Martins",
    crefito: "CREFITO 354358-F",
    image: moniqueMartinsImage,
    qualifications: [
      "Graduada em Fisioterapia pela Universidade Paulista.",
      "Especialista em Fisioterapia Musculoesquelética pela Irmandade da Santa Casa de Misericórdia de São Paulo.",
    ],
  },
  {
    name: "Dra. Nathalia Pontoni",
    crefito: "CREFITO 398902-F",
    image: nathaliaPontoniImage,
    qualifications: [
      "Graduada em Fisioterapia pela Universidade Anhembi Morumbi.",
      "Especialista em Fisioterapia Musculoesquelética pela Irmandade da Santa Casa de Misericórdia de São Paulo.",
      "Aprimoramento em Coluna, Trauma Ortopédico e Pediatria Ortopédica pela Irmandade da Santa Casa de Misericórdia de São Paulo.",
    ],
  },
  {
    name: "Dra. Anna Beatriz Palma Sato",
    crefito: "CREFITO 232699-F",
    image: annaBeatrizImage,
    qualifications: [
      "Graduada em Fisioterapia pela Universidade Paulista.",
      "Especialista em Fisioterapia Musculoesquelética pela Irmandade da Santa Casa de Misericórdia de São Paulo.",
      "Especialista em Fisioterapia Aquática pelo Einstein Ensino.",
    ],
  },
  {
    name: "Dr. Luiz Fernando Valle",
    crefito: "CREFITO 368288-F",
    image: luizFernandoImage,
    qualifications: [
      "Graduado em Fisioterapia pelo Centro Universitário São Camilo.",
      "Especialista em Fisioterapia Musculoesquelética pela Irmandade da Santa Casa de Misericórdia de São Paulo.",
      "Aprimoramento em Coluna, Trauma Ortopédico e Pediatria Ortopédica pela Irmandade da Santa Casa de Misericórdia de São Paulo.",
    ],
  },
  {
    name: "Dr. Vinicius Lorente",
    crefito: "CREFITO 387954-F",
    image: viniciusLorenteImage,
    qualifications: [
      "Graduado pela PUC-SP.",
      "Especialista em Fisioterapia Musculoesquelética pela Irmandade da Santa Casa de Misericórdia de São Paulo.",
      "Aprimoramento em Quadril, Joelho, Pé e Fisioterapia Esportiva pela Irmandade da Santa Casa de Misericórdia de São Paulo.",
      "Pós-graduado em Ortopedia e Traumatologia pela Faculdade Inspirar.",
    ],
  },
];

const Arrow = () => (
  <svg viewBox="0 0 20 20" aria-hidden="true">
    <path d="M4 10h11M10.5 4.5 16 10l-5.5 5.5" />
  </svg>
);

const ArrowUp = () => (
  <svg viewBox="0 0 20 20" aria-hidden="true">
    <path d="M5 15 15 5M7 5h8v8" />
  </svg>
);

function Logo({ light = false }: { light?: boolean }) {
  return (
    <a
      className={`logo ${light ? "logo--light" : ""}`}
      href="#inicio"
      aria-label="Fisio4Life — início"
    >
      <img className="brand-logo brand-logo--light" src={logoLight} alt="Fisio4Life" />
      <img className="brand-logo brand-logo--dark" src={logoDark} alt="" aria-hidden="true" />
    </a>
  );
}

function ButtonLink({
  children,
  href,
  variant = "primary",
  external = false,
}: {
  children: React.ReactNode;
  href: string;
  variant?: "primary" | "outline" | "light" | "text";
  external?: boolean;
}) {
  return (
    <a
      className={`button button--${variant}`}
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
    >
      <span>{children}</span>
      <Arrow />
    </a>
  );
}

function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return <p className={`eyebrow ${light ? "eyebrow--light" : ""}`}>{children}</p>;
}

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
}) {
  return (
    <div className="section-heading">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="header-inner">
        <Logo />
        <nav className="desktop-nav" aria-label="Navegação principal">
          {navItems.map(([label, href]) => (
            <a href={href} key={href}>
              {label}
            </a>
          ))}
        </nav>
        <div className="header-action">
          <a className="header-login" href="/entrar/paciente">
            Entrar
          </a>
          <ButtonLink href={bookingUrl} external>
            Agendar avaliação
          </ButtonLink>
        </div>
        <button
          className="menu-toggle"
          type="button"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <span />
          <span />
        </button>
      </div>
      <div className={`mobile-menu ${open ? "mobile-menu--open" : ""}`}>
        <nav aria-label="Navegação mobile">
          {navItems.map(([label, href], index) => (
            <a href={href} key={href} onClick={() => setOpen(false)}>
              <span>0{index + 1}</span>
              {label}
            </a>
          ))}
          <a href="/entrar/paciente" onClick={() => setOpen(false)}>
            <span>07</span>
            Entrar
          </a>
          <ButtonLink href={bookingUrl} external>
            Agendar avaliação
          </ButtonLink>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="hero-content">
        <Eyebrow>Fisioterapia especializada · São Paulo</Eyebrow>
        <h1>
          Fisioterapia para recuperar <em>movimento e função.</em>
        </h1>
        <p className="hero-lead">
          Atendimento individual de uma hora, com avaliação, tratamento e acompanhamento do mesmo
          fisioterapeuta.
        </p>
        <div className="hero-actions">
          <ButtonLink href={bookingUrl} external>
            Agendar avaliação
          </ButtonLink>
          <ButtonLink href="#sobre" variant="text">
            Conheça a Fisio4Life
          </ButtonLink>
        </div>
        <div className="hero-meta">
          <div>
            <span>Unidades</span>
            <strong>Paraíso & Moema</strong>
          </div>
          <div>
            <span>Atendimento</span>
            <strong>Fisioterapeutas qualificados</strong>
          </div>
        </div>
      </div>
      <div className="hero-visual">
        <img
          src={heroImage}
          alt="Fisioterapeuta orientando paciente durante exercício de mobilidade"
        />
        <div className="hero-caption">
          <span>01</span>
          <p>Atendimento personalizado em São Paulo.</p>
        </div>
      </div>
    </section>
  );
}

function Differentials() {
  const items = [
    ["15+", "anos de experiência"],
    ["100%", "atendimento personalizado"],
    ["60", "minutos por sessão"],
    ["PBE", "prática baseada em evidências"],
  ];
  return (
    <section className="differentials" aria-label="Diferenciais">
      {items.map(([value, label], index) => (
        <div className="differential" key={label}>
          <span>0{index + 1}</span>
          <strong>{value}</strong>
          <p>{label}</p>
        </div>
      ))}
    </section>
  );
}

function About() {
  return (
    <section className="about-section" id="sobre">
      <div className="about section">
        <div className="about-label">
          <Eyebrow>Sobre a Fisio4Life</Eyebrow>
          <p>Fisioterapia musculoesquelética, ortopédica e esportiva.</p>
        </div>
        <div className="about-main">
          <h2>
            Atendimento personalizado, <em>do início ao fim.</em>
          </h2>
          <div className="about-copy">
            <p>Há mais de 15 anos, a Fisio4Life atua na prevenção e reabilitação de lesões.</p>
            <p>
              Um fisioterapeuta acompanha cada paciente por uma hora e ajusta o plano conforme a
              evolução.
            </p>
            <p>
              As decisões combinam evidência científica, experiência clínica e os objetivos do
              paciente.
            </p>
          </div>
        </div>
        <div className="about-image">
          <img
            src={movementImage}
            alt="Pessoa praticando exercício de mobilidade em ambiente amplo"
          />
          <div className="image-note">
            <span>Como atendemos</span>
            <p>Um ou mais pacientes por horário. Sessões de 60 minutos.</p>
          </div>
        </div>
      </div>
      <Method />
    </section>
  );
}

function Specialties() {
  return (
    <section className="specialties section" id="especialidades">
      <SectionHeading
        eyebrow="Serviços"
        title={
          <>
            Fisioterapia por <em>região do corpo.</em>
          </>
        }
        description="Avaliação e reabilitação musculoesquelética, ortopédica e esportiva."
      />
      <div className="specialty-grid">
        {specialties.map((item, index) => (
          <article className="specialty-card" key={item.name}>
            <div className="specialty-image">
              <img src={item.image} alt="" />
              <span>0{index + 1}</span>
            </div>
            <div className="specialty-body">
              <div>
                <p>Fisioterapia para</p>
                <h3>{item.name}</h3>
              </div>
              <p>{item.description}</p>
              <a
                href={bookingUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={`Agendar avaliação para ${item.name}`}
              >
                <ArrowUp />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Method() {
  return (
    <div className="method section">
      <div className="method-intro">
        <Eyebrow light>Etapas do atendimento</Eyebrow>
        <h2>
          Da avaliação ao <em>retorno às atividades.</em>
        </h2>
        <p>O plano é definido após a avaliação e revisto de acordo com a resposta ao tratamento.</p>
      </div>
      <div className="journey">
        {journey.map(([number, title, description]) => (
          <div className="journey-step" key={number}>
            <span>{number}</span>
            <h3>{title}</h3>
            <p>{description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function Professionals() {
  return (
    <section className="professional section" id="profissionais">
      <div className="professional-photo">
        <img src={samirImage} alt="Fisioterapeuta Samir Asbahan" />
        <span>Fisioterapia musculoesquelética e esportiva</span>
      </div>
      <div className="professional-content">
        <Eyebrow>Responsável técnico</Eyebrow>
        <div className="professional-name">
          <h2>Samir Asbahan</h2>
          <p>CREFITO 174264-F</p>
        </div>
        <ul>
          <li>Graduado em Fisioterapia pelo Centro Universitário São Camilo.</li>
          <li>
            Especialista em Fisioterapia Musculoesquelética pela Irmandade da Santa Casa de
            Misericórdia de São Paulo com Aprimoramento em Quadril, Joelho, Pé, Esportiva e
            Ortopedia Pediátrica (ISCMSP).
          </li>
          <li>Mestrado em Ciências da Saúde pela Santa Casa de SP.</li>
          <li>
            Especialista em Fisioterapia Esportiva pela Sociedade Nacional de Fisioterapia Esportiva
            — SONAFE.
          </li>
          <li>
            Atualmente é professor e fisioterapeuta supervisor do Grupo de Joelho, Quadril, Pé e
            Esporte na Especialização em Fisioterapia Musculoesquelética da Santa Casa de SP.
          </li>
        </ul>
        <ButtonLink href={bookingUrl} variant="outline" external>
          Conversar com a equipe
        </ButtonLink>
      </div>
      <div className="team-block">
        <div className="team-heading">
          <Eyebrow>Nossa equipe</Eyebrow>
          <h2>Equipe Fisio4Life</h2>
          <p>Fisioterapeutas especializados, com atendimento individual durante toda a sessão.</p>
        </div>
        <div className="team-grid">
          {teamMembers.map((member, index) => (
            <article className="team-card" key={member.name}>
              <div className="team-photo">
                <img src={member.image} alt={`Fisioterapeuta ${member.name}`} />
                <span>0{index + 1}</span>
              </div>
              <div className="team-card-name">
                <h3>{member.name}</h3>
                <p>{member.crefito}</p>
              </div>
              <ul className="team-qualifications">
                {member.qualifications.map((qualification) => (
                  <li key={qualification}>{qualification}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <ButtonLink href={bookingUrl} variant="outline" external>
          Agendar com a equipe
        </ButtonLink>
      </div>
    </section>
  );
}

function Plans() {
  const plans = [
    [
      "01",
      "Reabilitação pós-operatória",
      "Acompanhamento cuidadoso para uma retomada funcional segura e progressiva.",
    ],
    [
      "02",
      "Qualidade de vida",
      "Mobilidade e autonomia para participar melhor da rotina e das atividades que você valoriza.",
    ],
    [
      "03",
      "Atendimento individualizado",
      "Atenção integral e adaptação contínua do tratamento durante toda a jornada.",
    ],
  ];
  return (
    <section className="plans section">
      <SectionHeading
        eyebrow="Planos especializados"
        title={
          <>
            Formas de <em>atendimento.</em>
          </>
        }
      />
      <div className="plans-list">
        {plans.map(([number, title, description]) => (
          <article key={number}>
            <span>{number}</span>
            <h3>{title}</h3>
            <p>{description}</p>
            <ArrowUp />
          </article>
        ))}
      </div>
    </section>
  );
}

function Units() {
  const units = [
    {
      name: "Paraíso",
      address: "Rua Vergueiro, 1353 — Torre Norte, conjunto 406.",
      image: unitParaiso,
      map: "https://www.google.com/maps/search/?api=1&query=Rua+Vergueiro+1353+Sao+Paulo",
    },
    {
      name: "Moema",
      address: "Avenida República do Líbano, 2123.",
      image: unitMoema,
      map: "https://www.google.com/maps/search/?api=1&query=Avenida+Republica+do+Libano+2123+Sao+Paulo",
    },
  ];
  return (
    <section className="units section" id="unidades">
      <SectionHeading
        eyebrow="Onde estamos"
        title={
          <>
            Unidades <em>Paraíso e Moema.</em>
          </>
        }
      />
      <div className="units-grid">
        {units.map((unit, index) => (
          <article className="unit" key={unit.name}>
            <div className="unit-image">
              <img src={unit.image} alt={`Ambiente de atendimento da unidade ${unit.name}`} />
              <span>0{index + 1}</span>
            </div>
            <div className="unit-info">
              <div>
                <p>Unidade</p>
                <h3>{unit.name}</h3>
              </div>
              <p>{unit.address}</p>
              <div className="unit-actions">
                <ButtonLink href={unit.map} variant="text" external>
                  Ver localização
                </ButtonLink>
                <ButtonLink href={bookingUrl} variant="outline" external>
                  Agendar
                </ButtonLink>
              </div>
            </div>
          </article>
        ))}
      </div>
      <p className="parking-note">Estacionamento no local com manobrista.</p>
    </section>
  );
}

function Knowledge() {
  const items = [
    ["Leitura", "Prevenção", "Como pequenas escolhas de movimento ajudam a cuidar da sua rotina."],
    ["Vídeo", "Reabilitação", "O que esperar de uma avaliação fisioterapêutica individual."],
    ["Instagram", "Movimento", "Orientações e conteúdos para entender melhor o seu corpo."],
  ];
  return (
    <section className="knowledge section">
      <div className="knowledge-head">
        <SectionHeading
          eyebrow="Conteúdo & conhecimento"
          title={
            <>
              Conteúdo sobre <em>fisioterapia.</em>
            </>
          }
        />
        <ButtonLink href="https://www.instagram.com/fisio4life/" variant="outline" external>
          Acompanhar no Instagram
        </ButtonLink>
      </div>
      <div className="knowledge-grid">
        {items.map(([type, category, title], index) => (
          <article key={title}>
            <div className={`knowledge-visual knowledge-visual--${index + 1}`}>
              <span>{type}</span>
              {index === 1 && <span className="play">▶</span>}
            </div>
            <div className="knowledge-body">
              <p>{category}</p>
              <h3>{title}</h3>
              <a
                href="https://www.instagram.com/fisio4life/"
                target="_blank"
                rel="noreferrer"
                aria-label="Ver conteúdo no Instagram"
              >
                <ArrowUp />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="final-cta" id="contato">
      <Eyebrow light>Próximo passo</Eyebrow>
      <h2>
        Agende uma <em>avaliação.</em>
      </h2>
      <p>Fale com a equipe e escolha a unidade mais conveniente para você.</p>
      <ButtonLink href={bookingUrl} variant="light" external>
        Agendar minha avaliação
      </ButtonLink>
      <div className="final-contact">
        <a href="tel:+5511930710406">(11) 93071-0406</a>
        <a href="mailto:contato@fisio4life.com">contato@fisio4life.com</a>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer>
      <div className="footer-main">
        <div className="footer-brand">
          <Logo light />
          <p>Fisioterapia especializada, individualizada e baseada em evidências.</p>
          <a href="https://www.instagram.com/fisio4life/" target="_blank" rel="noreferrer">
            Instagram <ArrowUp />
          </a>
        </div>
        <div className="footer-column">
          <p>Navegação</p>
          {navItems.slice(1).map(([label, href]) => (
            <a href={href} key={href}>
              {label}
            </a>
          ))}
        </div>
        <div className="footer-column">
          <p>Especialidades</p>
          {specialties.map((item) => (
            <a href="#especialidades" key={item.name}>
              {item.name}
            </a>
          ))}
        </div>
        <div className="footer-column footer-addresses">
          <p>Unidades</p>
          <div>
            <strong>Paraíso</strong>
            <span>Rua Vergueiro, 1353</span>
            <span>Torre Norte, cj. 406</span>
          </div>
          <div>
            <strong>Moema</strong>
            <span>Av. República do Líbano, 2123</span>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Fisio4Life. Todos os direitos reservados.</p>
        <p>São Paulo · SP</p>
        <a href="#inicio">Voltar ao topo ↑</a>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Differentials />
        <About />
        <Professionals />
        <Specialties />
        <Plans />
        <Units />
        <Knowledge />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
