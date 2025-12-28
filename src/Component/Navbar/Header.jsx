import React from 'react';
import './Header.css'
import { NavLink } from 'react-router';
const Header = () => {
    return (
         <nav>
            <ul>
                <NavLink to="/">Home</NavLink>
                  <NavLink to="Login">Login</NavLink>
            </ul>
        </nav>
        
    );
};

export default Header;