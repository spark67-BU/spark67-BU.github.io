import fishSpin from '../../assets/spiine.gif'

export default function Header() {
return (
<header className="site-header">
  <img id="fishspin" alt="fish spinning" src={fishSpin} />
  <nav className="main-nav">
    <ul>
      <li>
        <a href="../index.html">Welcome</a>
      </li>
      <li>
        <a href="../otherPages/photoGallery.html">Photo Gallery</a>
      </li>
      <li>
        <a href="../otherPages/myHobbies.html">My Hobbies</a>
      </li>
      <li>
        <a href="../otherPages/myExperience.html">Work Experience</a>
      </li>
      <li>
        <a href="../otherPages/contactForm.html">Contact Me!</a>
      </li>
    </ul>
  </nav>
</header>
)
}
