
import "./App.css";

function App() {
  return (
    <div className="portfolio">
      <nav className="navbar">
        <h2>SARAYU.</h2>
        <div>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section className="hero">
        <p className="intro">HELLO, I'M</p>
        <h1>Sarayu Channa<span>.</span></h1>
        <h2>Aspiring Software Engineer</h2>
        <p>
          B.Tech Artificial Intelligence & Data Science student
          passionate about software development, AI/ML and building
          practical solutions.
        </p>
        <div className="hero-buttons">
          <a href="#projects" className="primary-btn">Explore My Work</a>
          <a href="https://www.linkedin.com/in/sarayu-channa-539260369/"
             target="_blank" rel="noreferrer" className="secondary-btn">
            LinkedIn
          </a>
        </div>
      </section>

      <section id="about" className="section">
        <h2>About Me</h2>
        <p>
          I'm an undergraduate AI & Data Science student who enjoys
          programming, problem-solving and developing projects using
          modern technologies. I'm continuously learning and working
          towards becoming a skilled software engineer.
        </p>
      </section>

      <section id="skills" className="section">
        <h2>Technical Skills</h2>
        <div className="skills">
          {["Python", "Java", "C", "HTML", "CSS", "JavaScript",
            "React", "Git", "GitHub", "TensorFlow", "OpenCV"].map(
            skill => <span key={skill}>{skill}</span>
          )}
        </div>
      </section>

      <section id="projects" className="section">
        <h2>Featured Projects</h2>
        <div className="projects">
          <article className="project-card">
            <h3>Smart Student Buddy</h3>
            <p>AI-powered student assistance application built with Python and Streamlit.</p>
            <a href="https://github.com/2410080013-oss/smart-student-buddy"
               target="_blank" rel="noreferrer">View Project →</a>
          </article>

          <article className="project-card">
            <h3>Real-Time Emotion Detection</h3>
            <p>Facial expression recognition using deep learning and computer vision.</p>
            <a href="https://github.com/2410080013-oss/real-time-emotion-detection"
               target="_blank" rel="noreferrer">View Project →</a>
          </article>
        </div>
      </section>

      <section id="contact" className="section">
        <h2>Let's Connect</h2>
        <p>I'm interested in learning, collaborating and exploring opportunities.</p>
        <a href="https://github.com/2410080013-oss"
           target="_blank" rel="noreferrer">GitHub</a>
        {" | "}
        <a href="https://www.linkedin.com/in/sarayu-channa-539260369/"
           target="_blank" rel="noreferrer">LinkedIn</a>
      </section>

      <footer>
        © 2026 Sarayu Channa. Built with React.
      </footer>
    </div>
  );
}

export default App;
