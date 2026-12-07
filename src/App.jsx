import { useState, useEffect } from "react";
import profile from "./assets/profile.png";
import "./App.css";
import ManishAI from "./components/ManishAI/ManishAI";
import VisitorTracker from "./components/VisitorTracker/VisitorTracker";



function App() {
  const [showTopButton, setShowTopButton] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [cornerContactOpen, setCornerContactOpen] = useState(true);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText("kumarmanish99186161@gmail.com");
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

useEffect(() => {
  const handleScroll = () => {
    setShowTopButton(window.scrollY > 300);
  };

  window.addEventListener("scroll", handleScroll);

  return () => {
    window.removeEventListener("scroll", handleScroll);
  };
}, []);
  const [callRequest, setCallRequest] = useState({
  
  name: "",
  phone: "",
  time: "",
  message: "",
});

const handleCallRequest = (e) => {
  e.preventDefault();

  // Save visitor name & contact to local owner tracking database & alert
  try {
    localStorage.setItem("mk_visitor_name", callRequest.name || "Known Visitor");
    localStorage.setItem("mk_visitor_contact", `${callRequest.phone || ""} ${callRequest.time ? "(" + callRequest.time + ")" : ""}`.trim());
    
    // Trigger immediate alert to owner with visitor name
    fetch("https://formsubmit.co/ajax/manishpal3371@gmail.com", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        name: callRequest.name || "Visitor Identification",
        email: "manishpal3371@gmail.com",
        _subject: `👤 New Visitor Contact: ${callRequest.name} (${callRequest.phone})`,
        _template: "table",
        "Visitor Name": callRequest.name,
        "Phone Number": callRequest.phone,
        "Preferred Time": callRequest.time,
        "Message": callRequest.message,
        "Time Submitted": new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })
      })
    }).catch(() => {});
  } catch (err) {}

  const subject = encodeURIComponent("New Call Back Request");

  const body = encodeURIComponent(
    `Name: ${callRequest.name}
Phone: ${callRequest.phone}
Preferred Time: ${callRequest.time}
Message: ${callRequest.message}`
  );
  

  window.location.href =
    `mailto:manishpal3371@gmail.com?subject=${subject}&body=${body}`;
};
  const skills = [
    // Languages
    "Python", "Java", "JavaScript", "TypeScript", "HTML5", "CSS3", "Bash", "SQL",
    // Frontend & Backend
    "React.js", "Vite", "Node.js", "Express.js", "FastAPI", "Flask",
    // AI / ML
    "Scikit-learn", "Pandas", "NumPy", "TF-IDF NLP", "Gradient Boosting", "Gemini AI API",
    // Databases & Tools
    "MySQL", "SQLite", "Git", "GitHub", "Docker", "VS Code", "Postman",
    // Security & OS
    "Kali Linux", "Burp Suite", "OWASP Top 10", "CVSS v3.1", "Linux", "Ubuntu",
    // Core CS
    "Data Structures & Algorithms", "OOP", "DBMS", "REST APIs", "Cloud (Render · Vercel)",
  ];

  const socialLinks = [
    {
      id: "email",
      label: "Email Me",
      href: "mailto:manishpal3371@gmail.com",
      external: false,
      icon: (
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="2" y="4" width="20" height="16" rx="2" />
          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
        </svg>
      ),
    },
    {
      id: "telegram",
      label: "Telegram",
      href: "https://t.me/manish3371",
      external: true,
      icon: (
        <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
          <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
        </svg>
      ),
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/manish-kumar-bb213b337/",
      external: true,
      icon: (
        <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
      ),
    },
    {
      id: "github",
      label: "GitHub",
      href: "https://github.com/ManishKumar3371-sys",
      external: true,
      icon: (
        <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
          <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
        </svg>
      ),
    },
  ];

  const renderSocialIcons = (extraClass = "") => (
    <div className={`social-links ${extraClass}`.trim()}>
      {socialLinks.map((item) => (
        <a
          key={item.id}
          href={item.href}
          aria-label={item.label}
          title={item.label}
          data-platform={item.id}
          {...(item.external ? { target: "_blank", rel: "noreferrer" } : {})}
        >
          {item.icon}
        </a>
      ))}
    </div>
  );

  return (
    <div className="portfolio">
     {showTopButton && (
  <button
    className="back-to-top"
    onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
    aria-label="Back to top"
  >
    ↑
  </button>
)}
    <nav className="navbar">
  <a href="#home" className="logo">
    MK<span>.</span>
  </a>

  <button
    className="menu-toggle"
    onClick={() => setMenuOpen(!menuOpen)}
  >
    {menuOpen ? "✕" : "☰"}
  </button>
  
        <div className={`nav-links ${menuOpen ? "active" : ""}`}>
  <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
  <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
  <a href="#skills" onClick={() => setMenuOpen(false)}>Skills</a>
  <a href="#projects" onClick={() => setMenuOpen(false)}>Projects</a>
  <a href="#experience" onClick={() => setMenuOpen(false)}>Experience</a>
  <a href="#education" onClick={() => setMenuOpen(false)}>Education</a>
  <a href="#certifications" onClick={() => setMenuOpen(false)}>Certifications</a>
  <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
</div>

        <a href="#contact" className="nav-button">
          Let's Talk ↗
        </a>
      </nav>

      <main>
        {/* HERO */}
        <section className="hero" id="home">
          <div className="hero-content">
            <div className="availability">
              <span className="status-dot"></span>
              OPEN TO OPPORTUNITIES
            </div>

            <p className="eyebrow">HELLO, I'M</p>

            <h1>
              Manish<br />
              <span>Kumar.</span>
            </h1>

            <h2>Software Engineer · ML Engineer · Security Researcher</h2>

            <p className="hero-description">
              Computer Engineering student at SPPU with hands-on experience
              building full-stack systems, ML pipelines on clinical genomic data,
              and cybersecurity research tools. Open to internships,
              collaborations and research opportunities.
            </p>

            
<div className="hero-buttons">
  <a href="#projects" className="primary-button">
    Explore My Work ↗
  </a>

  <a href="#contact" className="secondary-button">
    Get In Touch
  </a>

  <a
    href="/Manish-Kumar-Resume.pdf"
    download="Manish-Kumar-Resume.pdf"
    className="secondary-button"
  >
    Download Resume ↓
  </a>
</div>

            {renderSocialIcons("hero-social-links")}
          </div>

          <div className="hero-visual">
            <div className="purple-glow"></div>

            <div className="profile-frame">
              <img
                src={profile}
                alt="Manish Kumar"
                className="profile-photo"
              />
            </div>

            <div className="floating-card">
              <span>✦</span> Turning ideas into code
            </div>

            <p className="image-caption">
              COMPUTER ENGINEERING · PUNE, INDIA
            </p>
          </div>
        </section>

        {/* ABOUT */}
        <section className="section" id="about">
          <p className="eyebrow">01 / ABOUT ME</p>
          <h2>
            A little about <span>myself.</span>
          </h2>

          <p className="section-description">
            I'm a Computer Engineering student at Savitribai Phule Pune University (SPPU),
            graduating in 2027. I build full-stack production systems, apply ML to
            real clinical genomic data (MSKCC precision oncology), and research
            web security under the OWASP framework. Through two professional internships
            I've shipped responsive applications and REST-integrated production UIs.
            I'm continuously sharpening my problem-solving skills and working towards
            becoming a well-rounded Software · ML · Security Engineer.
          </p>
        </section>

        {/* EXPERIENCE */}
        <section className="section" id="experience">
          <p className="eyebrow">02 / EXPERIENCE</p>
          <h2>
            Where I've <span>worked.</span>
          </h2>

          <div className="project-card">
            <div className="project-top">
              <span className="project-tag">INTERNSHIP 01</span>
              <span className="project-number">DEC 2024 – JAN 2025</span>
            </div>

            <h3>Web Development Intern</h3>
            <p>
              <strong>Coding Savvy</strong>
            </p>

            <p>
              Completed a one-month web development internship.
              Developed responsive web pages and user interface
              components using HTML, CSS, JavaScript and Bootstrap.
            </p>

            <div className="project-tech">
              HTML · CSS · JavaScript · Bootstrap
            </div>
          </div>

          <div className="project-card">
            <div className="project-top">
              <span className="project-tag">INTERNSHIP 02</span>
              <span className="project-number">DEC 2025 – MAR 2026</span>
            </div>

            <h3>Software Engineering Intern</h3>
            <p>
             <a
  href="https://www.fusionloopsolution.com/"
  target="_blank"
  rel="noreferrer"
  className="project-link"
>
  Fusion Loop Solution ↗
</a>
            </p>

            <p>
              Full-stack web application development, responsive frontend
              architecture, REST API integration, and modern production
              deployment workflows using React, Node.js, and cloud hosting.
              Gained practical exposure to agile engineering practices and
              end-to-end software delivery.
            </p>

            <div className="project-tech">
              React · Node.js · REST APIs · HTML · CSS · JavaScript · Cloud Deployment
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section className="section" id="skills">
          <p className="eyebrow">03 / MY TOOLKIT</p>
          <h2>
            Technologies I <span>work with.</span>
          </h2>

          <div className="skill-list">
            {skills.map((skill) => (
              <div className="skill-card" key={skill}>
                {skill}
              </div>
            ))}
          </div>
        </section>

        {/* EDUCATION */}
        <section className="section" id="education">
          <p className="eyebrow">04 / EDUCATION</p>
          <h2>
            My <span>education.</span>
          </h2>

          <div className="project-card">
  <span className="project-tag">GRADUATION</span>
  <h3>B.E. Computer Engineering</h3>

  <a
    href="https://www.unipune.ac.in/"
    target="_blank"
    rel="noreferrer"
    className="project-link"
  >
    Savitribai Phule Pune University (SPPU) ↗
  </a>

  <div className="project-tech">
    Graduation: 2027
  </div>
</div>

          <div className="project-card">
  <span className="project-tag">CLASS 12TH</span>
  <h3>Allahabad Public School and College (APS)</h3>
  <p>Prayagraj, Uttar Pradesh</p>

  <a
    href="https://allahabadpublicschool.com/"
    target="_blank"
    rel="noreferrer"
    className="project-link"
  >
    Visit School Website ↗
  </a>
</div>
          
<div className="project-card">
  <span className="project-tag">CLASS 10TH</span>
  <h3>Kaushambi Presidency School (KPS)</h3>
  <p>Bharwari, Kaushambi, Uttar Pradesh</p>

  <a
    href="https://www.mgmkpsbharwari.com/"
    target="_blank"
    rel="noreferrer"
    className="project-link"
  >
    Visit School Website ↗
  </a>
</div>

        </section>

        {/* PROJECTS */}
        <section className="section" id="projects">
          <p className="eyebrow">05 / SELECTED WORK</p>
          <h2>
            Things I've <span>built.</span>
          </h2>

          <div className="project-card">
            <div className="project-top">
              <span className="project-tag">FEATURED PROJECT</span>
              <span className="project-number">01</span>
            </div>

            <h3>Biometric Electronic Voting System & Cryptographic Ledger</h3>
            <p>
              A high-assurance electronic voting system concept utilizing multi-modal
              biometric verification (optical fingerprint & facial landmark recognition),
              strict duplicate-voting elimination, zero-knowledge ballot secrecy, and an
              immutable Merkle audit chain with live tamper detection.
            </p>

            <div className="project-tech">
              Python · Flask · SQLite · Cryptography (SHA-256) · Merkle Chain · Cyber Defense
            </div>

            <div className="project-links">
              <a
                href="https://biometric-voting-system-6jpj.onrender.com"
                target="_blank"
                rel="noreferrer"
                className="project-link project-link-primary"
              >
                Live Demo ↗
              </a>

              <a
                href="https://github.com/ManishKumar3371-sys/biometric-voting-system"
                target="_blank"
                rel="noreferrer"
                className="project-link"
              >
                View Source Code ↗
              </a>
            </div>
          </div>

          <div className="project-card">
            <div className="project-top">
              <span className="project-tag">MACHINE LEARNING</span>
              <span className="project-number">02</span>
            </div>

            <h3>ModelWatch</h3>
            <p>
              A machine learning model monitoring platform for
              data drift detection, dataset validation, model
              evaluation, performance tracking and house price
              prediction.
            </p>

            <div className="project-tech">
              Python · FastAPI · React · Scikit-learn · Pandas
            </div>

            <div className="project-links">
              <a
                href="https://model-watch-gules.vercel.app/"
                target="_blank"
                rel="noreferrer"
                className="project-link project-link-primary"
              >
                Live Demo ↗
              </a>

              <a
                href="https://github.com/ManishKumar3371-sys/ModelWatch"
                target="_blank"
                rel="noreferrer"
                className="project-link"
              >
                View Source Code ↗
              </a>
            </div>
          </div>

          <div className="project-card">
            <div className="project-top">
              <span className="project-tag">AI & GRAPH INTELLIGENCE</span>
              <span className="project-number">03</span>
            </div>

            <h3>SkillGraph AI – Career & Skill Gap Intelligence Platform</h3>
            <p>
              Full-stack career intelligence platform featuring AI Resume Parsing, an interactive
              NetworkX DAG Skill Graph (@xyflow/react), explainable Job Description readiness scoring,
              personalized 30/60/90-day learning roadmaps, server-graded skill assessments, and an AI
              Mock Interview Simulator.
            </p>

            <div className="project-tech">
              Python · FastAPI · React · TypeScript · NetworkX · TF-IDF · Pytest
            </div>

            <div className="project-links">
              <a
                href="https://github.com/ManishKumar3371-sys/skillgraph-ai"
                target="_blank"
                rel="noreferrer"
                className="project-link project-link-primary"
              >
                GitHub Source Code ↗
              </a>
            </div>
          </div>

          <div className="project-card">
            <div className="project-top">
              <span className="project-tag">FINAL YEAR B.E. CAPSTONE</span>
              <span className="project-number">04</span>
            </div>

            <h3>
              OncoPrecision CDRS – Personalised Cancer Treatment Using ML
            </h3>

            <p>
              An enterprise precision oncology clinical decision support system applying machine learning 
              and NLP (TF-IDF + Gradient Boosted Trees) to evaluate genetic mutations across 9 MSKCC classes, 
              predict molecular pathogenicity, and recommend FDA-approved targeted therapies with Tumor Board PDF reporting.
            </p>

            <div className="project-tech">
              Python · FastAPI · Scikit-Learn · Gradient Boosting · TF-IDF · NumPy · MSKCC / OncoKB
            </div>

            <div className="project-links">
              <a
                href="https://personalised-cancer-treatment-ml.onrender.com"
                target="_blank"
                rel="noreferrer"
                className="project-link project-link-primary"
              >
                Live Demo ↗
              </a>

              <a
                href="https://github.com/ManishKumar3371-sys/personalised-cancer-treatment-ml"
                target="_blank"
                rel="noreferrer"
                className="project-link"
              >
                GitHub Source Code ↗
              </a>
            </div>
          </div>
        


<div className="project-card">
  <div className="project-top">
    <span className="project-tag">AI WEB APPLICATION</span>
    <span className="project-number">05</span>
  </div>

  <h3>Study Buddy – AI Study Assistant</h3>

  <p>
    An AI-powered study assistant that helps students understand
    concepts, ask questions and get instant responses using
    Google's Gemini AI API.
  </p>

  <div className="project-tech">
    React · Vite · Node.js · Express · Gemini AI API
  </div>

  <div className="project-links">
    <a
      href="https://study-bot-sandy.vercel.app/"
      target="_blank"
      rel="noreferrer"
      className="project-link project-link-primary"
    >
      Live Demo ↗
    </a>

    <a
      href="https://github.com/ManishKumar3371-sys/Study-Bot"
      target="_blank"
      rel="noreferrer"
      className="project-link"
    >
      GitHub Source Code ↗
    </a>
  </div>
</div>

<div className="project-card">
  <div className="project-top">
    <span className="project-tag">CYBERSECURITY & AUDITING</span>
    <span className="project-number">06</span>
  </div>

  <h3>SENTINEL-SEC – Web Penetration Testing Lab</h3>

  <p>
    Performed web security analysis in an authorized testing context and explored
    vulnerability identification using ethical hacking tools. Built an interactive security
    auditing platform mapped to OWASP Top 10 and CVSS v3.1 standards.
  </p>

  <div className="project-tech">
    Kali Linux · Burp Suite · Python 3 · JavaScript · OWASP WSTG · CVSS v3.1
  </div>

  <div className="project-links">
    <a
      href="https://manishkumar3371-sys.github.io/web-security-lab/"
      target="_blank"
      rel="noreferrer"
      className="project-link project-link-primary"
    >
      Live Demo ↗
    </a>

    <a
      href="https://github.com/ManishKumar3371-sys/web-security-lab"
      target="_blank"
      rel="noreferrer"
      className="project-link"
    >
      GitHub Source Code ↗
    </a>
  </div>
</div>



  <div className="project-card">
    <div className="project-top">
      <span className="project-tag">AI & CIVIC TECH</span>
      <span className="project-number">07</span>
    </div>

    <h3>ElectionScan AI – Candidate Poster OCR & Affidavit Verification Engine</h3>

    <p>
      AI-powered public record engine allowing voters to scan election posters in Hindi and English.
      Extracts candidate entities using dual-script OCR, fuzzy matches against databases via RapidFuzz,
      and verifies public disclosures directly linked to official Election Commission of India (ECI) Form 26 affidavits.
    </p>

    <div className="project-tech">
      Python 3 · Flask · Dual-script OCR (Hindi/English) · RapidFuzz · SQLite · ECI Form 26
    </div>

    <div className="project-links">
      <a
        href="https://electionscan-ai.onrender.com"
        target="_blank"
        rel="noreferrer"
        className="project-link project-link-primary"
      >
        Live Demo ↗
      </a>

      <a
        href="https://github.com/ManishKumar3371-sys/ElectionScan-AI"
        target="_blank"
        rel="noreferrer"
        className="project-link"
      >
        GitHub Source Code ↗
      </a>
    </div>
  </div>

  <div className="project-card">
    <div className="project-top">
      <span className="project-tag">EDITORIAL PUBLISHING</span>
      <span className="project-number">08</span>
    </div>

    <h3>Beyond The Noise – Journalism & Research Publishing Platform</h3>

    <p>
      A minimalist editorial journalism and research publishing platform with high-contrast
      typography, responsive 16:9 video essay embeds, downloadable whitepapers, an interactive
      full-screen dispatch reader, and persistent dark/light mode.
    </p>

    <div className="project-tech">
      HTML5 · CSS3 · JavaScript (ES6+) · Responsive Editorial UI · LocalStorage
    </div>

    <div className="project-links">
      <a
        href="https://manishkumar3371-sys.github.io/simmi-diwakar-beyond-the-noise/"
        target="_blank"
        rel="noreferrer"
        className="project-link project-link-primary"
      >
        Live Demo ↗
      </a>

      <a
        href="https://github.com/ManishKumar3371-sys/simmi-diwakar-beyond-the-noise"
        target="_blank"
        rel="noreferrer"
        className="project-link"
      >
        GitHub Source Code ↗
      </a>
    </div>
  </div>

  <div className="project-card">
    <div className="project-top">
      <span className="project-tag">WEB DEVELOPMENT</span>
      <span className="project-number">09</span>
    </div>

    <h3>AI Chatbot with GenAI API</h3>
    <p>
      Developed an AI-powered chatbot with frontend
      integration. Connected backend APIs to handle
      dynamic responses and provide smooth user
      interactions.
    </p>

    <div className="project-tech">
      HTML · CSS · JavaScript · Python · Flask · GenAI API
    </div>
  </div>

        </section>
          
{/* CERTIFICATIONS */}
<section className="section" id="certifications">
  <p className="eyebrow">06 / ACHIEVEMENTS</p>
  <h2>
    Certificates & <span>recognition.</span>
  </h2>

  <div className="project-card">
    <span className="project-tag">HACKATHON</span>
    <h3>Hackathon Certificate</h3>
    <p>Hackathon participation / achievement</p>
    <a
      href="/certificates/hackathon%20(2).pdf"
      target="_blank"
      rel="noreferrer"
      className="project-link"
    >
      View Certificate ↗
    </a>
  </div>

  <div className="project-card">
    <span className="project-tag">INTERNSHIP</span>
    <h3>Internship Completion</h3>
    <p>Web Development Internship</p>
    <a
      href="/certificates/internship.pdf"
      target="_blank"
      rel="noreferrer"
      className="project-link"
    >
      View Certificate ↗
    </a>
  </div>

  <div className="project-card">
    <span className="project-tag">TECH EVENT</span>
    <h3>Tech Auto-Space</h3>
    <a
      href="/certificates/tech-auto-space.pdf"
      target="_blank"
      rel="noreferrer"
      className="project-link"
    >
      View Certificate ↗
    </a>
  </div>

  <div className="project-card">
    <span className="project-tag">CERTIFICATE</span>
    <h3>Hackathon Certificate</h3>
    <a
      href="/certificates/HSP25088.pdf"
      target="_blank"
      rel="noreferrer"
      className="project-link"
    >
      View Certificate ↗
    </a>
  </div>
  <div className="project-card">
  <span className="project-tag">AI WORKSHOP</span>

  <h3>AI Tools and ChatGPT Workshop</h3>

  <p>
    Successfully completed a workshop covering AI-powered
    presentations, data analysis, coding and debugging.
  </p>

  <div className="project-tech">
    Artificial Intelligence · ChatGPT · AI Tools
  </div>

  <a
    href="/certificates/ai-tools-chatgpt-workshop.pdf"
    target="_blank"
    rel="noreferrer"
    className="project-link"
  >
    View Certificate ↗
  </a>
</div>
</section>

        {/* CONTACT */}
        <section className="section contact-section" id="contact">
          <p className="eyebrow">07 / CONTACT</p>
          <h2>
            Let's build something <span>great.</span>
          </h2>

          <p className="section-description">
            I'm open to learning opportunities, collaborations
            and software engineering roles. Feel free to connect
            with me.
          </p>

          <div className="contact-grid">
            <form className="call-request-form" onSubmit={handleCallRequest}>
              <h3>Request a Call</h3>
              <p>Share your details and I'll get back to you.</p>

              <input
                type="text"
                placeholder="Your Name"
                required
                value={callRequest.name}
                onChange={(e) =>
                  setCallRequest({ ...callRequest, name: e.target.value })
                }
              />

              <input
                type="tel"
                placeholder="Your Phone Number"
                required
                value={callRequest.phone}
                onChange={(e) =>
                  setCallRequest({ ...callRequest, phone: e.target.value })
                }
              />

              <input
                type="text"
                placeholder="Preferred Time to Call"
                required
                value={callRequest.time}
                onChange={(e) =>
                  setCallRequest({ ...callRequest, time: e.target.value })
                }
              />

              <textarea
                placeholder="Message (Optional)"
                value={callRequest.message}
                onChange={(e) =>
                  setCallRequest({ ...callRequest, message: e.target.value })
                }
              />

              <button type="submit" className="primary-button">
                Submit Call Request ↗
              </button>
            </form>

            <aside className="contact-corner-card">
              <div className="corner-card-header">
                <span className="project-tag">DIRECT CONTACT</span>
                <span className="status-pill-mini">
                  <span className="status-dot"></span> Available
                </span>
              </div>
              <h3>Reach Me Directly</h3>
              <p className="corner-card-sub">
                Prefer email or social? Connect with me directly through any channel below.
              </p>

              <div className="contact-detail-list">
                <div className="contact-detail-item">
                  <span className="detail-label">EMAIL</span>
                  <div className="detail-value-row">
                    <a href="mailto:kumarmanish99186161@gmail.com" className="detail-link">
                      kumarmanish99186161@gmail.com
                    </a>
                    <button
                      type="button"
                      className="copy-mini-btn"
                      onClick={handleCopyEmail}
                      title="Copy email address"
                    >
                      {copiedEmail ? "Copied ✓" : "Copy"}
                    </button>
                  </div>
                </div>

                <div className="contact-detail-item">
                  <span className="detail-label">LOCATION</span>
                  <span className="detail-text">Pune, Maharashtra, India</span>
                </div>

                <div className="contact-detail-item">
                  <span className="detail-label">GITHUB</span>
                  <a
                    href="https://github.com/ManishKumar3371-sys"
                    target="_blank"
                    rel="noreferrer"
                    className="detail-link"
                  >
                    github.com/ManishKumar3371-sys ↗
                  </a>
                </div>

                <div className="contact-detail-item">
                  <span className="detail-label">LINKEDIN</span>
                  <a
                    href="https://www.linkedin.com/in/manish-kumar-bb213b337/"
                    target="_blank"
                    rel="noreferrer"
                    className="detail-link"
                  >
                    linkedin.com/in/manish-kumar ↗
                  </a>
                </div>
              </div>
            </aside>
          </div>

          {renderSocialIcons("contact-links")}

        </section>
      </main>

            <footer>
        <p>© {new Date().getFullYear()} Manish Kumar <VisitorTracker /></p>
        <p>Designed & built with React.</p>
      </footer>

      {/* Floating Bottom-Left Corner Contact Widget */}
      <div className={`corner-contact-widget ${cornerContactOpen ? "open" : "collapsed"}`}>
        {cornerContactOpen ? (
          <div className="corner-widget-box">
            <div className="corner-widget-top">
              <span className="corner-widget-title">
                <span className="status-dot"></span> Contact
              </span>
              <button
                type="button"
                className="corner-widget-toggle"
                onClick={() => setCornerContactOpen(false)}
                aria-label="Minimize contact card"
                title="Minimize"
              >
                —
              </button>
            </div>
            <a href="mailto:kumarmanish99186161@gmail.com" className="corner-email-link">
              ✉ kumarmanish99186161@gmail.com
            </a>
            <div className="corner-widget-actions">
              <button type="button" onClick={handleCopyEmail} className="corner-action-btn">
                {copiedEmail ? "Copied ✓" : "Copy Email"}
              </button>
              <a
                href="https://github.com/ManishKumar3371-sys"
                target="_blank"
                rel="noreferrer"
                className="corner-action-btn"
              >
                GitHub ↗
              </a>
              <a
                href="https://www.linkedin.com/in/manish-kumar-bb213b337/"
                target="_blank"
                rel="noreferrer"
                className="corner-action-btn"
              >
                LinkedIn ↗
              </a>
            </div>
          </div>
        ) : (
          <button
            type="button"
            className="corner-widget-pill"
            onClick={() => setCornerContactOpen(true)}
            aria-label="Show contact details"
          >
            ✉ Contact Me
          </button>
        )}
      </div>

      <ManishAI />

    </div>
  );
}

export default App;