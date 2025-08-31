import React from 'react';
import Pricing from '../components/Pricing';
import Contact from '../components/Contact';
import Hours from '../components/Hours';

const Home: React.FC = () => {
    return (
        <div>
            <h1>Welcome to New Hollywood Salon</h1>
            <Pricing />
            <Contact />
            <Hours />
        </div>
    );
};

export default Home;