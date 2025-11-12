import { initialStore1 } from "../store1.js";
const urlBaseb = "https://playground.4geeks.com/contact/agendas/FranciscoPadrino"

export const view_list = async(dispatch) => {
     try {
        const response = await fetch("https://playground.4geeks.com/contact/agendas/FranciscoPadrino")
        if (!response.ok) {
            throw new Error("No se obtener los comntactos", response.status);

        }
        const data = await response.json()
        //console.log(data.contacts);
        dispatch({
            type:"view_list",
           payload:data.contacts
        })
        
        return data;
     } catch (error) {
        console.log("Error",error);
     }
}

// Agregar lista de contacto
export const add_list = async() =>{
    try {
        console.log(initialStore1().contactInfo);
        //const task = {"name":"Marta","phone":"335416671","email":"Marta@GlobeAmericasFill.com","address":"roma"};
        const response = await fetch("https://playground.4geeks.com/contact/agendas/FranciscoPadrino/contacts",{
                method:"POST",
                headers:{'content-Type': 'application/json'},
                body:JSON.stringify(initialStore1().contactInfo)
            })
        if (!response.ok) {
            throw new Error("No se agrego el contacto ", response.status);

        }
    } catch (error) {
        console.log("Error",error);
     }
}


