const patientList = document.getElementById("patientList");
const message = document.getElementById("message");

async function loadPatient(){
patientList.textContent = "";
message.textContent = "";

const response = await apiGet("/admin/patients");
if(response == null){
    return;
}

if(!response.ok){
    message.textContent  = "Intenal Server Error";
    return;
}
const patients = await response.json();
console.log(patients);
patients.forEach(function(patient){
   const li =  document.createElement("li");
    const span =  document.createElement("span");
    span.textContent = patient.name + "   -   " + patient.email + "   -   " + patient.age + "   -   " + patient.phone;
    li.appendChild(span);
    patientList.appendChild(li);
})

}

loadPatient();