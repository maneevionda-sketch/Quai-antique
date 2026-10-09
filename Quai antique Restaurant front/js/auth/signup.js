//Implémenter le JS de ma page
const InputNom = document.getElementById("NomInput");
const InputPrenom = document.getElementById("PrenomInput");
const InputMail = document.getElementById("EmailInput");
const InputPassword = document.getElementById("PasswordInput");
const InputValidationPassword = document.getElementById("ValidatePasswordInput");
const btnValidation = document.getElementById("btn-validation-inscription");

InputNom.addEventListener("keyup", validateForm);
InputPrenom.addEventListener("keyup", validateForm);
InputMail.addEventListener("keyup", validateForm);
InputPassword.addEventListener("keyup", validateForm);
InputValidationPassword.addEventListener("keyup", validateForm);

//Function permettant de valider tout le formulaire
function validateForm(){
  const nomOk = validateRequired(InputNom);
  const prenomOk = validateRequired(InputPrenom);
  const mailOk = validateMail(InputMail);
  const passwordOk = validatePassword(InputPassword);
  const passwordConfirmOk = validateConfirmationPassword(InputPassword, InputValidationPassword);

  if(nomOk && prenomOk && mailOk && passwordOk && passwordConfirmOk){
    btnValidation.disabled = false;
  } else {
    btnValidation.disabled = true;
  }
}

//Function permettant de valider tout le formulaire
function validateMail(input){
  //Définir mon regex
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const mailUser = input.value;
  if(mailUser.match(emailRegex)){
    input.classList.add("is-valid");
    input.classList.remove("is-invalid");
    return true;
  } else {
    input.classList.remove("is-valid");
    input.classList.add("is-invalid");
    return false;
  }
}

function validateRequired(input){
  if(input.value.trim() != ''){
    input.classList.add("is-valid");
    input.classList.remove("is-invalid");
    return true;
  } else {
    input.classList.remove("is-valid");
    input.classList.add("is-invalid");
    return false;
  }
}

function validatePassword(input){
  //Définir mon regex
  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/;
  if(input.value.match(passwordRegex)){
    input.classList.add("is-valid");
    input.classList.remove("is-invalid");
    return true;
  } else {
    input.classList.remove("is-valid");
    input.classList.add("is-invalid");
    return false;
  }
}

function validateConfirmationPassword(InputPwd, InputConfPwd){
  if(InputPwd.value == InputConfPwd.value && InputConfPwd.value != ''){
    InputConfPwd.classList.add("is-valid");
    InputConfPwd.classList.remove("is-invalid");
    return true;
  } else {
    InputConfPwd.classList.remove("is-valid");
    InputConfPwd.classList.add("is-invalid");
    return false;
  }
}