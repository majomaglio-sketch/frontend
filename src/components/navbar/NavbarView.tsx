import React, { useEffect } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom';

import "./Navbar.scss";

interface NavbarProps {
    account: any;
    onLogout: any;
}

export const NavbarView = (props: NavbarProps) => {
    const location = useLocation();
    const navigate = useNavigate();

    const logout = () => {
        props.onLogout();
        navigate("/index", { replace: true });
    }

    useEffect(() => {
        switch(location.pathname){
            case "/play":
                document.title = "Hotel | HabbiPlus";
                return;

            case "/articles":
                document.title = "Noticias | HabbiPlus";
                return;

            case "/community":
                document.title = "Comunidad | HabbiPlus";
                return;

            case "/settings":
                document.title = "Ajustes | HabbiPlus";
                return;
                
            case "/shop":
                document.title = "Tienda | HabbiPlus";
                return;

            case "/dashboard":
                document.title = "Lobby | HabbiPlus";
                return;
        }

        if(location.pathname.includes("/staff")) document.title = "Equipo | HabbiPlus";
    }, [location])

    return (
        <div className='animate__animated animate__fadeInDown'>
            <nav className="navbar navbar-expand-lg navbar-dark navbar-HabbiPlus">
                <div className="container">
                    <a className="navbar-brand" href="#">
                        <img src={'https://habbofont.net/font/habbo_new_big/habbiplus.gif'} className="img-fluid navbar-logo" />
                    </a>
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse" id="navbarNav">
                        <ul className="navbar-nav ms-auto">
                            <li className="nav-item">
                                <Link to="/" className='no-deco'>
                                    <a className={`nav-link text-center ${location.pathname === "/" || location.pathname === "/dashboard" && 'active'}`} href="#">
                                        <img src={require("../../assets/images/icons/index.png")} />
                                        <div className='navbar-section-title'>Inicio</div>
                                    </a>
                                </Link>
                            </li>
                            <li className="nav-item">
                                <Link to="/articles" className='no-deco'>
                                    <a className={`nav-link text-center ${location.pathname === "/articles" && 'active'}`} href="#">
                                        <img src={require("../../assets/images/icons/articles.png")} />
                                        <div className='navbar-section-title'>Noticias</div>
                                    </a>
                                </Link>
                            </li>
                            <li className="nav-item">
                                <Link to="/shop" className='no-deco'>
                                    <a className={`nav-link text-center ${location.pathname === "/shop" && 'active'}`} href="#">
                                        <img src={require("../../assets/images/icons/shop.png")} />
                                        <div className='navbar-section-title'>Tienda</div>
                                    </a>
                                </Link>
                            </li>
                            <li className="nav-item">
                                <Link to="/community" className='no-deco'>
                                    <a className={`nav-link text-center ${location.pathname === "/community" && 'active'}`} href="#">
                                        <img src={require("../../assets/images/icons/community.png")} />
                                        <div className='navbar-section-title'>Comunidad</div>
                                    </a>
                                </Link>
                            </li>
                            <li className="nav-item">
                                <Link to="/staff/staff" className='no-deco'>
                                    <a className={`nav-link text-center ${location.pathname === "/staff" && 'active'}`} href="#">
                                        <img src={require("../../assets/images/icons/staff.png")} />
                                        <div className='navbar-section-title'>Staff</div>
                                    </a>
                                </Link>
                            </li>
                            <li>
                                <div className='mt-1'>
                                    {props.account !== null ? (
                                        <>
                                            <Link to="/play" className='no-deco'>
                                                <button className='btn btn-sm btn-met-dark w-100'>
                                                    <i className="fas fa-gamepad-alt"></i> Entrar al hotel
                                                </button>
                                            </Link>
                                            <br />
                                            <button onClick={() => logout()} className='btn btn-sm btn-met-dark w-100 mt-1'>
                                                <i className="fas fa-sign-out-alt"></i> Cerrar sesión
                                            </button>
                                        </>
                                    ) : (
                                        <>
                                            <button data-bs-toggle="modal" data-bs-target="#loginModal" className='btn btn-sm btn-met-dark w-100'>
                                                <i className="fas fa-sign-in"></i> Iniciar sesión
                                            </button>
                                            <br />
                                            <button data-bs-toggle="modal" data-bs-target="#registerModal" className='btn btn-sm btn-met-dark w-100 mt-1'>
                                                <i className="fas fa-user-plus"></i> Regístrate
                                            </button>
                                        </>
                                    )}
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>
            </nav>
        </div>
    )
}
