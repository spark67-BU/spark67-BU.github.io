

export default function ContactFormComponent() {
    return(
        <main>
  <h1>Get In Touch With Me!</h1>
  <div id="formDiv" className="Form">
    <form id="ContactMeForm">
      <div>
        <label htmlFor="FirstName">First Name</label>
        <input
          id="FirstName"
          type="text"
          placeholder="First Name"
          className="textInput"
          required=""
        />
        <p id="erorMessageFirstName" className="errorMessage" />
      </div>
      <div>
        <label htmlFor="LastName">Last Name</label>
        <input
          id="LastName"
          type="text"
          placeholder="Last Name"
          className="textInput"
          required=""
        />
        <p id="erorMessageLastName" className="errorMessage" />
      </div>
      <div>
        <label htmlFor="EmailInput">Email</label>
        <input
          id="EmailInput"
          type="text"
          placeholder="example@example.com"
          className="textInput"
          required=""
        />
        <p id="erorMessageEmailInput" className="errorMessage" />
      </div>
      <div>
        <label htmlFor="TextInput">Reason for Contacting Me</label>
        <br />
        <textarea
          id="TextInput"
          placeholder="I am contacting you because..."
          defaultValue={""}
        />
      </div>
      <div>
        <button
          type="button"
          id="submitForm"
          disabled=""
          className="submitButton"
        >
          Submit
        </button>
        <p id="erorMessageSubmitForm" />
      </div>
    </form>
  </div>
  <div id="submitMessage" className="finalMessage" hidden="" />
</main>

    )
}