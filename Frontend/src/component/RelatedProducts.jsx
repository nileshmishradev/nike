import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'

import ProductItem from './ProductItem';

const RelatedProducts = ({ category, subCategory }) => {


  const { products } = useContext(ShopContext);
  const [related, setRelated] = useState([]);

  useEffect(() => {

    if (products.length > 0) {
      let productsCopy = products.slice();
      productsCopy = productsCopy.filter((item) => category === item.category);
      setRelated(productsCopy.slice(0, 4));
    }
  }, [products])


  return (
    <div className='my-24'>
      <h2 className='text-4xl mb-2 '>
        Related <span className='text-blue-600'> Products </span>
      </h2>
      <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 gap-y-6'>
        {related.map((item, index) => (
          <ProductItem key={index} id={item._id} name={item.name} price={item.price} image={item.image} />
        ))}
      </div>
    </div>
  )
}

export default RelatedProducts