import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";

const Addnewcontact = () => {

    const {store, dispatch} =useGlobalReducer();

    const [name, setname] = useState("");
    const [Email, setEmail] = useState("");
    const [Phone , setPhone] = useState("");
    const [Address , setAddress] = useState("");
    const agregarname = (e) => {
        setname(e.target.value);
     }  
    //console.log(name);
    const agregarEmail = (e) => {
        setEmail(e.target.value);
     }  
    //console.log(Email);
    const agregarPhone = (e) => {
        setPhone(e.target.value);
     }   
    // console.log(Phone);
     const agregarAddress = (e) => {
        setAddress(e.target.value);

     } 
     //console.log(Address);


    // Falta hacer una funcion para actualizar contactoinf y luego ejecutar lista  

     const newcontact = {"name":name,"phone":Phone,"email":Email,"address":Address}
    
     const saveapp = async(e) => {
        try {
               
                //const task = {"name":"Marta","phone":"335416671","email":"Marta@GlobeAmericasFill.com","address":"roma"};
                const response = await fetch("https://playground.4geeks.com/contact/agendas/FranciscoPadrino/contacts",{
                        method:"POST",
                        headers:{'content-Type': 'application/json'},
                        body:JSON.stringify(newcontact)
                    })
                if (!response.ok) {
                    throw new Error("No se agrego el contacto ", response.status);
        
                }
                setname("");
                setEmail("");
                setPhone("");
                setAddress("");
            } catch (error) {
                console.log("Error",error);
             }
     } 



    return (
        <div className="container my-5">
            <div className="row">
                <div className="col">
                    <h1> Add a new contact</h1>
                   <div className="container"> 
                        <div className="mb-3">
                            <label htmlFor="exampleFormControlInput1" className="form-label">Full name</label>
                            <input type="text" className="form-control" id="exampleFormControlInput1" value={name} onChange={(e) => {agregarname(e)}} onKeyDown={(e) => {agregarname(e)}} placeholder="Full name"/>
                        </div>
                        <div className="mb-3">
                            <label htmlFor="exampleFormControlInput2" className="form-label">Email address</label>
                            <input type="email" className="form-control" id="exampleFormControlInput2" value={Email} onChange={(e) => {agregarEmail(e)}} onKeyDown={(e) => {agregarEmail(e)}} placeholder="Email address"/>
                        </div>
                        <div className="mb-3">
                            <label htmlFor="exampleFormControlInput3" className="form-label">Phone </label>
                            <input type="text" className="form-control" id="exampleFormControlInput3" value={Phone} onChange={(e) => {agregarPhone(e)}} onKeyDown={(e) => {agregarPhone(e)}} placeholder="Phone"/>
                        </div>
                        <div className="mb-3">
                            <label htmlFor="exampleFormControlInput3" className="form-label">Address </label>
                            <input type="text" className="form-control" id="exampleFormControlInput3" value={Address} onChange={(e) => {agregarAddress(e)}} onKeyDown={(e) => {agregarAddress(e)}} placeholder="Address"/>
                        </div>
                        <button type="button" className="btn btn-primary" onClick={(e) => {saveapp(e)}} >save</button>
                        <Link to="/">
                        <p className="link-underline-primary" >or get back to contacts</p>
                        </Link>
                   </div>
                </div>
            </div>
        </div>
    )
}
export default Addnewcontact