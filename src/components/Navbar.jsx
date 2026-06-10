import { Link, NavLink } from "react-router-dom";

const Navbar = () => {
    return (
        <nav className="navbar navbar-expand-lg navbar-dark hotwheels-navbar">
            <div className="container">
                <Link className="navbar-brand fw-bold text-light" to="/">🔥 Hot Wheels</Link>
                <div>
                    <NavLink className="nav-link d-inline text-light mx-2" to="/" end>
                        Inicio
                    </NavLink>
                    <NavLink className="nav-link d-inline text-light mx-2" to="/coleccion">
                        Mi Colección
                    </NavLink>
                    <NavLink className="nav-link d-inline text-light mx-2" to="/categorias">
                        Categorías
                    </NavLink>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
