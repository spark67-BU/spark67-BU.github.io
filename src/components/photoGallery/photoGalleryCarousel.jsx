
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

import photo1Full from "../../assets/photoGalleryFolder/fullImage/1.jpg";
import photo2Full from "../../assets/photoGalleryFolder/fullImage/2.jpg";
import photo3Full from "../../assets/photoGalleryFolder/fullImage/3.jpg";
import photo4Full from "../../assets/photoGalleryFolder/fullImage/4.jpg";
import photo5Full from "../../assets/photoGalleryFolder/fullImage/5.jpg";
import photo6Full from "../../assets/photoGalleryFolder/fullImage/6.jpg";
import photo7Full from "../../assets/photoGalleryFolder/fullImage/7.jpg";
import photo8Full from "../../assets/photoGalleryFolder/fullImage/8.jpg";
import photo10Full from "../../assets/photoGalleryFolder/fullImage/10.jpg";
import photo11Full from "../../assets/photoGalleryFolder/fullImage/11.jpg";
import photo12Full from "../../assets/photoGalleryFolder/fullImage/12.jpg";
import photo14Full from "../../assets/photoGalleryFolder/fullImage/14.jpg";
import photo15Full from "../../assets/photoGalleryFolder/fullImage/15.jpg";
import photo17Full from "../../assets/photoGalleryFolder/fullImage/17.jpg";
import photo18Full from "../../assets/photoGalleryFolder/fullImage/18.jpg";

export default function PhotoGallery() {

  function expandPhoto(image, currentTarget) {
        const expandedImage = document.getElementById("imageFocus");
      // let sourceString  = image.src;
      expandedImage.src = image;
    //   expandedImage.src = sourceString.replace("compressedImages", "fullImage");
    //   let imageTag = sourceString.substring(sourceString.lastIndexOf("/"));
    // console.log(imageTag);
    //   console.log(expandedImage.src);
    expandedImage.alt = currentTarget.alt;
    const imageDescription = document.getElementById("imageDescription");
    imageDescription.innerHTML = currentTarget.alt;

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
          onClick={(event) => expandPhoto(photo2Full, event.currentTarget)}
        />
      </li>
      <li className="imageslide">
        <img
          alt="photo of a wolf statue during the winter at NC State"
          src={photo3} loading="lazy"
          onClick={(event) => expandPhoto(photo3Full, event.currentTarget)}
        />
      </li>
      <li className="imageslide">
        <img
          alt="photo of a wolf statue during the winter at NC State"
          src={photo4} loading="lazy"
          onClick={(event) => expandPhoto(photo4Full, event.currentTarget)}
        />
      </li>
      <li className="imageslide">
        <img
          alt="photo of a wolf statue during the winter at NC State"
          src={photo5} loading="lazy"
          onClick={(event) => expandPhoto(photo5Full,  event.currentTarget)}
        />
      </li>
      <li className="imageslide">
        <img
          alt="photo of a wolf statue during the winter at NC State"
          src={photo6} loading="lazy"
          onClick={(event) => expandPhoto(photo6Full,  event.currentTarget)}
        />
      </li>
      <li className="imageslide">
        <img
          alt="landscape photo of three wolf statues during winter at NC State"
          src={photo7} loading="lazy"
          onClick={(event) => expandPhoto(photo7Full,  event.currentTarget)}
        />
      </li>
      <li className="imageslide">
        <img
          alt="landscape photo of three wolf statues during winter at NC State"
          src={photo8} loading="lazy"
          onClick={(event) => expandPhoto(photo8Full,  event.currentTarget)}
        />
      </li>
      <li className="imageslide">
        <img
          alt="image of a lime scooter on a bridge during the winter at NC State"
          src={photo10} loading="lazy"
          onClick={(event) => expandPhoto(photo10Full,  event.currentTarget)}
        />
      </li>
      <li className="imageslide">
        <img
          alt="squirrel on a branch eating an acorn"
          src={photo11} loading="lazy"
          onClick={(event) => expandPhoto(photo11Full,  event.currentTarget)}
        />
      </li>
      <li className="imageslide">
        <img
          alt="Pidgeon in the middle of eating a fry"
          src={photo12} loading="lazy"
          onClick={(event) => expandPhoto(photo12Full,  event.currentTarget)}
        />
      </li>
      <li className="imageslide">
        <img
          alt="Photo of the Talley Student Union during the afternoon"
          src={photo14} loading="lazy"
          onClick={(event) => expandPhoto(photo14Full,  event.currentTarget)}
        />
      </li>
      <li className="imageslide">
        <img
          alt="Photo of the Talley Student Union during the afternoon"
          src={photo15} loading="lazy"
          onClick={(event) => expandPhoto(photo15Full,  event.currentTarget)}
        />
      </li>
      <li className="imageslide">
        <img
          alt="Photo of the NC State Belltower"
          src={photo17} loading="lazy"
          onClick={(event) => expandPhoto(photo17Full,  event.currentTarget)}
        />
      </li>
      <li className="imageslide">
        <img
          alt="Photo of the NC State Belltower"
          src={photo18} loading="lazy"
          onClick={(event) => expandPhoto(photo18Full,  event.currentTarget)}
        />
      </li>
      <li className="imageslide">
        <img
          alt="squirrel in boston"
          src={photo1} loading="lazy"
          onClick={(event) => expandPhoto(photo1Full,  event.currentTarget)}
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

