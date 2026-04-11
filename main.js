function loginCheck(){
    var userVar = document.getElementById('usernameInput');
    var passVar = document.getElementById('passwordInput');

    switch (userVar.value == "ILoveMaamPasco"){ // switch states that username MUST = "ILoveMaamPasco"
        case true : 
            if (passVar.value == 12345){ // if returned true and password = 12345, then:
                window.alert("Welcome, ILoveMaamPasco!");
            }
            else if (passVar.value !== 12345){ // if returned true but passoword doesn't = 12345, then:
                window.alert("Wrong password!");
            }
            break;
        case false:
            if (passVar.value == 12345){
                window.alert("Wrong username!") // if returned true but password = 12345, then:
            }
            else if (passVar !== 12345){
                window.alert("Wrong username and password!") // if returned true and password doesn't = 12345, then:
            }
            break;
    }
    


}