import vehicles from "../data/vehicles";
import Navbar from "../components/Navbar";

const Home = () => {
    const total = vehicles.length;
    const obtenidos = vehicles.filter(v => v.obtenido).length;
    const faltantes = total - obtenidos;
    const porcentaje = total > 0 ? Math.round((obtenidos / total) * 100) : 0;
    const categorias = [...new Set(vehicles.map(v => v.categoria))];

    return (
        <div className="bg-dark text-light min-vh-100">
            {/* Navbar */}
            <nav className="navbar navbar-expand-lg navbar-dark bg-gradient">
                <div className="container">
                    <a className="navbar-brand fw-bold text-light" href="/">🔥 Hot Wheels</a>
                    <div>
                        <a className="nav-link d-inline text-light mx-2" href="/">Inicio</a>
                        <a className="nav-link d-inline text-light mx-2" href="/coleccion">Mi Colección</a>
                        <a className="nav-link d-inline text-light mx-2" href="/categorias">Categorías</a>
                    </div>
                </div>
            </nav>
            <header className="hero-banner d-flex align-items-center justify-content-center text-center text-light">
                <div className="bg-dark bg-opacity-50 p-4 rounded">
                    <h1 className="fw-bold display-3">🔥 Hot Wheels Collection</h1>
                    <p className="lead">Administra y organiza tu colección personal</p>
                    <a href="/coleccion" className="btn btn-warning fw-bold mt-3">Explora tu colección</a>
                </div>
            </header>
            <section className="container py-5">
                <h2 className="fw-bold text-danger mb-4 text-center"> Resumen de la Colección</h2>
                <div className="row text-center">

                    <div className="col-md-3 col-6 mb-3">
                        <div className="card bg-warning text-dark shadow-lg h-100 resumen-card"
                            onClick={() => navigate("/coleccion")}
                            style={{ cursor: "pointer" }}>
                            <div className="card-body">
                                <i className="fa fa-car fa-3x mb-3"></i>
                                <h5>Total</h5>
                                <p className="fw-bold fs-4">{total}</p>
                            </div>
                        </div>
                    </div>


                    <div className="col-md-3 col-6 mb-3">
                        <div className="card bg-success text-light shadow-lg h-100 resumen-card"
                            onClick={() => navigate("/coleccion?filter=obtenidos")}
                            style={{ cursor: "pointer" }}>
                            <div className="card-body">
                                <i className="fa fa-check fa-3x mb-3"></i>
                                <h5>Obtenidos</h5>
                                <p className="fw-bold fs-4">{obtenidos}</p>
                                <div className="progress mt-2">
                                    <div className="progress-bar bg-light text-dark fw-bold"
                                        style={{ width: `${(obtenidos / total) * 100}%` }}>
                                        {Math.round((obtenidos / total) * 100)}%
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>


                    <div className="col-md-3 col-6 mb-3">
                        <div className="card bg-danger text-light shadow-lg h-100 resumen-card"
                            onClick={() => navigate("/coleccion?filter=faltantes")}
                            style={{ cursor: "pointer" }}>
                            <div className="card-body">
                                <i className="fa fa-times fa-3x mb-3"></i>
                                <h5>Faltantes</h5>
                                <p className="fw-bold fs-4">{faltantes}</p>
                                <div className="progress mt-2">
                                    <div className="progress-bar bg-light text-dark fw-bold"
                                        style={{ width: `${(faltantes / total) * 100}%` }}>
                                        {Math.round((faltantes / total) * 100)}%
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>


                    <div className="col-md-3 col-6 mb-3">
                        <div className="card bg-info text-light shadow-lg h-100 resumen-card"
                            onClick={() => navigate("/categorias")}
                            style={{ cursor: "pointer" }}>
                            <div className="card-body">
                                <i className="fa fa-list fa-3x mb-3"></i>
                                <h5>Categorías</h5>
                                <p className="fw-bold fs-4">{categorias.length}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>




            <section className="container py-5">
                <h2 className="fw-bold text-warning mb-4 text-center"> Vehículos Destacados</h2>
                <div className="row">
                    <div className="col-md-4 mb-4">
                        <div className="card bg-dark text-light shadow-lg h-100 border border-warning vehicle-card">
                            <img src="/image.png" alt="Mustang GT" className="card-img-top" />
                            <div className="card-body text-center">
                                <h5 className="card-title fw-bold">Mustang GT</h5>
                                <p className="card-text">Muscle Cars - 2020</p>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-4 mb-4">
                        <div className="card bg-dark text-light shadow-lg h-100 border border-warning vehicle-card">
                            <img src="/descarga.jpg" alt="Jeep Wrangler" className="card-img-top" />
                            <div className="card-body text-center">
                                <h5 className="card-title fw-bold">Jeep Wrangler</h5>
                                <p className="card-text">Todoterreno - 2019</p>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-4 mb-4">
                        <div className="card bg-dark text-light shadow-lg h-100 border border-warning vehicle-card">
                            <img src="/descarga1.jpg" alt="Ferrari F40" className="card-img-top" />
                            <div className="card-body text-center">
                                <h5 className="card-title fw-bold">Ferrari F40</h5>
                                <p className="card-text">Deportivos - 1995</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        
    
    {/* Resumen global */ }
    <div className="container text-center my-5">
        <h2 className="fw-bold text-warning mb-3"> Resumen Global</h2>
        <p>Total de vehículos: {total}</p>
        <p>Obtenidos: {obtenidos}</p>
        <p>Faltantes: {faltantes}</p>

        {/* Gráfico circular */}
        <div className="progress-circle mx-auto" style={{ width: "150px", height: "150px" }}>
            <svg viewBox="0 0 36 36" className="circular-chart orange">
                <path className="circle-bg"
                    d="M18 2.0845
                    a 15.9155 15.9155 0 0 1 0 31.831
                    a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                <path className="circle"
                    strokeDasharray={`${porcentaje}, 100`}
                    d="M18 2.0845
                    a 15.9155 15.9155 0 0 1 0 31.831
                    a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                <text x="18" y="20.35" className="percentage">{porcentaje}%</text>
            </svg>
            </div>
        </div>
    </div>
    );
};

export default Home;
