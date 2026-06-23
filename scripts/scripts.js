let myarray = [];
function checkinput(){
    let age = document.getElementById("age").value;
    let firstName = document.getElementById("firstName").value;
    let message = document.getElementById("message");
    let listelement = document.getElementById("arraylist");
    let worth = listelement.value; 

    if(firstName == "admin"){
        message.innerHTML = "Du darfst gratis rein. ";
        message.style.display = "block";
    }else if(age == "" || firstName == ""){
        message.innerHTML = "Bitte füllen Sie beide angaben aus !!";
        message.style.display = "block";
    }else if(age != "" && age < 18){
        message.innerHTML = "Du bist zu jung!";
        message.style.display = "block";
    }else if(age >= 18 && firstName != ""){
        message.innerHTML = "Du darfst rein aber du zahlst 10€!";
        message.style.display = "block";
        
        myarray.push(age + ' ' + firstName); 
        listelement.value = "";
        renderlist();
        
        function renderlist() {
            listelement.innerHTML = "";
            myarray.forEach(function(element) {
                let li = document.createElement("li");
                li.textContent = element;
                listelement.appendChild(li);
            });
        }
    }

};