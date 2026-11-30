
import photo1 from "../../assets/photoGalleryFolder/1.jpg";
import photo2 from "../../assets/photoGalleryFolder/2.jpg";
import photo3 from "../../assets/photoGalleryFolder/3.jpg";
import photo4 from "../../assets/photoGalleryFolder/4.jpg";
import photo5 from "../../assets/photoGalleryFolder/5.jpg";
import photo6 from "../../assets/photoGalleryFolder/6.jpg";
import photo7 from "../../assets/photoGalleryFolder/7.jpg";
import photo8 from "../../assets/photoGalleryFolder/8.jpg";
import photo10 from "../../assets/photoGalleryFolder/10.jpg";
import photo11 from "../../assets/photoGalleryFolder/11.jpg";
import photo12 from "../../assets/photoGalleryFolder/12.jpg";
import photo14 from "../../assets/photoGalleryFolder/14.jpg";
import photo15 from "../../assets/photoGalleryFolder/15.jpg";
import photo17 from "../../assets/photoGalleryFolder/17.png";
import photo18 from "../../assets/photoGalleryFolder/18.png";

export default function PhotoGallery() {

  function expandPhoto(image) {
        const expandedImage = document.getElementById("imageFocus");
    
    expandedImage.src=image.src;

    const imageDescription = document.getElementById("imageDescription");
    imageDescription.innerHTML = image.alt;
  }
return (
<>
  <h1>Welcome to my Photo Gallery</h1>
  <h2>
    Occasionally, I take photos at places I visit! And rarely I will edit them.
    Take a look below:
  </h2>
  <div id="photoCarouselContainer">
    {/* based on https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Overflow/Carousels and https://www.w3schools.com/howto/howto_js_tab_img_gallery.asp*/}
    <ul id="photoCarouselPreview">
      <li className="imageslide">
        <img
          alt="landscape photo of three wolf statues at NC State"
          src={photo2}
          onClick={(event) => expandPhoto(event.currentTarget)}
        />
      </li>
      <li className="imageslide">
        <img
          alt="photo of a wolf statue during the winter at NC State"
          src={photo3}
          onClick={(event) => expandPhoto(event.currentTarget)}
        />
      </li>
      <li className="imageslide">
        <img
          alt="photo of a wolf statue during the winter at NC State"
          src={photo4}
          onClick={(event) => expandPhoto(event.currentTarget)}
        />
      </li>
      <li className="imageslide">
        <img
          alt="photo of a wolf statue during the winter at NC State"
          src={photo5}
          onClick={(event) => expandPhoto(event.currentTarget)}
        />
      </li>
      <li className="imageslide">
        <img
          alt="photo of a wolf statue during the winter at NC State"
          src={photo6}
          onClick={(event) => expandPhoto(event.currentTarget)}
        />
      </li>
      <li className="imageslide">
        <img
          alt="landscape photo of three wolf statues during winter at NC State"
          src={photo7}
          onClick={(event) => expandPhoto(event.currentTarget)}
        />
      </li>
      <li className="imageslide">
        <img
          alt="landscape photo of three wolf statues during winter at NC State"
          src={photo8}
          onClick={(event) => expandPhoto(event.currentTarget)}
        />
      </li>
      <li className="imageslide">
        <img
          alt="image of a lime scooter on a bridge during the winter at NC State"
          src={photo10}
          onClick={(event) => expandPhoto(event.currentTarget)}
        />
      </li>
      <li className="imageslide">
        <img
          alt="squirrel on a branch eating an acorn"
          src={photo11}
          onClick={(event) => expandPhoto(event.currentTarget)}
        />
      </li>
      <li className="imageslide">
        <img
          alt="Pidgeon in the middle of eating a fry"
          src={photo12}
          onClick={(event) => expandPhoto(event.currentTarget)}
        />
      </li>
      <li className="imageslide">
        <img
          alt="Photo of the Talley Student Union during the afternoon"
          src={photo14}
          onClick={(event) => expandPhoto(event.currentTarget)}
        />
      </li>
      <li className="imageslide">
        <img
          alt="Photo of the Talley Student Union during the afternoon"
          src={photo15}
          onClick={(event) => expandPhoto(event.currentTarget)}
        />
      </li>
      <li className="imageslide">
        <img
          alt="Photo of the NC State Belltower"
          src={photo17}
          onClick={(event) => expandPhoto(event.currentTarget)}
        />
      </li>
      <li className="imageslide">
        <img
          alt="Photo of the NC State Belltower"
          src={photo18}
          onClick={(event) => expandPhoto(event.currentTarget)}
        />
      </li>
      <li className="imageslide">
        <img
          alt="squirrel in boston"
          src={photo1}
          onClick={(event) => expandPhoto(event.currentTarget)}
        />
      </li>
    </ul>
    <div id="fullImageContainer">
      <img id="imageFocus" />
      <p id="imageDescription" />
    </div>
  </div>
</>


)
}

