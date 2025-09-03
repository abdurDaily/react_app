import React from 'react';
import Hero from '../../components/hero/Hero';
import Products from '../shop/Products';

const Home = () => {
    return (
        <div>
           <Hero />
           <Products headline="best selling product " />
        </div>
    );
};

export default Home;