import NavBar from "../components/Navbar"
import Inputbox from "../components/Inputbox"
import { useState } from "react";
import axios from "axios";
import useFetchAllData from "../customHook/useFetchAllData";
import Card from "../components/Card";

function SellBook(){
    const [bookDetail, setBookDetail] = useState({
            bookName:"",
            category:"",
            price:"",
            descrption:"",
            file:"",
            stock:""
        });
    console.log("🚀 ~ SellBook ~ bookDetail:", bookDetail)

    const _END_POINT = import.meta.env.VITE_URL
    const fetchProduct = useFetchAllData(_END_POINT);
    
    function handleSubmit(event){
        event.preventDefault();

        const handlePost = {
            bookName:bookDetail.bookName,
            category:bookDetail.category,
            price:bookDetail.price,
            descrption:bookDetail.descrption,
            file:bookDetail.file,
            stock:bookDetail.stock
        }

        axios.post(import.meta.env.VITE_ADD_BOOK,handlePost)
                .then(()=>{
                    
                })
                .catch((err) => {
                    console.error("Error creating post",err.message);
                });
    }
    
    return(
        <>
            <NavBar/>
            <header className="m-3">
                <button type="button" className="btn btn-primary" data-bs-toggle="modal" data-bs-target="#exampleModal">
                    Add book
                </button>
            </header>

            <div className="modal" id="exampleModal" tabIndex="-1">
                <div className="modal-dialog">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h5 className="modal-title">Add Book</h5>
                            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <div className="modal-body">

                        <form onSubmit={(e)=>(handleSubmit(e))}>
                            <Inputbox
                                inputType = {"text"}
                                placeHolder = {"Enter Book name"}
                                intialValue = {bookDetail}
                                setterFunction = {setBookDetail}
                                id= {"bookName"}
                            />
                            <Inputbox
                                inputType = {"text"}
                                placeHolder = {"Enter Book category"}
                                intialValue = {bookDetail}
                                setterFunction = {setBookDetail}
                                id= {"category"}
                            />

                            <Inputbox
                                inputType = {"number"}
                                placeHolder = {"Enter book price"}
                                intialValue = {bookDetail}
                                setterFunction = {setBookDetail}
                                id= {"price"}
                            />

                            <Inputbox
                                inputType = {"text"}
                                placeHolder = {"Enter book description"}
                                intialValue = {bookDetail}
                                setterFunction = {setBookDetail}
                                id= {"descrption"}
                            />

                            <Inputbox
                                inputType = {"file"}
                                intialValue = {bookDetail}
                                setterFunction = {setBookDetail}
                                id= {"file"}
                                acceptType={"image/png, image/gif, image/jpeg"}
                            />

                            <Inputbox
                                inputType = {"number"}
                                placeHolder = {"Enter book stock count"}
                                intialValue = {bookDetail}
                                setterFunction = {setBookDetail}
                                id= {"stock"}
                            />

                            <button type="submit" className="btn btn-primary" >submit</button>
                        </form>

                        </div>  
                    </div>
                </div>
            </div>

            <div className="row d-flex justify-content-center gap-4 my-5">
          {fetchProduct.length === 0 ? (
            <p>Loading Products...</p>
          ) : (
            fetchProduct.map((product) => (
              <Card
                key={product.bookId}
                bookId={product.bookId}
                bookName={product.bookName}
                price={product.price}
                img={product.filePath}
                descrption={product.descrption}
                access={false}                
              />
            ))
          )}
        </div>
        </>
    )
}

export default SellBook