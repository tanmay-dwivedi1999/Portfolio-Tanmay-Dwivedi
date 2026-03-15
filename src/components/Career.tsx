import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Full Stack Developer</h4>
                <h5>GE Healthcare, Air Canada, HDSupply</h5>
              </div>
              <h3>2021</h3>
            </div>
            <p>
              Built 6+ complete applications using React.js. Integrated backend
              authentication using Node.js & MongoDB. Created responsive UI/UX
              and designed wireframes using Figma.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Senior Full Stack Developer</h4>
                <h5>Onyx Role Play</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              Developed and deployed a fully functional roleplay server hosted
              on{" "}
              <a
                href="https://onyxrpgta5.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Onyx Role Play
              </a>
              , utilizing a
              modern technology stack including TypeScript, Node.js, React.js,
              MySQL, and C#. The project involved building scalable backend
              services, designing and managing the database architecture, and
              implementing interactive frontend components to deliver a dynamic
              multiplayer roleplay experience.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Full Stack Developer and AAA Game Developer</h4>
                <h5>Onyx</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Leading backend development for a large-scale cross-platform
              project targeting PlayStation 5 and PC using Unreal Engine 5.
              Responsible for building scalable backend services and APIs using
              C#, supporting core game functionality and online systems.
              Collaborating with a frontend team of two developers handling the
              gameplay and UI implementation in Unreal Engine.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
