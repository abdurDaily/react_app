import React from 'react';
import bannerImage from '../../images/hero.png';
import Products from './Products';

const Shop = () => {
    return (
        <>
            <section style={{ backgroundImage: `url(${bannerImage})` }} className='max-w-screen-2xl mx-auto text-white flex items-center justify-center  h-[400px] container bg-center bg-cover'>
                <h1 className='font-bold text-4xl'>Shop</h1>

            </section>

            <Products headline="Shop product" />

        </>
    );
};

export default Shop;