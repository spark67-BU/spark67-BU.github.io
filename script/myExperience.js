const relevantCourseBtn = document.getElementById("relevantCoures");
const plannedCourseBtn = document.getElementById("plannedCourses");
const educationDetailsNCSU = document.getElementById("educationDetailsNCSU");
const educationDetailsBU = document.getElementById("educationDetailsBU");
const GraduateEducation = document.getElementById("GraduateEducation");
const UndergraduateEducation = document.getElementById("UndergraduateEducation");
relevantCourseBtn.addEventListener("click", () =>{
    educationDetailsNCSU.hidden = !educationDetailsNCSU.hidden;
    if(educationDetailsBU.hidden == false) {
        educationDetailsBU.hidden = true;
        GraduateEducation.style.borderColor="black";
        GraduateEducation.style.borderWidth = educationDetailsBU.hidden ? "" : "thick";

    }

    educationDetailsNCSU.style.borderColor= "red";
    UndergraduateEducation.style.borderColor= educationDetailsNCSU.hidden ? "" : "red";
    UndergraduateEducation.style.borderWidth = educationDetailsNCSU.hidden ? "" : "thick";

});

plannedCourseBtn.addEventListener("click", () =>{
    educationDetailsBU.hidden = !educationDetailsBU.hidden;
    if(educationDetailsNCSU.hidden == false) {
        educationDetailsNCSU.hidden = true;
        UndergraduateEducation.style.borderColor="black";
        UndergraduateEducation.style.borderWidth = educationDetailsNCSU.hidden ? "" : "thick";

    }
    
        GraduateEducation.style.borderColor= educationDetailsBU.hidden ? "" : "red";

                GraduateEducation.style.borderWidth = educationDetailsBU.hidden ? "" : "thick";

    educationDetailsBU.style.borderColor= "red";
});

