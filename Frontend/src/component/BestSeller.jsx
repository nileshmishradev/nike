// eslint-disable-next-line no-unused-vars
import React, { useContext, useEffect, useState } from "react";

import { ShopContext } from "../context/ShopContext";
import ProductItem from "./ProductItem";
const BestSeller = () => {
  const { products } = useContext(ShopContext);
  const [bestSeller, setBestSeller] = useState([]);

  useEffect(() => {
    const bestProduct = products.filter((item) => item.bestseller);
    setBestSeller(bestProduct.slice(0, 4));
  }, [products]);

  return (
    <div className="my-10">
      <div className='flex flex-col justify-start '>
        <h2 className='text-4xl  '>
          Our <span className='text-blue-600'> Popular </span> Products
        </h2>
        <p className='lg:max-w-lg mt-2  text-gray-400'>
          Experience our bestselling collection where premium craftsmanship, exceptional comfort, and timeless style come together.
        </p>
      </div>

      <div className="mt-8 grid lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 grid-cols-1 sm:gap-6 gap-14">
        {bestSeller.map((item, index) => (
          <ProductItem
            key={index}
            id={item._id}
            name={item.name}
            image={item.image}
            price={item.price}
          />
        ))}
      </div>
    </div>
  );
};

export default BestSeller;
