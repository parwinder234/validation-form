function submit(){
    let name=document.getElementById('n').value;
    let email=document.getElementById('email').value;
    let contact=document.getElementById('c').value;
    let password=document.getElementById('pass').value;
    let renter=document.getElementById('repass').value;
    if(name==""||email==""||contact==""||password==""||renter=="")
    {
         alert("all fields are mendatory");
          return  false;
    }
     else if(contact.length<10||contact.length>10)
    {
           alert("number should be 10 digit");
         return  false;
    }
     else if(password!=renter)
    {
           alert("confirm password");
           return  false;
    }
    
    else{
        true;
    }
}