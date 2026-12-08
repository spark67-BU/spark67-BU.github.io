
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

import photo1Full from "../../assets/photoGalleryFolder/fullImage/1.webp";
import photo2Full from "../../assets/photoGalleryFolder/fullImage/2.webp";
import photo3Full from "../../assets/photoGalleryFolder/fullImage/3.webp";
import photo4Full from "../../assets/photoGalleryFolder/fullImage/4.webp";
import photo5Full from "../../assets/photoGalleryFolder/fullImage/5.webp";
import photo6Full from "../../assets/photoGalleryFolder/fullImage/6.webp";
import photo7Full from "../../assets/photoGalleryFolder/fullImage/7.webp";
import photo8Full from "../../assets/photoGalleryFolder/fullImage/8.webp";
import photo10Full from "../../assets/photoGalleryFolder/fullImage/10.webp";
import photo11Full from "../../assets/photoGalleryFolder/fullImage/11.webp";
import photo12Full from "../../assets/photoGalleryFolder/fullImage/12.webp";
import photo14Full from "../../assets/photoGalleryFolder/fullImage/14.webp";
import photo15Full from "../../assets/photoGalleryFolder/fullImage/15.webp";
import photo17Full from "../../assets/photoGalleryFolder/fullImage/17.webp";
import photo18Full from "../../assets/photoGalleryFolder/fullImage/18.webp";

export default function PhotoGallery() {

  function expandPhoto(image, currentTarget) {
    const expandedImage = document.getElementById("imageFocus");
    expandedImage.src = image;

    expandedImage.alt = currentTarget.alt;
    const imageDescription = document.getElementById("imageDescription");
    imageDescription.innerHTML = currentTarget.alt;

  }
  return (
    <main>
      <h1>Welcome to my Photo Gallery</h1>
      <h2>
        Occasionally, I take photos at places I visit! And rarely I will edit them.
        Click any inside the carousel to see the larger image:
      </h2>
      <div id="photoCarouselContainer">

        <ul id="photoCarouselPreview">
          <li className="imageslide">
            <img
              alt="A landscape photo of three wolf statues at NC State during the fall"
              src={photo2} loading="lazy"
              onClick={(event) => expandPhoto(photo2Full, event.currentTarget)}
            />
          </li>
          <li className="imageslide">
            <img
              alt="A close up photo of a wolf statue during the winter at NC State"
              src={photo3} loading="lazy"
              onClick={(event) => expandPhoto(photo3Full, event.currentTarget)}
            />
          </li>
          <li className="imageslide">
            <img
              alt="A zoomed out photo of a wolf statue during the winter at NC State"
              src={photo4} loading="lazy"
              onClick={(event) => expandPhoto(photo4Full, event.currentTarget)}
            />
          </li>
          <li className="imageslide">
            <img
              alt="A photo of a wolf statue looking directly towards the camera during the winter at NC State"
              src={photo5} loading="lazy"
              onClick={(event) => expandPhoto(photo5Full, event.currentTarget)}
            />
          </li>
          <li className="imageslide">
            <img
              alt="A photo of a wolf statue during the winter at NC State"
              src={photo6} loading="lazy"
              onClick={(event) => expandPhoto(photo6Full, event.currentTarget)}
            />
          </li>
          <li className="imageslide">
            <img
              alt="A landscape photo of three wolf statues during winter at NC State with students playing in the snow"
              src={photo7} loading="lazy"
              onClick={(event) => expandPhoto(photo7Full, event.currentTarget)}
            />
          </li>
          <li className="imageslide">
            <img
              alt="A landscape photo of three wolf statues during winter at NC State"
              src={photo8} loading="lazy"
              onClick={(event) => expandPhoto(photo8Full, event.currentTarget)}
            />
          </li>
          <li className="imageslide">
            <img
              alt="An image of a lime bike on a bridge during the winter at NC State"
              src={photo10} loading="lazy"
              onClick={(event) => expandPhoto(photo10Full, event.currentTarget)}
            />
          </li>
          <li className="imageslide">
            <img
              alt="A squirrel on a branch eating an acorn"
              src={photo11} loading="lazy"
              onClick={(event) => expandPhoto(photo11Full, event.currentTarget)}
            />
          </li>
          <li className="imageslide">
            <img
              alt="A pidgeon in the middle of eating a fry"
              src={photo12} loading="lazy"
              onClick={(event) => expandPhoto(photo12Full, event.currentTarget)}
            />
          </li>
          <li className="imageslide">
            <img
              alt="A landscape photo of the Talley Student Union at dusk"
              src={photo14} loading="lazy"
              onClick={(event) => expandPhoto(photo14Full, event.currentTarget)}
            />
          </li>
          <li className="imageslide">
            <img
              alt="A portrait photo of the Talley Student Union  at dusk"
              src={photo15} loading="lazy"
              onClick={(event) => expandPhoto(photo15Full, event.currentTarget)}
            />
          </li>
          <li className="imageslide">
            <img
              alt="A portrait photo of the NC State Belltower"
              src={photo17} loading="lazy"
              onClick={(event) => expandPhoto(photo17Full, event.currentTarget)}
            />
          </li>
          <li className="imageslide">
            <img
              alt="A edited portrait photo of the NC State Belltower"
              src={photo18} loading="lazy"
              onClick={(event) => expandPhoto(photo18Full, event.currentTarget)}
            />
          </li>
          <li className="imageslide">
            <img
              alt="A photo of a squirrel in boston"
              src={photo1} loading="lazy"
              onClick={(event) => expandPhoto(photo1Full, event.currentTarget)}
            />
          </li>
        </ul>
        <div id="fullImageContainer">
          <img id="imageFocus" src="" alt="this is an empty image object that will populate with a selected image from the image carousel." />
          <p id="imageDescription" />
        </div>
      </div>
    </main>


  )
}

