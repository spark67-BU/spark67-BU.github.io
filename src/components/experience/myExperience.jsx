import BUSEAL from '../../assets/buseal.jpg'
import NCSUSEAL from '../../assets/ncsuseal.jpg'
import fidelity from '../../assets/fidelity.png'
import tufts from '../../assets/Tufts_univ_blue.png'
import jhu from '../../assets/jhu.png'
export default function MyExperience() {

    return(
        <>
  <h1>Professional Qualifications</h1>
  <h2> Education</h2>
  <div>
    <div id="education">
      <article className="educationArticle" id="GraduateEducation">
        <h3>Graduate</h3>
        <img
          id="BUSEAL"
          alt="the seal of boston university"
          src={BUSEAL}
        />
        <h4>Boston University</h4>
        <h5>Masters in Software Development</h5>
        <h5 className="inprogress">In Progress</h5>
        {/* <a id="plannedCourses">Planned Courses</a> */}
      </article>
      <article className="educationArticle" id="UndergraduateEducation2">
        <h3>Undergraduate</h3>
        <img
          id="NCSUSEAL"
          alt="the seal of north carolina state university"
          src={NCSUSEAL}
        />
        <h4>North Carolina State University</h4>
        <h5>Bachelors in Philosophy (2023)</h5>
        <h5 className="complete">Complete</h5>
        {/* <a id="relevantCoures">Relevant Courses</a> */}
      </article>
      <article className="educationArticle" id="UndergraduateEducation1">
        <h3>Undergraduate</h3>
        <img
          id="NCSUSEAL"
          alt="the seal of north carolina state university"
          src={NCSUSEAL}
        />
        <h4>North Carolina State University</h4>
        <h5>Bachelors in Computer Science (2021)</h5>
        <h5 className="complete">Complete</h5>
        {/* <a id="relevantCoures">Relevant Courses</a> */}
      </article>
    </div>
    {/* <article id="educationDetailsNCSU" hidden="">
      <ul>
        <li>Data Structures and Algorithms</li>
        <li>Ethics in Computing</li>
        <li>Discrete Mathematics</li>
        <li>Computer Security</li>
        <li>Artificial Intelligence</li>
        <li>Software Engineering</li>
        <li>Software Security</li>
        <li>Computer Networks</li>
        <li>Symbolic Logic</li>
      </ul>
    </article>
    <article id="educationDetailsBU" hidden="">
      <ul>
        <li>Frontend Web Development</li>
        <li>Advanced Programming Techniques</li>
        <li>Software Design and Patterns</li>
        <li>Software Engineering</li>
      </ul>
    </article> */}
  </div>
  <h2>Employment</h2>
  <div id="WorkExperience">
    <article className="employmentSection">
      <h3>Current Employment</h3>
      <img id="FIDELITYSEAL" src={fidelity} />
      <h4>Fidelity Investments (2021-Present)</h4>
      <h5>Senior Software Engineer</h5>
      <h5 className="current">Current</h5>
      <a>Milestones</a>
    </article>
  </div>
  {/* <h2>Skills</h2> */}
  {/* <div id="skills">
  <article>
      <h3>Core Languages</h3>
      <ul>
          <li>Java</li>
          <li>SQL</li>
          <li>HTML</li>
          <li>JavaScript</li>
      </ul>
      </article>
      <article>
      <h3>Technologies</h3>
      <ul>
          <li>Swaggerhub</li>
          <li>Spring Boot</li>
      </ul>
      </article>
      <article>
      <h3>Tools</h3>
      <ul>
          <li>Git</li>
          <li>Jenkins</li>
          <li>Datadog</li>
          <li>SonarQube</li>
          <li>Eclipse</li>
          <li>Jira</li>
      </ul>
      </article>
      <article>
      <h3>Misc</h3>
      <ul>
          <li>Agile</li>
          <li>LaTeX</li>
      </ul>
      </article>
    </div> */}
  <h2>Where Do I See Myself in 5-10 Years?</h2>
  <div id="futureGoals">
    <article className="educationArticle" id="GraduateEducation">
      <h3>Educational Goal</h3>
      <img
        id="JHUSeal"
        alt="the seal of Johns Hopkins University"
        src={jhu}
      />
      <h4>Johns Hopkins University</h4>
      <h5>Computer Science Post Masters Certificate</h5>
      <h5 className="planned">Planned</h5>
    </article>
    <article className="educationArticle" id="GraduateEducation">
      <h3>Educational Goal</h3>
      <img
        id="Tufts"
        alt="the logo of Tufts university"
        src={tufts}
      />
      <h4>Tufts University</h4>
      <h5>Masters in Philosophy</h5>
    </article>
    <article className="educationArticle" id="GraduateEducation">
      <h3>Career Goal</h3>
      <img id="unknown" alt="question mark" src="../img/questionmark.png" />
      <h4>College or University</h4>
      <h5>Lecturer/Professor</h5>
    </article>
  </div>
  <div>
    <a id="resumeButton">My Full Resume</a>
  </div>
</>

    )
}