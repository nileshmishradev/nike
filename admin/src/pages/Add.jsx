// Import necessary React and third-party modules
import React, { useState } from 'react'
import { assets } from '../assets/admin_assets/assets.js' // Asset references (images, etc.)
import axios from 'axios' // For making HTTP requests
import { backendUrl } from '../App' // Backend API URL
import { toast } from 'react-toastify' // For showing user notifications

// Add component: lets admin add a product
const Add = ({token}) => {
   // States to manage four uploadable images
   const [image1,setImage1] = useState(false)
   const [image2,setImage2] = useState(false)
   const [image3,setImage3] = useState(false)
   const [image4,setImage4] = useState(false)

   // States to manage product details
   const [name,setName] = useState(""); // Product name
   const [description , setDescription] = useState(""); // Product description
   const [price , setPrice] = useState(""); // Product price
   const [category , setCategory] = useState("Men"); // Product category
   const [bestseller , setBestseller ] = useState(false); // Bestseller flag
   const [sizes , setSizes] = useState([]); // Product sizes as an array

   // Handler for form submission
   const onSubmitHandler = async(e)=>{
    e.preventDefault(); // Prevent page reload on form submit

    try {
      const formData = new FormData();
      // Append all product fields to formData object
      formData.append("name",name)
      formData.append("description",description)
      formData.append("price",price)
      formData.append("category",category)
      formData.append("bestseller",bestseller)
      formData.append("sizes",JSON.stringify(sizes))

      // Include images only if uploaded
      image1 && formData.append("image1",image1)
      image2 && formData.append("image2",image2)
      image3 && formData.append("image3",image3)
      image4 && formData.append("image4",image4)
      
      // Send POST request to backend API with formData
      const response = await axios.post(
        backendUrl + '/api/product/add',
        formData,
        {headers:{token}}
      )

      if (response.data.success) {
        // If product is added successfully:
        toast.success(response.data.message) // Show success message
        // Reset all fields to initial state
        setName('')
        setDescription('')
        setImage1(false)
        setImage2(false)
        setImage3(false)
        setImage4(false)
        setBestseller(false)
        setPrice('')
        setSizes([])
      } else {
        // Show error returned from backend
        toast.error(response.data.message)
      }
    } catch (error) {
      // Handle errors (e.g., network or backend issues)
      console.log(error);
      toast.error(error.message)
    }
   }

  // Component render: form for adding product
  return (
    <form onSubmit={onSubmitHandler} className='flex flex-col w-full items-start gap-3'>
      {/* Image upload section */}
      <div>
        <p className='mb-2'>Upload Image</p>
        <div className='flex gap-2'>
          {/* Upload button for each image */}
          <label htmlFor="image1">
            <img className='w-20' src={!image1 ? assets.upload_area : URL.createObjectURL(image1)} alt="" />
            <input onChange={(e)=>setImage1(e.target.files[0])} type="file" id='image1' hidden />
          </label>
          <label htmlFor="image2">
            <img className='w-20' src={!image2 ? assets.upload_area : URL.createObjectURL(image2)} alt="" />
            <input onChange={(e)=>setImage2(e.target.files[0])} type="file" id='image2' hidden />
          </label>
          <label htmlFor="image3">
            <img className='w-20' src={!image3 ? assets.upload_area : URL.createObjectURL(image3)} alt="" />
            <input onChange={(e)=>setImage3(e.target.files[0])} type="file" id='image3' hidden />
          </label>
          <label htmlFor="image4">
            <img className='w-20' src={!image4 ? assets.upload_area : URL.createObjectURL(image4)} alt="" />
            <input onChange={(e)=>setImage4(e.target.files[0])} type="file" id='image4' hidden />
          </label>
        </div>
      </div>

      {/* Product name input */}
      <div className='w-full'>
        <p className='mb-2'>Product name</p>
        <input onChange={(e)=>setName(e.target.value)} value={name} className='w-full max-w-[500px] px-3 py-2' type="text" placeholder='Type here' required/>
      </div>

      {/* Product description input */}
      <div className='w-full'>
        <p className='mb-2'>Product description</p>
        <textarea onChange={(e)=>setDescription(e.target.value)} value={description} className='w-full max-w-[500px] px-3 py-2' type="text" placeholder='Write content here' required/>
      </div>
      
      {/* Category, subcategory, and price */}
      <div className='flex flex-col sm:flex-row gap-2 w-full sm:gap-8'>
        <div>
          <p className='mb-2'>Product category</p>
          <select onChange={(e)=>setCategory(e.target.value)} className='w-full px-3 py-2 '>
            <option value="Men">Men</option>
            <option value="Women">Women</option>
            <option value="Kids">Kids</option>
          </select>
        </div>
        <div>
          <p className='mb-2'>Product Price</p>
          <input onChange={(e)=>setPrice(e.target.value)} value={price} className='w-full px-3 py-2 sm:w-[120px]' type="Number" placeholder='25' />
        </div>
      </div>

      {/* Size selection toggles */}
      <div>
        <p className='mb-2'>Products Sizes</p>
        <div className='flex gap-3'>
          {/* Each size is toggleable; click to select/deselect */}
          <div onClick={()=>setSizes(prev => prev.includes("4") ? prev.filter(item =>item!== "4") : [...prev,"4"])}>
            <p className={`${sizes.includes("4") ? "bg-blue-600 text-white" : "bg-slate-200"} px-3 py-1 cursor-pointer`}>4</p>
          </div>
          <div onClick={()=>setSizes(prev => prev.includes("5") ? prev.filter(item =>item!== "5") : [...prev,"5"])}>
            <p className={`${sizes.includes("5") ? "bg-blue-600 text-white" : "bg-slate-200"} px-3 py-1 cursor-pointer`}>5</p>
          </div>
          <div onClick={()=>setSizes(prev => prev.includes("7") ? prev.filter(item =>item!== "7") : [...prev,"7"])}>
            <p className={`${sizes.includes("7") ? "bg-blue-600 text-white" : "bg-slate-200"} px-3 py-1 cursor-pointer`}>7</p>
          </div>
          <div onClick={()=>setSizes(prev => prev.includes("8") ? prev.filter(item =>item!== "8") : [...prev,"8"])}>
            <p className={`${sizes.includes("8") ? "bg-blue-600 text-white" : "bg-slate-200"} px-3 py-1 cursor-pointer`}>8</p>
          </div>
          <div onClick={()=>setSizes(prev => prev.includes("9") ? prev.filter(item =>item!== "9") : [...prev,"9"])}>
            <p className={`${sizes.includes("9") ? "bg-blue-600 text-white" : "bg-slate-200"} px-3 py-1 cursor-pointer`}>9</p>
          </div>
        </div>
      </div>
      
      {/* Bestseller checkbox */}
      <div className='flex gap-2 mt-2' >
        <input onChange={()=>setBestseller(prev=>!prev)} checked={bestseller} type="checkbox" id="bestseller" />
        <label className='cursor-pointer' htmlFor="bestseller">Add to Bestseller</label>
      </div>

      {/* Submit button */}
      <button type='submit' className='w-28 py-3 mt-4 bg-blue-600 text-white'>ADD</button>
    </form>
  )
}

export default Add
