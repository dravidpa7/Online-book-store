import { useEffect, useState } from "react";
import NavBar from "../components/Navbar"
import { useParams } from "react-router";
import Card from "../components/Card";
import { toast } from "react-toastify";
import  instance  from "../config/axios.config";

const notify = () => toast.success("Added to cart");
const exceed = () => toast.warn("You cannot able to add more than it stock");
const login = () => toast.warn("To add card need to login first");

async function getCartInfo(setCartItems,id,token){
    if(token){
        try {
            await instance.get(`/user/cart/${id}`)
                .then((resposne)=>{
                    setCartItems(resposne.data)
                }).catch((err)=>{
                    console.log(err)
                })
        } catch (error) {
            console.log(error);
            
        }
    }
}

const ProductDescrption = function (){
    const token = localStorage.getItem('Token')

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
    const [display,setDisplay] = useState(true)
    const [currentBook,setCurrentBook] = useState([])

    let params = useParams();
    
    

    async function fetchProduct(id){
        getCartInfo(setCartItems, currentBook,token)
        setCurrentBook(params.id)
        instance.get(`/product/${id}`)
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
            cartItems.map((Element)=>{
                if(Element.bookId === params.id){
                    if(Element.count=== product.stock){
                        setDisplay(false)
                    }
                }
            })
            
        }
    },[cartItems,params.id])
    
    async function addToCart(data){
         if(!token){
            login()
            return
        }
        try {
            await instance.post('/user/cart',data)
            .then((resposne)=>{
                resposne.data === 'EXCEED' ? exceed() : notify() 
                })
                .catch((err)=>{ 
                console.log(err)
                })
        } catch (error) {
            console.log("🚀 ~ addToCart ~ error:", error)
        }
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
                    category={product.category}
                />)
            }
        </>
    )
}

export default ProductDescrption