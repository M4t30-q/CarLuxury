import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';

const Layout = () => {
    return (
        <div className="min-h-screen flex flex-col">
            <Navbar />
            <main style={{ flex: 1, marginTop: '70px' }}>
                <Outlet />
            </main>
            <Footer />
        </div>
    );
};

export default Layout;
