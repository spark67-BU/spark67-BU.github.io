
import photo1 from "../../assets/photoGalleryFolder/compressedImages/1.jpg";
import photo2 from "../../assets/photoGalleryFolder/compressedImages/2.jpg";
import photo3 from "../../assets/photoGalleryFolder/compressedImages/3.jpg";
import photo4 from "../../assets/photoGalleryFolder/compressedImages/4.jpg";
import photo5 from "../../assets/photoGalleryFolder/compressedImages/5.jpg";
import photo6 from "../../assets/photoGalleryFolder/compressedImages/6.jpg";
import photo7 from "../../assets/photoGalleryFolder/compressedImages/7.jpg";
import photo8 from "../../assets/photoGalleryFolder/compressedImages/8.jpg";
import photo10 from "../../assets/photoGalleryFolder/compressedImages/10.jpg";
import photo11 from "../../assets/photoGalleryFolder/compressedImages/11.jpg";
import photo12 from "../../assets/photoGalleryFolder/compressedImages/12.jpg";
import photo14 from "../../assets/photoGalleryFolder/compressedImages/14.jpg";
import photo15 from "../../assets/photoGalleryFolder/compressedImages/15.jpg";
import photo17 from "../../assets/photoGalleryFolder/compressedImages/17.jpg";
import photo18 from "../../assets/photoGalleryFolder/compressedImages/18.jpg";

export default function PhotoGallery() {

  function expandPhoto(image) {
        const expandedImage = document.getElementById("imageFocus");
      let sourceString  = image.src;
      let fullImageString = sourceString.replace("compressedImages", "fullImage");
      expandedImage.src= fullImageString;
    
    expandedImage.alt = image.alt;
    const imageDescription = document.getElementById("imageDescription");
    imageDescription.innerHTML = image.alt;

  }
return (
<main>
  <h1>Welcome to my Photo Gallery</h1>
  <h2>
    Occasionally, I take photos at places I visit! And rarely I will edit them.
    Take a look below:
  </h2>
  <div id="photoCarouselContainer">

    <ul id="photoCarouselPreview">
      <li className="imageslide">
        <img
          alt="landscape photo of three wolf statues at NC State"
          src={photo2} loading="lazy"
          onClick={(event) => expandPhoto(event.currentTarget)}
        />
      </li>
      <li className="imageslide">
        <img
          alt="photo of a wolf statue during the winter at NC State"
          src={photo3} loading="lazy"
          onClick={(event) => expandPhoto(event.currentTarget)}
        />
      </li>
      <li className="imageslide">
        <img
          alt="photo of a wolf statue during the winter at NC State"
          src={photo4} loading="lazy"
          onClick={(event) => expandPhoto(event.currentTarget)}
        />
      </li>
      <li className="imageslide">
        <img
          alt="photo of a wolf statue during the winter at NC State"
          src={photo5} loading="lazy"
          onClick={(event) => expandPhoto(event.currentTarget)}
        />
      </li>
      <li className="imageslide">
        <img
          alt="photo of a wolf statue during the winter at NC State"
          src={photo6} loading="lazy"
          onClick={(event) => expandPhoto(event.currentTarget)}
        />
      </li>
      <li className="imageslide">
        <img
          alt="landscape photo of three wolf statues during winter at NC State"
          src={photo7} loading="lazy"
          onClick={(event) => expandPhoto(event.currentTarget)}
        />
      </li>
      <li className="imageslide">
        <img
          alt="landscape photo of three wolf statues during winter at NC State"
          src={photo8} loading="lazy"
          onClick={(event) => expandPhoto(event.currentTarget)}
        />
      </li>
      <li className="imageslide">
        <img
          alt="image of a lime scooter on a bridge during the winter at NC State"
          src={photo10} loading="lazy"
          onClick={(event) => expandPhoto(event.currentTarget)}
        />
      </li>
      <li className="imageslide">
        <img
          alt="squirrel on a branch eating an acorn"
          src={photo11} loading="lazy"
          onClick={(event) => expandPhoto(event.currentTarget)}
        />
      </li>
      <li className="imageslide">
        <img
          alt="Pidgeon in the middle of eating a fry"
          src={photo12} loading="lazy"
          onClick={(event) => expandPhoto(event.currentTarget)}
        />
      </li>
      <li className="imageslide">
        <img
          alt="Photo of the Talley Student Union during the afternoon"
          src={photo14} loading="lazy"
          onClick={(event) => expandPhoto(event.currentTarget)}
        />
      </li>
      <li className="imageslide">
        <img
          alt="Photo of the Talley Student Union during the afternoon"
          src={photo15} loading="lazy"
          onClick={(event) => expandPhoto(event.currentTarget)}
        />
      </li>
      <li className="imageslide">
        <img
          alt="Photo of the NC State Belltower"
          src={photo17} loading="lazy"
          onClick={(event) => expandPhoto(event.currentTarget)}
        />
      </li>
      <li className="imageslide">
        <img
          alt="Photo of the NC State Belltower"
          src={photo18} loading="lazy"
          onClick={(event) => expandPhoto(event.currentTarget)}
        />
      </li>
      <li className="imageslide">
        <img
          alt="squirrel in boston"
          src={photo1} loading="lazy"
          onClick={(event) => expandPhoto(event.currentTarget)}
        />
      </li>
    </ul>
    <div id="fullImageContainer">
      <img id="imageFocus" />
      <p id="imageDescription" />
    </div>
  </div>
</main>


)
}

