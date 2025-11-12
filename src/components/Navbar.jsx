import { Link } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";

export const Navbar = () => {
  const {store, dispatch} =useGlobalReducer();
	return (
		<nav className="navbar navbar-light bg-light">
			<div className="container">
				<Link to="/">
					<span className="navbar-brand mb-0 h1">Lista de Agenda de {store.fname}  {store.lName}</span>
				</Link>
				<div className="ml-auto">
					<Link to="/Addnewcontact">
						<button className="btn btn-success">Agregar un nuevo contacto</button>
					</Link>
				</div>
			</div>
		</nav>
	);
};