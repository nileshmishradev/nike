import { createContext,useState,useEffect } from "react";
// import { products } from "../assets/frontend_assets/assets.js"; // before
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
export const ShopContext = createContext();



const ShopContextProvider = (props) => {
    // to access these variable in diffesrent files add t0 value variable in down side
    const backendUrl = import.meta.env.VITE_BACKEND_URL
    const currency = '₹';
    const delivery_fee = 40;
    const [search, setSearch] = useState('');
    const [cartItems, setCartItems] = useState({}); // storing card data to display in cart.jsx
    const [products, setProducts] = useState([])
    const [ token , setToken ] = useState('') // for storing user token

      const addToCart = async (itemId, size) => {

        if (!size) {
            toast.error('Select Product Size');
            return;
        }
        const cartData = structuredClone(cartItems);
        if (cartData[itemId]) {
            //Check if the selected size already exists.
            //If yes, increment the quantity by 1.
            // If not, initialize that size with quantity 1.
            if (cartData[itemId][size]) {
                cartData[itemId][size] += 1;
            } else {
                cartData[itemId][size] = 1;
            }
        } else {
            cartData[itemId] = { [size]: 1 }; //If the product is not in the cart at all : Add the product with the selected size and set quantity to 1.
        }
        setCartItems(cartData);

        if(token){
        try {
            await axios.post(backendUrl+'/api/cart/add',{itemId , size} , {headers:{token}})
            
        } catch (error) {
            console.log(error)
            toast.error(error.message)
            
        }
    }
    };

    
    const navigate = useNavigate(); 

    // uses in navbar to count the items added to  card total
    const getCartCount = () =>{
      let totalCount = 0;
      for(const items in cartItems){
          for(const item in cartItems[items]){
              try {
                  if (cartItems[items][item] > 0) {
                      totalCount += cartItems[items][item];
                  }
              } catch (error) {
                  
              }
          }
      }
      return totalCount;
    }


    const updateQuantity = async (itemId,size,quantity) => {
            let cartData = structuredClone(cartItems);
    
            cartData[itemId][size] = quantity;
    
            setCartItems(cartData);

             if (token) {
            try {
                await axios.post(backendUrl+'/api/cart/update',{itemId,size,quantity},{headers:{token}})
            } catch (error) {
                console.log(error);
                toast.error(error.message)
            }
        }   
    }

    const getCartAmount =() => {
     let totalAmount = 0;
    for(const items in cartItems){
        let itemInfo = products.find((product)=>product._id === items);
            for(const item in cartItems[items])
            {
                try {
                    if(cartItems[items][item] > 0){
                        totalAmount += itemInfo.price * cartItems[items][item];
                    }
                } catch (error) {
                    
                }
            }
    }
    return totalAmount;
    }

    const getProductsData = async()=>{
    try {
        
       const response = await axios.get( backendUrl+'/api/product/list')
        console.log(response.data);
         
       if(response.data.success){
        setProducts(response.data.products)
       }else{
        toast.error(response.data.message)
       }
    } catch (error) {
        console.log(error);
        toast.error(error.message)
        
    }
  }


  const getUserCart= async(token)=>{
    try {
        const response = await axios.post( backendUrl+'/api/cart/get',{},{headers:{token}})
        if (response.data.success) {
            setCartItems(response.data.cartData)
        }
    } catch (error) {
        console.log(error);
        toast.error(error.message)
    }
  }

  
 

    useEffect(() => {
       getProductsData()
    },[])

    // after reload token should be store and we can go to login section

     useEffect(()=>{
        if(!token && localStorage.getItem('token')){
            setToken(localStorage.getItem('token'))
              getUserCart(localStorage.getItem('token')) //
        }
  },[])
    


  const value = {
    products,
    currency,
    delivery_fee,
    search,
    setSearch,
    setCartItems,
    cartItems,
    addToCart,
    getCartCount,
    updateQuantity,
    getCartAmount,
    navigate,
    backendUrl,
    token,
    setToken
  };

  return (
        <ShopContext.Provider value={value}>
            {props.children}
        </ShopContext.Provider>
    );
};

export default ShopContextProvider;