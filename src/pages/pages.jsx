import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Globe,
  Mail,
  GraduationCap,
  Code2,
  BrainCircuit,
  Database,
  Trophy,
  Award,
  Medal,
  ExternalLink,
  MapPin,
  CalendarDays,
  BriefcaseBusiness,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { NavLink } from "react-router-dom";

const fadeUp = {
  initial: { opacity: 0, y: 25 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
};

function Heading({ eyebrow, title, description }) {
  return (
    <motion.div {...fadeUp} className="section-heading">
      <span className="eyebrow">
        <Sparkles size={15} /> {eyebrow}
      </span>
      <h1>{title}</h1>
      <p>{description}</p>
    </motion.div>
  );
}

// HOME PAGE
export function Home() {
  return (
    <main className="home-page">
      <section className="hero">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, x: -35 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="eyebrow">
            <Sparkles size={15} /> Welcome to my portfolio
          </span>

          <p className="hero-intro">Hello, I'm</p>

          <h1 className="hero-name">
            Abinandhan<span>.</span>
          </h1>

          <h2 className="hero-role">
            <span>AI/ML Developer</span>
            <br/>
            <span>& Data Analyst</span>
          </h2>

          <p className="hero-description">
            A Computer Science Engineering student passionate about
            Artificial Intelligence, Machine Learning and Data Analytics.
            I enjoy learning new technologies and building meaningful
            digital solutions.
          </p>

          <div className="hero-buttons">
            <NavLink to="/projects" className="primary-button">
              Explore Projects <ArrowUpRight size={18} />
            </NavLink>

            <NavLink to="/contact" className="secondary-button">
              <Mail size={18} /> Contact Me
            </NavLink>
          </div>

          <div className="social-links">
            <a href="https://github.com/Abinandhan-17"
               target="_blank" rel="noreferrer">
              <Code2 size={17} /> GitHub <ArrowUpRight size={13} />
            </a>
            <a href="https://www.linkedin.com/in/abinandhan-loganathan-bb8315375/"
               target="_blank" rel="noreferrer">
              <Globe size={17} /> LinkedIn <ArrowUpRight size={13} />
            </a>
          </div>
        </motion.div>

        <motion.div
          className="hero-profile"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        >
          <div className="profile-ring">
            <img src="/profile.jpeg" alt="Abinandhan profile" />
          </div>

          <div className="profile-label">
            <span>Computer Science Engineer</span>
            <strong>AI/ML Developer & Data Analyst</strong>
          </div>

          <div className="floating-tag tag-top">
            <Code2 size={17} /> Developer
          </div>

          <div className="floating-tag tag-bottom">
            <BrainCircuit size={17} /> AI Enthusiast
          </div>
        </motion.div>
      </section>

      <div className="home-bottom">
        <span>01 / 06</span>
        <span>GET TO KNOW ME</span>
        <NavLink to="/about">
          Next Page <ArrowUpRight size={15} />
        </NavLink>
      </div>
    </main>
  );
}

// ABOUT PAGE
export function About() {
  return (
    <main className="inner-page">
      <Heading
        eyebrow="GET TO KNOW ME"
        title={<>About <span>Me.</span></>}
        description="A little introduction about my education, interests and journey."
      />

      <div className="about-grid">
        <motion.div {...fadeUp} className="glass-card about-card">
          <h2>Who am I?</h2>
          <p>
            I'm Abinandhan, a Computer Science Engineering student
            interested in Artificial Intelligence, Machine Learning
            and Data Analytics. I enjoy solving problems, exploring
            new technologies and creating practical projects.
          </p>
          <p>
            My goal is to continuously improve my technical skills
            and become a skilled AI/ML Engineer.
          </p>
          <div className="info-line">
            <MapPin size={18} /> Tamil Nadu, India
          </div>
        </motion.div>

        <motion.div {...fadeUp} className="glass-card education-card">
          <GraduationCap size={32} className="card-icon" />
          <h2>Education</h2>
          <h3>B.E. Computer Science Engineering</h3>
          <p>Nandha College of Technology</p>
          <div className="info-line">
            <CalendarDays size={17} /> Expected Graduation: 2028
          </div>
          <div className="cgpa">8.67 <small>CGPA</small></div>
        </motion.div>
      </div>

      <motion.div {...fadeUp} className="glass-card objective-card">
        <h2>Career Objective</h2>
        <p>
          To build a career in the technology field where I can apply
          my programming knowledge, analytical thinking and AI/ML
          skills to solve real-world problems.
        </p>
      </motion.div>

      <div className="page-navigation">
        <NavLink to="/"><ArrowUpRight size={16} /> Previous: Home</NavLink>
        <NavLink to="/skills">Next: Skills <ArrowUpRight size={16} /></NavLink>
      </div>
    </main>
  );
}

// SKILLS PAGE
export function Skills() {
  const skillGroups = [
    {
      title: "Programming Languages",
      icon: <Code2 />,
      skills: ["Java", "Python", "JavaScript", "SQL"],
    },
    {
      title: "AI & Data Analytics",
      icon: <BrainCircuit />,
      skills: ["Machine Learning", "Excel", "Power BI", "Data Analysis"],
    },
    {
      title: "Web Development",
      icon: <Globe />,
      skills: ["HTML", "CSS", "React", "Node.js"],
    },
    {
      title: "Database & Tools",
      icon: <Database />,
      skills: ["MySQL", "MongoDB", "GitHub", "VS Code"],
    },
  ];

  return (
    <main className="inner-page">
      <Heading
        eyebrow="WHAT I CAN DO"
        title={<>My <span>Skills.</span></>}
        description="Technologies and tools I use while learning and building projects."
      />

      <div className="skills-grid">
        {skillGroups.map((group, index) => (
          <motion.div
            {...fadeUp}
            key={group.title}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            className="glass-card skill-card"
          >
            <div className="skill-icon">{group.icon}</div>
            <h2>{group.title}</h2>
            <div className="skill-tags">
              {group.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      <div className="page-navigation">
        <NavLink to="/about">Previous: About</NavLink>
        <NavLink to="/projects">Next: Projects <ArrowUpRight size={16} /></NavLink>
      </div>
    </main>
  );
}

// PROJECTS PAGE
export function Projects() {
  const projects = [
    {
      number: "01",
      title: "Study Buddy Timer",
      category: "Productivity Application",
      description:
        "A gamified study timer application featuring study sessions, streaks, badges, groups and leaderboards to encourage consistent learning.",
      tech: ["React", "JavaScript", "Base44"],
      icon: <Code2 />,
    },
    {
      number: "02",
      title: "Civic Connect",
      category: "Web Application",
      description:
        "A citizen-focused registration project designed to connect citizens with digital civic services.",
      tech: ["HTML", "CSS", "JavaScript", "Python"],
      icon: <Globe />,
    },
    {
      number: "03",
      title: "Sales Data Analysis",
      category: "Data Analytics",
      description:
        "A sales data analysis project using data processing and visualization to identify business insights and trends.",
      tech: ["SQL", "Power BI", "Excel"],
      icon: <Database />,
    },
    {
      number: "04",
      title: "Cricket Analysis AI Agent",
      category: "AI Project",
      description:
        "An AI-powered cricket analysis concept that uses player information and data to provide useful insights and performance suggestions.",
      tech: ["Python", "Gemini API", "AI"],
      icon: <BrainCircuit />,
    },
  ];

  return (
    <main className="inner-page">
      <Heading
        eyebrow="MY WORK"
        title={<>Featured <span>Projects.</span></>}
        description="Some of the projects I have worked on while exploring technology."
      />

      <div className="projects-grid">
        {projects.map((project, index) => (
          <motion.article
            {...fadeUp}
            key={project.number}
            className="glass-card project-card"
            transition={{ delay: index * 0.08, duration: 0.5 }}
          >
            <div className="project-top">
              <span>{project.number}</span>
              <div className="project-icon">{project.icon}</div>
            </div>
            <span className="project-category">{project.category}</span>
            <h2>{project.title}</h2>
            <p>{project.description}</p>
            <div className="skill-tags">
              {project.tech.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>
          </motion.article>
        ))}
      </div>

      <p className="note-text">
        More projects and source-code links can be added as they are published.
      </p>

      <div className="page-navigation">
        <NavLink to="/skills">Previous: Skills</NavLink>
        <NavLink to="/achievements">Next: Achievements <ArrowUpRight size={16} /></NavLink>
      </div>
    </main>
  );
}

// ACHIEVEMENTS PAGE
export function Achievements() {
  const achievements = [
    {
      icon: <Trophy />,
      title: "Intra-Department Hackathon",
      description: "Secured Second Prize in an intra-department hackathon.",
      tag: "Hackathon",
    },
    {
      icon: <Medal />,
      title: "District Cricket Representation",
      description: "Represented Namakkal district in cricket for five years.",
      tag: "Sports",
    },
    {
      icon: <Award />,
      title: "NPTEL Blockchain",
      description: "Completed the NPTEL Blockchain examination.",
      tag: "Certification",
    },
    {
      icon: <BriefcaseBusiness />,
      title: "Data Analyst Training",
      description: "Completed one month of Data Analyst training.",
      tag: "Training",
    },
  ];

  return (
    <main className="inner-page">
      <Heading
        eyebrow="MILESTONES"
        title={<>My <span>Achievements.</span></>}
        description="Achievements, learning experiences and milestones from my journey."
      />

      <div className="achievement-list">
        {achievements.map((item, index) => (
          <motion.div
            {...fadeUp}
            key={item.title}
            className="glass-card achievement-card"
            transition={{ delay: index * 0.1 }}
          >
            <div className="achievement-icon">{item.icon}</div>
            <div className="achievement-info">
              <span>{item.tag}</span>
              <h2>{item.title}</h2>
              <p>{item.description}</p>
            </div>
            <CheckCircle2 className="achievement-check" />
          </motion.div>
        ))}
      </div>

      <div className="page-navigation">
        <NavLink to="/projects">Previous: Projects</NavLink>
        <NavLink to="/contact">Next: Contact <ArrowUpRight size={16} /></NavLink>
      </div>
    </main>
  );
}

// CONTACT PAGE
export function Contact() {
  return (
    <main className="inner-page">
      <Heading
        eyebrow="LET'S CONNECT"
        title={<>Get In <span>Touch.</span></>}
        description="Have an opportunity, project idea or collaboration in mind? Let's connect."
      />

      <div className="contact-grid">
        <motion.div {...fadeUp} className="glass-card contact-main">
          <Mail size={38} className="card-icon" />
          <h2>Let's work together!</h2>
          <p>
            I'm open to learning opportunities, internships and
            collaborations in technology and AI.
          </p>
          <a href="mailto:your-abinandhanlgrade9a@gmail.com" className="primary-button">
            Send an Email <ArrowUpRight size={18} />
          </a>
        </motion.div>

        <div className="contact-options">
          <a
            href="https://github.com/Abinandhan-17"
            target="_blank"
            rel="noreferrer"
            className="glass-card contact-link"
          >
            <Code2 size={23} />
            <div>
              <strong>GitHub</strong>
              <p>Explore my code</p>
            </div>n  
            <ExternalLink size={17} />
          </a>

          <a
            href="https://www.linkedin.com/in/abinandhan-l-grade-9a/"
            target="_blank"
            rel="noreferrer"
            className="glass-card contact-link"
          >
            <Globe size={23} />
            <div>
              <strong>LinkedIn</strong>
              <p>Connect professionally</p>
            </div>
            <ExternalLink size={17} />
          </a>

          <a href="mailto:your-abinandhanlgrade9a@gmail.com" className="glass-card contact-link">
            <Mail size={23} />
            <div>
              <strong>Email</strong>
              <p>Send me a message</p>
            </div>
            <ExternalLink size={17} />
          </a>
        </div>
      </div>

      <div className="page-navigation">
        <NavLink to="/achievements">Previous: Achievements</NavLink>
        <NavLink to="/">Back to Home <ArrowUpRight size={16} /></NavLink>
      </div>
    </main>
  );
}