// src/pages/Home.jsx
import Navbar from '../components/layout/Navbar';
import React from 'react';
import Footer from "../components/layout/Footer.jsx";
import Hero from "../components/crypto/Hero.jsx";
import Explore from "../pages/Explore.jsx";
import AssetDetails from "../pages/AssetDetail.jsx";
import Learn from "../pages/Learn.jsx";
import CTASection from "../components/crypto/CTASection.jsx";

const Home = () => {
    return (
        <div>
            <Navbar />
            <Hero />
            <Explore />
            <AssetDetails/>
            <Learn />
            <CTASection />
            <Footer />
        </div>
    );
};

export default Home;