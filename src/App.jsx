import { useEffect, useState } from "react";

const projectCards = [
  {
    badge: "TEAM PROJECT 01",
    title: "프로젝트 이름 입력",
    summary:
      "이 영역에 첫 번째 Node.js 팀 프로젝트를 넣으면 됩니다. 어떤 서비스를 만들었는지, 어떤 문제를 해결했는지 한두 문장으로 요약해 주세요.",
    details: [
      "역할: 담당 API / 기능 구현 / DB 작업 내용 입력",
      "기술: Node.js, Express, MySQL, JWT 등",
      "성과: 구현 결과나 협업 경험, 개선 포인트 입력"
    ]
  },
  {
    badge: "TEAM PROJECT 02",
    title: "프로젝트 이름 입력",
    summary:
      "두 번째 프로젝트는 첫 프로젝트와 다른 문제 해결 경험이 드러나면 좋습니다. 예를 들어 인증, 게시판, 예약, 주문, 실시간 기능 등 차별점이 있으면 강조해 주세요.",
    details: [
      "역할: 구현한 기능과 맡은 범위 입력",
      "기술: Node.js, ORM, Cloud, 협업 도구 등",
      "배운 점: 팀 협업 또는 설계 경험 입력"
    ]
  }
];

const skillGroups = [
  {
    title: "Backend",
    items: ["Java", "Spring Boot", "JPA", "Node.js", "Express"]
  },
  {
    title: "Database",
    items: ["MySQL", "SQL", "Schema Design"]
  },
  {
    title: "Collaboration",
    items: ["Git", "GitHub", "Notion", "Postman"]
  }
];

function App() {
  const [theme, setTheme] = useState(() => {
    const savedTheme = window.localStorage.getItem("portfolio-theme");
    if (savedTheme) {
      return savedTheme;
    }

    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    window.localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((currentTheme) => (currentTheme === "light" ? "dark" : "light"));
  };

  return (
    <div className="page-shell">
      <header className="hero">
        <nav className="topbar">
          <span className="brand">PORTFOLIO</span>
          <div className="topbar-right">
            <div className="nav-links">
              <a href="#about">About</a>
              <a href="#experience">Experience</a>
              <a href="#projects">Projects</a>
              <a href="#contact">Contact</a>
            </div>
            <button
              type="button"
              className="theme-toggle"
              onClick={toggleTheme}
              aria-label={theme === "light" ? "다크 테마로 전환" : "라이트 테마로 전환"}
              aria-pressed={theme === "dark"}
            >
              <span className="toggle-track">
                <span className="toggle-thumb">{theme === "light" ? "Light" : "Dark"}</span>
              </span>
            </button>
          </div>
        </nav>

        <div className="hero-grid">
          <section className="hero-copy">
            <p className="eyebrow">JAVA BACKEND DEVELOPER</p>
            <h1>
              실무 경험이 보이는
              <span>깔끔한 백엔드 포트폴리오</span>
            </h1>
            <p className="hero-text">
              Java/Spring 기반 서비스 개발 경력 1년 9개월을 바탕으로, 안정적인 API 설계와
              유지보수에 강점을 가진 백엔드 개발자입니다. 팀 프로젝트에서는 Node.js로 기능
              구현과 협업을 경험하며 실무 감각을 넓혀왔습니다.
            </p>
            <div className="hero-actions">
              <a className="button primary" href="#projects">
                프로젝트 보기
              </a>
              <a className="button secondary" href="#contact">
                연락하기
              </a>
            </div>
          </section>

          <aside className="summary-card">
            <div className="metric">
              <span className="metric-label">Career</span>
              <strong>1Y 9M</strong>
            </div>
            <div className="metric">
              <span className="metric-label">Main Stack</span>
              <strong>Java, Spring, MySQL</strong>
            </div>
            <div className="metric">
              <span className="metric-label">Team Projects</span>
              <strong>Node.js 2건</strong>
            </div>
            <div className="metric">
              <span className="metric-label">Focus</span>
              <strong>API, DB, Maintainability</strong>
            </div>
          </aside>
        </div>
      </header>

      <main>
        <section id="about" className="section">
          <div className="section-heading">
            <p className="section-kicker">ABOUT</p>
            <h2>백엔드 개발자로서의 강점</h2>
          </div>
          <div className="about-grid">
            <article className="panel">
              <h3>실무 중심 개발</h3>
              <p>
                서비스 운영 관점에서 API 개발, 데이터 처리, 유지보수 흐름을 이해하고 있습니다.
                빠르게 만드는 것보다 안정적으로 운영되는 구조를 중요하게 생각합니다.
              </p>
            </article>
            <article className="panel">
              <h3>팀 협업 경험</h3>
              <p>
                Java 실무 경험에 더해 Node.js 팀 프로젝트 2건을 수행하며 Git 기반 협업, 역할
                분담, 기능 단위 개발을 경험했습니다.
              </p>
            </article>
            <article className="panel">
              <h3>성장 방향</h3>
              <p>
                읽기 쉬운 코드, 명확한 책임 분리, 예외 처리, 데이터 흐름을 꾸준히 개선하는
                개발자가 되는 것을 목표로 하고 있습니다.
              </p>
            </article>
          </div>
        </section>

        <section id="experience" className="section">
          <div className="section-heading">
            <p className="section-kicker">EXPERIENCE</p>
            <h2>실무 경험</h2>
          </div>
          <div className="timeline">
            <article className="timeline-item">
              <div className="timeline-head">
                <h3>Java Backend Developer</h3>
                <span>1년 9개월</span>
              </div>
              <p className="timeline-copy">
                Java/Spring 기반 백엔드 개발을 수행하며 API 구현, 데이터 처리, 유지보수 업무를
                담당했습니다. 운영 중인 서비스에서 안정성과 가독성을 함께 고려하는 개발 방식을
                익혔습니다.
              </p>
              <ul className="tag-list">
                <li>Java</li>
                <li>Spring</li>
                <li>REST API</li>
                <li>MySQL</li>
                <li>Maintenance</li>
              </ul>
            </article>
          </div>
        </section>

        <section id="projects" className="section">
          <div className="section-heading">
            <p className="section-kicker">PROJECTS</p>
            <h2>Node.js 팀 프로젝트</h2>
          </div>
          <div className="project-grid">
            {projectCards.map((project) => (
              <article className="project-card" key={project.badge}>
                <div className="project-top">
                  <span className="project-badge">{project.badge}</span>
                  <h3>{project.title}</h3>
                </div>
                <p>{project.summary}</p>
                <ul className="detail-list">
                  {project.details.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section id="skills" className="section">
          <div className="section-heading">
            <p className="section-kicker">SKILLS</p>
            <h2>핵심 기술</h2>
          </div>
          <div className="skills-layout">
            {skillGroups.map((group) => (
              <div className="skills-block" key={group.title}>
                <h3>{group.title}</h3>
                <ul className="tag-list">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer id="contact" className="contact">
        <div>
          <p className="section-kicker">CONTACT</p>
          <h2>함께 일할 준비가 되어 있습니다</h2>
          <p>
            이메일, GitHub, 이력서 링크를 이 영역에 연결하면 바로 지원용 포트폴리오로 활용할 수
            있습니다.
          </p>
        </div>
        <div className="contact-actions">
          <a className="button primary" href="mailto:your-email@example.com">
            Email
          </a>
          <a className="button secondary" href="https://github.com/" target="_blank" rel="noreferrer">
            GitHub
          </a>
        </div>
      </footer>
    </div>
  );
}

export default App;
