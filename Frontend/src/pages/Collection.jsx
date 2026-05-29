// eslint-disable-next-line no-unused-vars
import React, { useContext, useEffect, useState } from 'react';
import { ShopContext } from '../context/ShopContext';
import { assets } from '../assets/frontend_assets/assets.js';
import ProductItem from '../component/ProductItem';
import SearchBar from '../component/SearchBar';


const Collection = () => {
  const { products, search } = useContext(ShopContext);
  const [showFilter, setShowFilter] = useState(false); // click in arrow the filter option will be visible
  const [filterProducts, setFilterProducts] = useState([]);
  const [category, setCategory] = useState([]); // category for filter Mens Womwn and Kid filter
  const [subCategory, setSubCategory] = useState([]);// category for filter Bottom wear, Topwar etc
  const [sortType, setSortType] = useState('relevant'); // sorting high price to low etc.

  // if category is include then remove if not include than add in category array(Mens , womens , kids)
  const toggleCategory = (e) => {
    if (category.includes(e.target.value)) {
      setCategory(prev => prev.filter(item => item !== e.target.value));
    } else {
      setCategory(prev => [...prev, e.target.value]);
    }
  };

  // if category is include then remove if not include than add in subcategory array (topware , botomware,switeware)
  const toggleSubcategory = (e) => {
    if (subCategory.includes(e.target.value)) {
      setSubCategory(prev => prev.filter(item => item !== e.target.value));
    } else {
      setSubCategory(prev => [...prev, e.target.value]);
    }
  };

  // search and filter functionality logic
  const applyFilter = () => {
    let productsCopy = products.slice(); // sara element product ka productscopry ma aggya

    if (search) {
      productsCopy = productsCopy.filter(item => item.name.toLowerCase().includes(search.toLowerCase()));
    }

    if (category.length > 0) {
      productsCopy = productsCopy.filter(item => category.includes(item.category));
    }

    if (subCategory.length > 0) {
      productsCopy = productsCopy.filter(item => subCategory.includes(item.subCategory));
    }

    setFilterProducts(productsCopy);
  };

  const sortProducts = () => {
    let fpCopy = filterProducts.slice();

    switch (sortType) {
      case 'low-high':
        setFilterProducts(fpCopy.sort((a, b) => a.price - b.price));
        break;

      case 'high-low':
        setFilterProducts(fpCopy.sort((a, b) => b.price - a.price));
        break;

      default:
        applyFilter();
        break;
    }
  };

  useEffect(() => {
    applyFilter();
  }, [category, subCategory, search, products]);

  useEffect(() => {
    sortProducts();
  }, [sortType]);

  return (
    <>

      <SearchBar />
      <div className='flex flex-col sm:flex-row gap-1 sm:gap-10 pt-5'>

        {/* Filter Options */}
        <div className='min-w-60'>
          <p
            className='my-2 text-xl flex items-center cursor-pointer gap-2'
            onClick={() => setShowFilter(!showFilter)}
          >
            FILTERS
            <img
              className={`h-3 sm:hidden ${showFilter ? 'rotate-90' : ''}`}
              src={assets.dropdown_icon}
              alt=""
            />
          </p>

          {/* Category Filter */}
          <div
            className={`border border-gray-300 pl-5 py-3 mt-6 ${showFilter ? 'block' : 'hidden'
              } sm:block`}
          >
            <p className='mb-3 text-sm font-medium'>CATEGORIES</p>
            <div className='flex flex-col gap-2 text-sm font-light text-gray-700'>
              <p className='flex gap-2'>
                <input className='w-3' type='checkbox' value={'Men'} onChange={toggleCategory} />Men
              </p>
              <p className='flex gap-2'>
                <input className='w-3' type='checkbox' value={'Women'} onChange={toggleCategory} />Women
              </p>
              <p className='flex gap-2'>
                <input className='w-3' type='checkbox' value={'Kids'} onChange={toggleCategory} />Kids
              </p>
            </div>
          </div>

        </div>

        {/* Rightside */}
        <div className='flex-1'>
          <div className='flex justify-between sm:text-2xl mb-4'>
            <p  >Shop <span className='text-blue-600'>Now</span> </p>
            {/* Products Sort */}
            <select onChange={(e) => setSortType(e.target.value)} className='border-2 border-gray-300 text-sm px-2'>
              <option value="relevant">Sort by: Relevant</option>
              <option value="low-high">Sort by: Low to High</option>
              <option value="high-low">Sort by: High to Low</option>
            </select>
          </div>

          {/* Map Products */}
          <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 gap-y-6'>
            {filterProducts.map((item) => (
              <ProductItem
                key={item._id}
                id={item._id}
                image={item.image}
                name={item.name}
                price={item.price}
              />
            ))}
          </div>
        </div>
      </div>
    </>

  );
};

export default Collection;