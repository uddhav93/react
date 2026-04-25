import React from 'react'
import logo from './images/logo.png'
function navbar() {
    return (
        <>
            <nav className="navbar navbar-expand-lg bg-body-tertiary">
                <div className="container-fluid">
                    <a className="navbar-brand" href="#"><img src={logo} height={60} width={200} alt="logo" /></a>
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse" id="navbarSupportedContent">
                        <ul className="navbar-nav me-auto mb-2 mb-lg-0 ms-5">
                            <li className="nav-item dropdown ms-3">
                                <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                    AI Products
                                </a>
                                <ul className="dropdown-menu">
                                    <li><a className="dropdown-item" href="#">Cypher-AI Learning Companion</a></li>
                                    <li><a className="dropdown-item" href="#">Morpheus-Teaching Agent</a></li>
                                    <li><a className="dropdown-item" href="#">Zion -AI Tool Suite</a></li>
                                    <li><a className="dropdown-item" href="#">NEO-AI Innovate Lab</a></li>
                                    <li><a className="dropdown-item" href="#">Matrix- AI Infrastructure</a></li>
                                </ul>
                            </li>
                            <li className="nav-item dropdown ms-3">
                                <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                    AI Programs
                                </a>
                                <ul className="dropdown-menu">
                                    <li><a className="dropdown-item" href="#">Agentic AI for kids</a></li>
                                </ul>
                            </li>
                            <li className="nav-item dropdown ms-3">
                                <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                    Philosophy
                                </a>
                                <ul className="dropdown-menu">
                                    <li><a className="dropdown-item" href="#">It's Time to Reset Educataion</a></li>
                                    <li><a className="dropdown-item" href="#">Holistic Educataion with AI</a></li>
                                    <li><a className="dropdown-item" href="#">What is an Ideal School?</a></li>
                                </ul>
                            </li>
                            <li className="nav-item ms-3">
                                <a className="nav-link" href="#">Use Cases</a>
                            </li>
                            <li className="nav-item dropdown ms-3">
                                <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                    Resources
                                </a>
                                <ul className="dropdown-menu">
                                    <li><a className="dropdown-item" href="#">Blog</a></li>
                                    <li><a className="dropdown-item" href="#">Our AI Research</a></li>
                                    <li><a className="dropdown-item" href="#">Latest AI Update</a></li>
                                </ul>
                            </li>
                        </ul>
                        <div className="d-flex me-4" role="search">
                            <button className="btn btn-outline-danger me-4" type="submit">Sign In</button>
                            <button className="btn btn-outline-danger me-5" type="submit">Scedule a Call</button>
                        </div>
                    </div>
                </div>
            </nav>
        </>
    )
}

export default navbar
