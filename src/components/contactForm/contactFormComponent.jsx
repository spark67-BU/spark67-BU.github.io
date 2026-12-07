import {useState} from 'react'
const firstName = document.getElementById('FirstName');
const lastName = document.getElementById('LastName');
const emailInput = document.getElementById('EmailInput');
const subscribe = document.getElementById('SubscriptionToNewsletterConfirmation');
const packageSelection = document.getElementById('PackageTypes');
const submitButton = document.getElementById('submitForm');
const submissionMessage = document.getElementById('message');

const errorMessageName = document.getElementById('errorMessageName');
const erorMessageEmailInput = document.getElementById('erorMessageEmailInput');
const descriptionForPackageType = document.getElementById('descriptionForPackageType');
const erorMessageSubscribeNewsLetter = document.getElementById('erorMessageSubscribeNewsLetter');


export default function ContactFormComponent() {
const [name, setName] = useState("")
const [email, setEmail] = useState("")
const [reasonForContact, setReasonForContact] = useState("")
//Email regex
const regexEmail = /^[a-zA-Z0-9]+[@][a-zA-Z0-9]+[.][a-zA-Z0-9]+$/;

//regex for name 
const regexName = /^[a-zA-Z]{2,}$/;
  //both firstName and lastName have same exact name requirements, so they share nameValidation
// function nameValidation(nameString, field) {
//     const name = nameString.trim();
//     if(!regexName.test(name)) {
//         if(field === "firstname") {
//             errorMessageName.innerHTML = "Please enter a valid first name. Must have 2 or more characters."
//         }
//         else if(field === "lastname") {
//             errorMessageName.innerHTML = "Please enter a valid last name. Must have 2 or more characters."

//         }
//     } else {
//         //if name becomes valid again, remove error message
//         if(field === "firstname") {
//             errorMessageName.innerHTML = ""
//         }
//         else if(field === "lastname") {
//             errorMessageName.innerHTML = ""

//         }
//     }
//   }

//   function emailValidation(emailString) {
//     const email = emailString.trim();

//     //If you dont provide an email address, how will you even  be able to subscribe to a mailing list?
//     if( !regexEmail.test(email)) {


//         erorMessageEmailInput.innerHTML = "Please enter a valid email address."
//     } else {
//         erorMessageEmailInput.innerHTML = "";
//     }

//   }


    return(
        <main>
  <h1>Get In Touch With Me!</h1>
  <div id="formDiv" className="Form">
    <form id="ContactMeForm">
      <div className="InputSection">
        <label htmlFor="FirstName">Name</label>
        <input
          id="name"
          type="text"
          placeholder="FirstName LastName"
          required
        onChange={(e) => nameValidation(e.target.value, "firstname")}/>
        <p id="errorMessageName" className="errorMessage" />
      </div>

      <div className="InputSection">
        <label htmlFor="EmailInput">Email</label>
        <input
          id="email"
          type="text"
          placeholder="example@example.com"
          className="textInput"

          required
          
        onChange={(e) => emailValidation(e.target.value )}/>
        <p id="erorMessageEmailInput" className="errorMessage" />
      </div>
      <div className="InputSection">
        <label htmlFor="TextInput">Reason for Contacting Me</label>
        <br />
        <textarea
          id="TextInput"
          placeholder="I am contacting you because..."
        />
      </div>
      <div className="buttonSubmit">
        <button
          type="button"
          id="submitForm"
          className="submitButton"

          onClick={() => enableSubmitButton()}
        >
          Submit
        </button>
        <p id="erorMessageSubmitForm" />
      </div>
    </form>
  </div>
  <div className="fake-captcha">
    <p>Are you a real human?</p>
      <div id="data-box">


      </div>
      <div id="drop-zone">

      </div>

  </div>
  <div id="submitMessage" className="finalMessage" hidden />
</main>

    )
}