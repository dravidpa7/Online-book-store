import NavBar from "../components/Navbar"
import Inputbox from "../components/Inputbox"
import { useState } from "react";
import axios from "axios";
import useFetchAllData from "../customHook/useFetchAllData";
import Card from "../components/Card";
import PageNotFound from "../ErrorPage/PageNotFound";

function SellBook(){
    const [bookDetail, setBookDetail] = useState({
            bookName:"",
            category:"",
            price:"",
            descrption:"",
            file:"",
            stock:""
        });
    const userRole = localStorage.getItem('role')
    const [selectedFile, setSelectedFile] = useState(null);

    const handleFileChange = (event) => {
        setSelectedFile(event.target.files[0]);
    };

    const _END_POINT = '/user/products'
    const fetchProduct = useFetchAllData(_END_POINT);

    const formData = new FormData();
    formData.append("bookName", bookDetail.bookName );
    formData.append("category", bookDetail.category );
    formData.append("price", bookDetail.price );
    formData.append("descrption", bookDetail.descrption );
    formData.append("file", selectedFile);
    formData.append("stock", bookDetail.stock );

    

    function handleSubmit(){
        axios.post(import.meta.env.VITE_ADD_BOOK,formData,{
            headers:{
            Authorization:localStorage.getItem('Token')
        }
        })
                .then((response)=>{
                    console.log(response);
                    
                })
                .catch((err) => {
                    console.error("Error creating post",err.message);
                });
    }
    
    return (userRole == 'seller' || userRole == 'admin')?(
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

                            <input
                                type={"file"}
                                id={"image"}
                                accept={"image/*"}
                                onChange={handleFileChange}
                                required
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
                    bookName={product.bookName}
                    price={product.price}
                    filePath={import.meta.env.VITE_FETCH_IMAGE+product.filePath}
                    descrption={product.descrption}
                    access={false}
                    buttonName=" Add to cart"
                    condition={true}
                    
                />
                ))
            )}
        </div>
        </>
    ):<PageNotFound></PageNotFound>
}

export default SellBook