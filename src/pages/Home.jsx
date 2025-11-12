import { useEffect } from "react";
import rigoImageUrl from "../assets/img/rigo-baby.jpg";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";
import { view_list } from "../fecths/fecths.js";
import * as Icon from 'react-bootstrap-icons';
import { Link, useNavigate } from "react-router-dom";




export const Home = () => {
	const {store, dispatch} =useGlobalReducer();

	useEffect(() => {
		view_list(dispatch);
    },[])
	//console.log(store.contacts)

	const eliminirTarea = (id) => {
    fetch("https://playground.4geeks.com/contact/agendas/FranciscoPadrino/contacts/"+id,{
                method:"DELETE",
                headers:{'content-Type': 'application/json'},
            })
            .then(response => {
                if (response.ok){
                    console.log("Se ha eliminado la tarea"+ id);
					view_list(dispatch);
                }
            })
}



	return (
		<div className="text-center mt-5">
			<p>
				<img src={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSGQtAtdbBPPI7FzMStugUnyF_co4y2nif0NAL36W6a0I7tmfji2yfpASw&s"} />
			</p>
        <div className="container"> 
			<div className="row">
				<div className="col card">
					 <ul className="list-group list-group-flush">
							{store.contacts.map((item) => (
						     <li key={item.id} className="list-group-item">
								 <div className="card-body">
									<h5 className="card-title"> {item.name}</h5>
									<h5 className="card-title"> <Icon.Geo /> {item.address}</h5>
									<h5 className="card-title"> <Icon.Phone /> {item.phone}</h5>
									<h5 className="card-title"><Icon.Envelope />  {item.email}</h5>
									<Link to="/Addnewcontact">
									<button type="button" className="btn btn-primary">Editar</button>
									</Link>
									<button type="button"className="btn btn-danger"  onClick={() => {eliminirTarea(item.id)}}>Eliminar</button>
								</div>

							</li>
               				 ))}
            		</ul>
				</div>
				</div>
			</div>
		</div>
	);
}; 