import {useState} from 'react'

export default function ContactFormComponent() {
  var formHidden = false;

const [formData, setFormData] = useState({
    nameData: '',
    emailData: '',
    paragraphData: ''
});
const [errors, setErrors] = useState({
      nameData: '',
    emailData: '',
    paragraphData: ''
});

const [hidden, setHidden] = useState(false);
//Email regex
const regexEmail = /^[a-zA-Z0-9]+[@][a-zA-Z0-9]+[.][a-zA-Z0-9]+$/;

//regex for name 
const regexName = /^[a-zA-Z]{2,}$/;
const regexParagraph = /^[a-zA-Z0-9]{2,}$/;

  const emailValidation = (email) => {
    if( !regexEmail.test(email)) {
    return "Please enter a valid email address. format: example@example.com"
    }
    return null
  }
    const nameValidation = (name) => {

    if( !regexName.test(name)) {
      return "Please enter a name. Requires 2 or more characters"

    }
          return null;    

  }
  const paragraphValidation = (paragraph) => {

    if( !regexParagraph.test(paragraph)) {
      return "please put down a reason as to why you are contacting me."
    }
              return null;    
  }
  
  const handleChange = (event) => {
         const { name, value } = event.target;
         
         if(name === "nameData") {
                    const error = nameValidation(value);

          setFormData(prev => ({ ...prev, [name]: value }));
         setErrors(prev => ({ ...prev, [name]: error }));
         } else if(name ==="emailData") {
                    const error = emailValidation(value);

          setFormData(prev => ({ ...prev, [name]: value }));
         setErrors(prev => ({ ...prev, [name]: error }));
         } else if(name==="paragraphData") {
          const error = paragraphValidation(value);
          setFormData(prev => ({ ...prev, [name]: value }));
         setErrors(prev => ({ ...prev, [name]: error }));
         }

     };

     const handleSubmit = (event) => {
      event.preventDefault();
      let valid=true;
               Object.keys(formData).forEach(field => {
                         if(field === "nameData") {
                          const error = nameValidation(formData["nameData"]);
             if (error) {
                 setErrors(prev => ({ ...prev, [field]: error }));
                 valid = false;
             }
                         } else if(field === "emailData") {
                          const error = emailValidation(formData["emailData"]);
             if (error) {
                 setErrors(prev => ({ ...prev, [field]: error }));
                 valid = false;
             }
                         } else if(field === "paragraphData") {
                          const error = paragraphValidation(formData["paragraphData"]);
             if (error) {
                 setErrors(prev => ({ ...prev, [field]: error }));
                 valid = false;
             }
                         }

               });
               if(valid) {
                setHidden(true);
               }
     }

    return(
        <main>
  <h1>Get In Touch With Me!</h1>
  <div id="formDiv" className="Form"  hidden={hidden}>
    <form id="ContactMeForm" onSubmit={handleSubmit}>
      <div className="InputSection">
        <label htmlFor="FirstName">Name</label>
        <input
          id="name"
          type="text"
          placeholder="FirstName LastName"
          required
          name="nameData"
          value={formData.nameData}
        onChange={handleChange}/>
        <p id="errorMessageName" className="errorMessage" >{errors.nameData}</p>

      </div>

      <div className="InputSection">
        <label htmlFor="EmailInput">Email</label>
        <input
          id="email"
          type="email"
          placeholder="example@example.com"
          className="textInput"
          value={formData.emailData}
          name="emailData"
          required
          
        onChange={handleChange}/>
        <p id="erorMessageEmailInput" className="errorMessage" > {errors.emailData}</p>
      </div>
      <div className="InputSection">
        <label htmlFor="TextInput">Reason for Contacting Me</label>
        <br />
        <textarea
          id="TextInput"
          placeholder="I am contacting you because..."
          value={formData.paragraphData}
          type="paragraphInput"
          name="paragraphData"
        onChange={handleChange}/>
        <p id="erorMessageParagraphInput" className="errorMessage" > {errors.paragraphData}</p>

      </div>
      <div className="buttonSubmit">
        <button
          type="button"
          id="submitForm"
          className="submitButton"
           onClick={handleSubmit}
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
  <h2 id="submitMessage" className="finalMessage" hidden = {!hidden}>{`Thank you ${formData["nameData"]} for reaching out to me. I will be looking out for an email from ${formData["emailData"]} with the content ${formData["paragraphData"]}. Please wait for a reply from SeanPark.Contact@pm.me`}</h2> 
</main>

    )
}