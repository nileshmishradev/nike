// eslint-disable-next-line no-unused-vars
import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import ProductItem from "./ProductItem";

const LatestCollection = () => {
  const { products } = useContext(ShopContext);
  const [latestProducts, setLatestProducts] = useState([]);

  useEffect(() => {
    // return 5 items from product
     const latestProducts = [...products]
    .sort((a, b) => b.date - a.date)
    .slice(0, 4);

    setLatestProducts(latestProducts);
  }, [products])

  return (
    <div className="my-10">
      <div className='flex flex-col justify-start '>
        <h2 className='text-4xl  '>
          Our <span className='text-blue-600'> Latest </span> Products
        </h2>
        <p className='lg:max-w-lg mt-2  text-gray-400'>
          Fresh arrivals designed to keep your style one step ahead.
        </p>
      </div>
      {/* Rendering Products */}

      <div className="mt-8 grid lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 grid-cols-1 sm:gap-6 gap-14">
        {latestProducts.map((item, index) => (
          <ProductItem
            key={index}
            id={item._id}
            image={item.image}
            name={item.name}
            price={item.price}
          />
        ))}
      </div>
    </div>
  );
};

export default LatestCollection;
