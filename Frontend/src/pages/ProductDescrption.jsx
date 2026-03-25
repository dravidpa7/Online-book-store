import { useEffect, useState } from "react";
import NavBar from "../components/Navbar"
import axios from "axios";
import { useParams } from "react-router";
import Card from "../components/Card";
import { toast } from "react-toastify";

const notify = () => toast.success("Added to cart");
const ACCESS_TOKEN = localStorage.getItem('Token')

async function getCartInfo(setCartItems,id){
   await axios.get(`http://localhost:3000/api/v1/user/cart/${id}`,{
                headers:{
                    Authorization:ACCESS_TOKEN
                }
            }).then((resposne)=>{
                setCartItems(resposne.data)
            }).catch((err)=>{
                console.log(err)
            })
}

const ProductDescrption = function (){

    const [product, setProducts] = useState({
        bookId : '',
        bookName : '',
        category :'',
        descrption : '',
        filePath :'',
        price : '',
        stock : ''
    })
    const [cartItems,setCartItems] = useState([])
    console.log("🚀 ~ AddToCart ~ cartItems:", cartItems)
    const [display,setDisplay] = useState(true)
    const [currentBook,setCurrentBook] = useState([])

    let params = useParams();
    
    

    async function fetchProduct(id){
        getCartInfo(setCartItems, currentBook)
        setCurrentBook(params.id)
        await axios.get(`http://localhost:3000/api/v1/user/${id}`,{
            headers:{
                Authorization:ACCESS_TOKEN
            }
        })
        .then((resposne)=>{
            setProducts({
                bookId : resposne.data.bookId,
                bookName : resposne.data.bookName,
                category : resposne.data.category,
                descrption : resposne.data.descrption,
                filePath : resposne.data.filePath,
                price : resposne.data.price,
                stock : resposne.data.stock,
                available : resposne.data.available
            })
            if(resposne.data.available === false){
                setDisplay(false)
            }
        })
        .catch((err)=>{
            console.log(err)
        })
    }

    useEffect(()=>{
        fetchProduct(params.id)  
    },[])
    
    useEffect(()=>{
        if(cartItems.length != 0 ){
            console.log(cartItems)
            console.log("inside the card items useeffect");
            // console.log(product.stock, cartItems[0].count);
            
            cartItems.map((Element)=>{
                console.log("🚀 ~ AddToCart ~ Element.bookId:", Element.bookId)
                console.log("🚀 ~ AddToCart ~ currentBook:", currentBook)
                if(Element.bookId === params.id){
                    console.log("🚀 ~ AddToCart ~ Element.count:", Element.count)
                    console.log("🚀 ~ AddToCart ~ product.stock:", product.stock)
                    if(Element.count=== product.stock){
                        setDisplay(false)
                    }
                }
            })
            
        }
    },[cartItems,params.id])
    
    function addToCart(data){
        // setCurrentBook(data.bookId)
        notify() 
        axios.post(`${import.meta.env.VITE_BASE_URL}/user/cart`,
            data,
            {
            headers:{
            Authorization:ACCESS_TOKEN
            }
        })
        .then((resposne)=>{
            console.log(resposne);
            })
            .catch((err)=>{ 
            console.log(err)
            })
        // if(cartItems.length != 0 ){
        //     if(cartItems.count+1 == product.stock){
        //         setDisplay(false)
        //     }
        // }
    }   


    return(
        <>
            <NavBar></NavBar>
            {
                product == null ? (
                <p>Loading Products...</p>
            ) : (
                <Card
                    key={product.bookId}
                    bookId={product.bookId}
                    bookName={product.bookName}
                    price={product.price}
                    filePath={import.meta.env.VITE_FETCH_IMAGE+product.filePath}
                    descrption={product.descrption}
                    addToCartBtn={true}
                    buttonName=" Add to cart "
                    count={product.count}
                    available={product.available}
                    show={true}
                    stock={product.stock}
                    addToCart={addToCart}
                    display={display}
                />)
            }
        </>
    )
}

export default ProductDescrption