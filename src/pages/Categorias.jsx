import { useState } from "react";
import vehicles from "../data/vehicles";
import Navbar from "../components/Navbar";

const Categorias = () => {
    const categorias = [...new Set(vehicles.map(v => v.categoria))];
    const [selected, setSelected] = useState(null);

    const resumenCategoria = (cat) => {
        const lista = vehicles.filter(v => v.categoria === cat);
        const obtenidos = lista.filter(v => v.obtenido).length;
        const faltantes = lista.length - obtenidos;
        const porcentaje = Math.round((obtenidos / lista.length) * 100);
        return { lista, obtenidos, faltantes, porcentaje };
    };

    return (
        <div className="bg-dark text-light min-vh-100">
            <Navbar />   {/* Navbar visible */}
            <div className="container py-5">
                <h2 className="fw-bold text-warning text-center mb-4"> Categorías</h2>

                <div className="text-center mb-4">
                    {categorias.map(cat => (
                        <button
                            key={cat}
                            className={`btn btn-outline-info mx-2 ${selected === cat ? "active" : ""}`}
                            onClick={() => setSelected(cat)}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {selected && (() => {
                    const { lista, obtenidos, faltantes, porcentaje } = resumenCategoria(selected);
                    return (
                        <div className="card bg-secondary text-light p-3 mb-4">
                            <h4 className="fw-bold">{selected}</h4>
                            <p>Total: {lista.length}</p>
                            <p>Obtenidos: {obtenidos}</p>
                            <p>Faltantes: {faltantes}</p>
                            <div className="progress mb-3">
                                <div className="progress-bar bg-warning fw-bold" style={{ width: `${porcentaje}%` }}>
                                    {porcentaje}%
                                </div>
                            </div>
                            <div className="row">
                                {lista.map(car => (
                                    <div key={car.id} className="col-md-4 mb-4">
                                        <div className={`card h-100 shadow-lg ${car.obtenido ? "border-success" : "border-danger"} bg-dark text-light`}>
                                            <img src={car.imagen} alt={car.nombre} className="card-img-top" />
                                            <div className="card-body text-center">
                                                <h5 className="card-title fw-bold">{car.nombre}</h5>
                                                <p className="card-text">{car.año}</p>
                                                <span className={`badge ${car.obtenido ? "bg-success" : "bg-danger"}`}>
                                                    {car.obtenido ? "Obtenido ✅" : "Faltante ❌"}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    );
                })()}
            </div>
        </div>
    );
};

export default Categorias;
