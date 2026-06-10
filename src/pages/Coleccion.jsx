import { useState } from "react";
import vehiclesData from "../data/vehicles";
import Navbar from "../components/Navbar";

const Coleccion = () => {
    const [vehicles, setVehicles] = useState(vehiclesData);
    const [filter, setFilter] = useState("todos");

    const toggleObtenido = (id) => {
        setVehicles(vehicles.map(v =>
            v.id === id ? { ...v, obtenido: !v.obtenido } : v
        ));
    };

    const toggleFavorito = (id) => {
        setVehicles(vehicles.map(v =>
            v.id === id ? { ...v, favorito: !v.favorito } : v
        ));
    };

    const filteredVehicles = vehicles.filter(v => {
        if (filter === "obtenidos") return v.obtenido;
        if (filter === "faltantes") return !v.obtenido;
        return true;
    });

    return (
        <div className="bg-dark text-light min-vh-100">
            <Navbar />   {/* Navbar visible */}
            <div className="container py-5">
                <h2 className="fw-bold text-warning text-center mb-4">🚗 Mi Colección</h2>

                {/* Filtros */}
                <div className="text-center mb-4">
                    <button className="btn btn-outline-light mx-2" onClick={() => setFilter("todos")}>Todos</button>
                    <button className="btn btn-outline-success mx-2" onClick={() => setFilter("obtenidos")}>Obtenidos</button>
                    <button className="btn btn-outline-danger mx-2" onClick={() => setFilter("faltantes")}>Faltantes</button>
                </div>

                {/* Tarjetas */}
                <div className="row">
                    {filteredVehicles.map(car => (
                        <div key={car.id} className="col-md-4 mb-4">
                            <div className="card bg-dark text-light shadow-lg h-100 border border-warning">
                                <img src={car.imagen} alt={car.nombre} className="card-img-top" />
                                <div className="card-body text-center">
                                    <h5 className="card-title fw-bold">{car.nombre}</h5>
                                    <p className="card-text">{car.categoria} - {car.año}</p>
                                    <button
                                        className={`btn ${car.obtenido ? "btn-success" : "btn-danger"} mx-2`}
                                        onClick={() => toggleObtenido(car.id)}
                                    >
                                        {car.obtenido ? "Obtenido ✅" : "Faltante ❌"}
                                    </button>
                                    <button
                                        className={`btn ${car.favorito ? "btn-warning" : "btn-outline-warning"} mx-2`}
                                        onClick={() => toggleFavorito(car.id)}
                                    >
                                        <i className="fa fa-star"></i> {car.favorito ? "Favorito" : "Marcar"}
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Coleccion;
