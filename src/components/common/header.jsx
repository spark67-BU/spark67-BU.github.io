import fishSpin from '../../assets/spiine.gif'

export default function Header() {
  return (
    <header className="site-header">
      <img id="fishspin" alt="fish spinning" src={fishSpin} />
      <nav className="main-nav">
        <ul>
          <li>
            <a href="../index.html">&#9728; Welcome</a>
          </li>
          <li>
            <a href="../photoGallery.html">&#9732; Photo Gallery</a>
          </li>
          <li>
            <a href="../myHobbies.html">&#9787; My Hobbies</a>
          </li>
          <li>
            <a href="../myExperience.html">&#9998; Work Experience</a>
          </li>
          <li>
            <a href="../contactForm.html">&#9743; Contact Me!</a>
          </li>
        </ul>
      </nav>
    </header>
  )
}
