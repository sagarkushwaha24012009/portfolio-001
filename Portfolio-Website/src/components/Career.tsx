import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          Education <span>&amp;</span>
          <br /> journey
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>B.Tech – Computer Science &amp; Engineering</h4>
                <h5>Gyan Ganga Institute of Technology and Science (GGITS), Jabalpur</h5>
              </div>
              <h3>1ST YR</h3>
            </div>
            <p>
              First-year undergraduate in Jabalpur, Madhya Pradesh, India,
              building a strong foundation in programming, software engineering,
              and problem-solving.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Web, Game &amp; AI Development</h4>
                <h5>Hands-On Learning &amp; Open Source</h5>
              </div>
              <h3>SKILLS</h3>
            </div>
            <p>
              Learning HTML, CSS, JavaScript, React, Python, and C++, alongside
              Unity, C#, Unreal Engine, AI integration, APIs, and open-source AI
              models.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Aspiring Software &amp; Indie Game Developer</h4>
                <h5>Currently Learning. Constantly Building.</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Interested in Full-Stack Software, Web Applications, Indie Game
              Development, AI-powered Applications, and Open-Source Software.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
