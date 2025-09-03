import React, { useState } from 'react';
import { products } from '../../util/products';
import { getImgUrl } from '../../util/getImgUrl';
import { Rating } from 'react-simple-star-rating'
import { Plus } from 'lucide-react';

const Products = ({ headline }) => {
    let categories = ['Chair', 'Beds', 'Sofa', 'Lamp'];


    let [selectedCaegory, setSelectedCategory] = useState(categories[0]);

    console.log(selectedCaegory);
    

    let filterProducts = products.filter((product)=> product.category == selectedCaegory)
    console.log(filterProducts)
    return (
        <section className='text-center max-w-screen-2xl mx-auto '>
            <h1 className='text-4xl capitalize font-bold my-6'>{headline}</h1>

            {/* CATEGOTY TABS */}
            <div className='bg-[#EEEEEE] max-w-[90%] md:max-w-sm mx-auto rounded-full p-1 flex  items-center justify-between'>
                {
                    categories.map((category, index) => {
                        return (
                            <button  onClick={()=>{ setSelectedCategory(category) }} key={index} className={`capitalize font-semibold cursor-pointer text-[#1E1E1E] rounded-full px-5 hover:bg-[#FFFFFF] ${category == selectedCaegory  ? 'bg-white' : ''} p-2`}>{category}</button>
                        )
                    })
                }
            </div>

            {/* PRODUCT GRID */}
            <div className='grid grid-cols-1 my-10 px-5  md:grid-cols-2 gap-6 lg:grid-cols-4'>
                {
                    filterProducts.map((product, index) => (
                        <div key={index} className='bg-[#FAFAFA] rounded-4xl'>
                           <div className='p-5'> <img src={getImgUrl(product.imageUrl)} alt="" /></div>

                            <div className='p-6 bg-white text-left'>
                                <h4 className='mb-1 text-base'>{ product.category }</h4>
                                <h2 className='font-semibold text-xl'>{ product.name }</h2>
                                <Rating  allowFraction={true} size={18} rtl={false} readonly={true} initialValue={product.rating}/>

                                <div className='mt-4 flex justify-between items-center'>
                                    <p className='text-secondary font-bold text-lg'> <sup>$</sup> {product.price} </p>

                                    <div className='bg-[#0D1B39] text-white p-2 rounded-full' >
                                        <Plus />
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))
                }
            </div>
        </section>
    );
};

export default Products;