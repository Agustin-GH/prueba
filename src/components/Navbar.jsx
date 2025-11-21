import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
    return (
        <nav>
            <Link to="/home">Home</Link>
            <Link to="/blog">Blog</Link>
            <Link to="/works">Works</Link>
            <Link to="/contact">Contact</Link>
            <Link to="/splash">Splash</Link>
            <Link to="/technologies">Technologies</Link>
            <Link to="/curriculum">Curriculum</Link>
        </nav>
    );
};

export default Navbar;