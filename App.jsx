import { useEffect } from 'react';
import logo from './logo.svg';
import './App.css';
import Contact from './components/contact';
import About from './components/about';
import Home from './components/home';
import { BrowserRouter,Routes,Route } from "react-router-dom";


function App() {
   useEffect(() => {
    const h11 = document.getElementById("h11");
    if (h11) {
      h11.style.display = "none";
    }
  }, [])

  return (
   <>
<div id='h11'>Hello world</div>
   <div className='signup' id='Singup'>
  <div className="child1" id='child1'>
    <div className='allinput'>

    <div><input type="text"placeholder='Enter Your Name' id='Name'/></div>
      <div><input type="text"placeholder='Enter Your FatherName' id='FName'/></div>
        <div><input type="text"placeholder='Enter Your Email' id='Email'/></div>
        </div>
        <button onClick={ aq} className='btn1' id='submit'>Submit</button>


  </div>
   </div>
   
   <BrowserRouter>
       <Routes>
          <Route path="/home" element={<Home/>}/>
           <Route path="/about" element={<About/>}/>
           <Route path="/contact" element={<Contact/>}/>
       </Routes>
     </BrowserRouter>
   
   </>
  );
}
export default App;
function aq() {

  const Name = document.getElementById("Name").value;
  const FName = document.getElementById("FName").value;
  const Email = document.getElementById("Email").value;

  
  let users = JSON.parse(localStorage.getItem("users")) || [];

  
  const newUser = {
    id: Date.now(),  
    name: Name,
    fName: FName,
    email: Email
  };

  
  users.push(newUser);

  
  localStorage.setItem("users", JSON.stringify(users));

  

  
  if(Name === "" || FName === "" || Email === ""){
    alert("Please All filed")
  }
  else{
    alert("Successfully")

  }
document.getElementById("Name").value = "";
document.getElementById("FName").value = "";
document.getElementById("Email").value = "";
 const name = document.getElementById("Name")
 name.style.display='none'
 const fname = document.getElementById("FName")
 fname.style.display='none'
 const email = document.getElementById("Email")
 email.style.display='none'
 const submit = document.getElementById("submit")
 submit.style.display='none'
 const child1 = document.getElementById("child1")
 child1.style.display='none'

 const h11 = document.getElementById("h11");
 h11.style.display="block";

}