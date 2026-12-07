import ratSpin from '../../assets/rat-spinning.gif'

export default function Footer() {
    return (
        <footer>
  <ul className="socials">
    <li className="social-item">
      <a
        className="social-link linkedin"
        href="https://www.linkedin.com/in/seanpark-contact/"
      >
        LinkedIn
      </a>
    </li>
    <li className="social-item">
      <a  className="social-link email"
        href="mailto:SeanPark.Contact@pm.me">Email
      </a> 
    </li>
  </ul>
  <img id="ratspin" alt="rat spinning" loading="lazy" src={ratSpin}/>

</footer>

    )
}