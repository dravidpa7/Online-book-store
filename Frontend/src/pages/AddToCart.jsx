import { useEffect, useState } from "react";
import NavBar from "../components/Navbar"
import axios from "axios";
import { useParams } from "react-router";
import Card from "../components/Card";

const ACCESS_TOKEN = localStorage.getItem('Token')

const AddToCart = function (){

    const [product, setProducts] = useState({
        bookId : '',
        bookName : '',
        category :'',
        descrption : '',
        filePath :'',
        price : '',
        stock : ''
    })

    let params = useParams();
    console.log("🚀 ~ AddToCart ~ params:", params.id)

    useEffect(()=>{
        function fetchProduct(id){
            axios.get(`http://localhost:3000/api/v1/user/${id}`,{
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
                console.log(resposne.data);
                
            })
            .catch((err)=>{
                console.log(err)
            })
        }
        fetchProduct(params.id)
    },[])
    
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
                />)
            }
        </>
    )
}

export default AddToCart