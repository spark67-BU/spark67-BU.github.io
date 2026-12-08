import graduationPhoto from '../../assets/graduationPhoto.JPG'
export default function AboutMe() {
  return (
    <section id="aboutMeText">
      <h2>About Me</h2>
      <img
        alt="Photo of Sean Park in his graduation robes, 2023."
        id="aboutMePhoto"
        src={graduationPhoto} loading="lazy"
      />
      <p>
        I am a 27 year old software developer in Raleigh, North Carolina. I
        graduated from North Carolina State University in 2021 and 2023, with
        degrees in Computer Science and Philosophy. I am currently attending Boston
        University studying Software Engineering, and I plan to pursue a Masters in
        Software Development.
      </p>
    </section>

  )
}