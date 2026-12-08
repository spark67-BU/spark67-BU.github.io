import BUSEAL from '../../assets/buseal.jpg'
import NCSUSEAL from '../../assets/ncsuseal.jpg'
import fidelity from '../../assets/fidelity.png'
import tufts from '../../assets/Tufts_univ_blue.png'
import jhu from '../../assets/jhu.png'
import { EducationCard } from './educationCard'
// used this trick to set up the iconurls properly: https://forum.freecodecamp.org/t/best-way-to-pass-icon-img-urls-in-react-as-props/307917/2
export default function MyExperience() {
  return (
    <main>
      <h1>Professional Qualifications</h1>
      <h2> Education</h2>
      <div>
        <div id="education">
          <EducationCard iconUrl={BUSEAL} type="Graduate" institutionName="Boston University" degreeType="Masters in Software Development" status="In-Progress" />
          <EducationCard iconUrl={NCSUSEAL} type="Undergraduate" institutionName="North Carolina State University" degreeType="Bachelors in Philosophy (2023)" status="Complete" />
          <EducationCard iconUrl={NCSUSEAL} type="Undergraduate" institutionName="North Carolina State University" degreeType="Bachelors in Computer Science (2021)" status="Complete" />
        </div>
      </div>
      <h2>Employment</h2>
      <div id="WorkExperience">
        <article className="employmentSection">
          <h3>Current</h3>
          <img id="FIDELITYSEAL" className="seal" alt="fidelity logo" src={fidelity} />
          <h4>Fidelity Investments</h4>

          <p>Senior Software Engineer (January 2026-Present)</p>
          <h5>Previous Titles:</h5>
          <p>Software Engineer (January 2023-December 2025)</p>
          <p>Junior Software Engineer (June 2021-December 2022)</p>
          <p>Software Engineering Intern (June 2020-August 2020)</p>
        </article>
        <article className="employmentSection ">
          <h3>Previous</h3>
          <img
            className="seal"
            alt="the seal of north carolina state university"
            src={NCSUSEAL}
          />
          <h4>North Carolina State University</h4>
          <h5>College of Engineering</h5>
          <h6>Department of Computer Science</h6>

          <p>Teaching Assistant: Intro. to Java (January 2020-May 2020)</p>
        </article>
      </div>

      <h2>Where Do I See Myself in 5-10 Years?</h2>
      <div id="futureGoals">
        <EducationCard iconUrl={jhu} type="Educational Goal" institutionName="Johns Hopkins University" degreeType="Computer Science Post-Masters Certificate" status="Planned" />
        <EducationCard iconUrl={tufts} type="Educational Goal" institutionName="Tufts University" degreeType="Masters in Philosophy" status="Planned" />

        <article className="educationArticle expected" >
          <h3>Career Goal</h3>
          <p class="symbol">?</p>
          <h4>College or University</h4>
          <h5>Lecturer/Professor</h5>
        </article>
      </div>
      <div class="ending">
        <a id="resumeButton" href="/documents/SeanParkResume.pdf">My Full Resume</a>
      </div>
    </main>

  )
}