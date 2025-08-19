document.addEventListener('DOMContentLoaded', function () {

    //validacija forme


    //regularni izrazi
    let imePrezReg = /^[A-ZČĆŽŠĐ][a-zčćžšđ]+(?:[-\s][A-ZČĆŽŠĐ][a-zčćžšđ]+)*$|^[А-ЯČЋЖШЂ][а-ячћжшђ]+(?:[-\s][А-ЯЧЋЖШЂ][а-ячћжшђ]+)*$/
    let emailReg = /^[a-zA-Z0-9._%+-]+@(gmail\.com|outlook\.com|hotmail\.com)$/
    let passwordReg = /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_\-+=<>?{}[\]~]).{7,}$/
    let brojTelefonaReg = /^(?:\+?\d{1,3}[-.\s]?)?\d{6,10}$/

    //elementi
    let name = document.getElementById("name");
    name.classList.add("wrongInput");

    let lastName = document.getElementById("lastName");
    lastName.classList.add("wrongInput");

    let email = document.getElementById("email");
    email.classList.add("wrongInput");

    let password = document.getElementById("password");
    password.classList.add("wrongInput");

    let brojTelefona = document.getElementById("brojTelefona");
    brojTelefona.classList.add("wrongInput");

    let pol = document.getElementsByName('pol');

    let uslovi = document.getElementById("uslovi");




    //funkcije
    function vizuelnaValidacija() {
        name.addEventListener('blur', function() {
            if(imePrezReg.test(name.value)){
                name.classList.remove('wrongInput');
                name.classList.add('goodInput');
                
            } 
            else {
                name.classList.remove('goodInput');
                name.classList.add('wrongInput');

            }
        });

        lastName.addEventListener('blur', function() {
            if(imePrezReg.test(lastName.value)){
                lastName.classList.remove('wrongInput');
                lastName.classList.add('goodInput');
            } 
            else {
                lastName.classList.remove('goodInput');
                lastName.classList.add('wrongInput');

            }
        });

        email.addEventListener('blur', function() {
            if(emailReg.test(email.value)){
                email.classList.remove('wrongInput');
                email.classList.add('goodInput');


            } 
            else {
                email.classList.remove('goodInput');
                email.classList.add('wrongInput');

            }
        });

        let passwordInfo = document.getElementById('passwordInfo')
        passwordInfo.style.display = "none";

        password.addEventListener('focus',function(){
            passwordInfo.style.display = "block";
        })

        password.addEventListener('blur', function() {
            if(passwordReg.test(password.value)){
                password.classList.remove('wrongInput');
                password.classList.add('goodInput');
                passwordInfo.style.display = "none";
            } 
            else {
                password.classList.remove('goodInput');
                password.classList.add('wrongInput');
                passwordInfo.style.display = "none";
            }
        });

        brojTelefona.addEventListener('blur', function() {
            if(brojTelefonaReg.test(brojTelefona.value)){
                brojTelefona.classList.remove('wrongInput');
                brojTelefona.classList.add('goodInput');

                poruka.classList.add('ptag')
            } 
            else {
                brojTelefona.classList.remove('goodInput');
                brojTelefona.classList.add('wrongInput');

                poruka.classList.remove('ptag');
                poruka.classList.add('badPoruka')
            }
        });
    }

    function tehnickaValidacija() {
        let valid = true;

        if(!imePrezReg.test(name.value)){
            name.classList.add('wrongInput');
            valid = false;
        }
        if(!imePrezReg.test(lastName.value)){
            lastName.classList.add('wrongInput');
            valid = false;
        }
        if(!emailReg.test(email.value)){
            email.classList.add('wrongInput');
            valid = false;
        }
        if(!passwordReg.test(password.value)){
            password.classList.add('wrongInput');
            valid = false;
        }
        if(!brojTelefonaReg.test(brojTelefona.value)){
            brojTelefona.classList.add('wrongInput');
            valid = false;
        }

        let polSelected = false;
        for(let i = 0; i < pol.length; i++){
            if(pol[i].checked){
                polSelected = true;
                break;
            }
        }
        if(!polSelected){
            valid = false;
        }

        let usloviCheck = false
        if(uslovi.checked){
            usloviCheck = true;
        }
        if(!usloviCheck){
            valid =false;
        }

        return valid;
    }

    vizuelnaValidacija();

    let registracija = document.getElementById('registracija');
    registracija.addEventListener('click', function(e) {
        e.preventDefault();
        let rezultatRegistracije = document.getElementById("rezultatRegistracije");
        if(tehnickaValidacija()){

            const sada = new Date();
            const dan = sada.getDay(); 

            rezultatRegistracije.classList.remove('ptag');
            rezultatRegistracije.classList.remove('badP');
            rezultatRegistracije.classList.add('goodP');

            if (dan >= 1 && dan <= 5) { 
                rezultatRegistracije.textContent = "Successful registration"
            } 
            else { 
                rezultatRegistracije.textContent = "Successful registration, but the form will be processed from Monday"
            }
        } 
        else {
            rezultatRegistracije.classList.remove('ptag');
            rezultatRegistracije.classList.remove('goodP');
            rezultatRegistracije.classList.add('badP');
            rezultatRegistracije.textContent = "Registration failed"
            
        }
    });

});







