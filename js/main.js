document.addEventListener('DOMContentLoaded', () => {

    function isEmailValid(tentative) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (tentative === "") {
            return "empty";
        }
        if (!emailRegex.test(tentative)) {
            return "invalid";
        }

        return null;
    }

    /* function isPwdValid(tentative) {
        const numRegex = /[0-9]/;
        const upperCaseRegex = /[A-Z]/
        const lowerCaseRegex = /[a-z]/;
        const specialCharRegex = /[$&+,:;=?@#|'<>.^*()%!-]/;

        let isPwdLong = false;
        const hasNumber = numRegex.test(tentative);
        const hasUpperCase = upperCaseRegex.test(tentative);
        const hasLowerCase = lowerCaseRegex.test(tentative);
        const hasSpecialChar = specialCharRegex.test(tentative);

        if (tentative.length > 8) {
            isPwdLong = true;
        }

        return {
            isPwdLong,
            hasNumber,
            hasUpperCase,
            hasLowerCase,
            hasSpecialChar
        };
    } */

    function formDisplay(emailTentative) {
        const emailErrorLabel = document.querySelector('label[for="email"]').querySelector('.form-error-label');
        /* const passwordErrorLabel = document.querySelector('label[for="password"]').querySelector('.form-error-label'); */
        const emailErrorInput = document.querySelector('input[name="email-address"]');
        /* const passwordErrorInput = document.querySelector('input[name="password"]'); */

        /* Email Validation Display */
        if (emailTentative) {
            if (emailTentative === "empty") {
                emailErrorLabel.textContent = "The email field is empty!";
                emailErrorLabel.classList.remove('hidden');
                emailErrorInput.classList.add('input-error');

            } else if (emailTentative === "invalid") {
                emailErrorLabel.textContent = "The email isn't valid!";
                emailErrorLabel.classList.remove('hidden');
                emailErrorInput.classList.add('input-error');
            }
        } else {
            emailErrorLabel.classList.add('hidden');
            emailErrorInput.classList.remove('input-error');
        }

        /* Password Validation Display */
       /*  let pwdErrorsArray = [];

        if(!pwdTentative.isPwdLong){
            pwdErrorsArray.push("Password must be at least 8 characters long.");
        }
        if(!pwdTentative.hasNumber){
            pwdErrorsArray.push("Password must contain at least one number.");
        }
        if(!pwdTentative.hasUpperCase){
            pwdErrorsArray.push("Password must contain at least one uppercase letter.")
        }
        if(!pwdTentative.hasLowerCase){
            pwdErrorsArray.push("Password must contain at least one lowercase letter.")
        }
        if(!pwdTentative.hasSpecialChar){
            pwdErrorsArray.push("Password must contain at least one special character.")
        }
        if(pwdErrorsArray.length > 0){
            passwordErrorLabel.textContent = pwdErrorsArray.join('</br>');
            passwordErrorLabel.classList.remove('hidden');
            passwordErrorInput.classList.add('input-error');
        } else {
            passwordErrorLabel.classList.add('hidden');
            passwordErrorInput.classList.remove('input-error');
        } */

        /* Returned States */

        if(emailTentative === null){
            return true;
        } else {
            return false;
        }

        /* if(pwdErrorsArray.length === 0 && emailTentative === null){
            return true;
        } else {
            return false;
        } */
    }

    const form = document.querySelector('#form')
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const data = Object.fromEntries(formData);

        const email = data['email-address'];

        if(formDisplay(isEmailValid(email))){
            function fadingAnimationTransition(){
                document.querySelector('.form-fill').classList.add('hidden');
                document.querySelector('.form-success').classList.add('fade-in');
                document.querySelector('.form-success').classList.remove('hidden');
                
            }
            document.querySelector('.form-fill').classList.add('fade-out');
            setTimeout(fadingAnimationTransition, 700);
        }
    })
});