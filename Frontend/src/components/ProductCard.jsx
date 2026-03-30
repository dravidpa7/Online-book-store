import { useState } from "react"

export const ProductCard = function({products, updateBoook,deleteBook}){
    const imagePath = import.meta.env.VITE_FETCH_IMAGE
    const [bookDetails,setBookDetails] = useState({
        bookId:"",
        bookName:"",
        category:"",
        price:"",
        descrption:"",
        filePath:"",
        stock:"",
        sold:"",
        available:"",
        updatedBy:""
    })

    const [selectedFile, setSelectedFile] = useState(null);
    const [deleteBookId, setDeleteBookId] = useState(null)


    const handleFileChange = (event) => {
        setSelectedFile(event.target.files[0]);
    };

    function hadleSetBook(Element){
        setBookDetails({
            bookId:Element.bookId,
            bookName:Element.bookName,
            category:Element.category,
            price:Element.price,
            descrption:Element.descrption,
            filePath:Element.filePath,
            stock:Element.stock,
            sold:Element.sold,
            available:Element.available,
            updatedBy:Element.updatedBy
        })

    }

    function handleChange(e,type){
        setBookDetails({...bookDetails,[type]:e.target.value})
    }


    return(
        <div className="m-3 shadow-lg ">
            <table className="table table-white table-striped p-3">
                <thead>
                    <tr>
                    <th>Book Id</th>
                    <th>Book Name</th>
                    <th>Category</th>
                    <th>Price</th>
                    <th>Descrption</th>
                    <th>Cover image</th>
                    <th>Stock</th>
                    <th>sold</th>
                    <th>available</th>
                    <th>updated by</th>
                    <th>Edit</th>
                    <th>Delete</th>
                    </tr>
                </thead>
                <tbody>
                    {
                    products.length === 0 ? (
                        <tr className="position-absolute top-50 start-50 translate-middle">
                            <div className="spinner-border text-primary " role="status">
                                <span className="sr-only"/>
                            </div>
                        </tr>
                    ) :(
                        products.map((Element,index)=>{

                            return(
                                <tr key={index}>
                                    <th>{Element.bookId}</th>
                                    <td>{Element.bookName}</td>
                                    <td>{Element.category}</td>
                                    <td>{Element.price}</td>
                                    <td>{Element.descrption}</td>
                                    <td><img className="h-50 w-50" src={imagePath+Element.filePath} alt="" /></td>
                                    <td>{Element.stock}</td>
                                    <td>{Element.sold}</td>
                                    <td className={Element.available?"text-success":"text-danger"}>{Element.available ? "available" : "not available"}</td>
                                    <td>{Element.updatedBy}</td>
                                    <td>
                                        <button className="btn btn-primary"
                                            onClick={()=>hadleSetBook(Element)} data-bs-toggle="modal" 
                                            data-bs-target="#editbook"
                                            >
                                            <i className="bi bi-pencil-square" />
                                        </button>
                                        </td>
                                        <td>
                                        <button className="btn btn-danger"
                                            onClick={()=>setDeleteBookId(Element.bookId)} data-bs-toggle="modal" 
                                            data-bs-target="#deleteBook">
                                            <i className="bi bi-trash" />
                                        </button>
                                    </td>
                                </tr>
                            )
                        })
                    )
                }
                </tbody>
            </table>
            <div className="modal fade " id="deleteBook"  tabIndex="-1">
            <div className="modal-dialog position-absolute top-50 start-50 translate-middle">
                <div className="modal-content">
                <div className="modal-header">
                    <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
                </div>
                <div className="modal-body">
                    Do you need to delete this book
                </div>
                <div className="modal-footer">
                    <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                    <button type="button" className="btn btn-danger" data-bs-dismiss="modal" 
                    onClick={()=>deleteBook(deleteBookId)}>Delete</button>
                </div>
                </div>
            </div>
        </div>
            <div className="modal fade " id="editbook"  tabIndex="-1">
            <div className="modal-dialog position-absolute top-50 start-50 translate-middle">
                <div className="modal-content">
                <div className="modal-header">
                    <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
                </div>
                <div className="modal-body">
                    <div className="d-flex flex-column">
                        <label htmlFor="">Book Id</label>
                        <textarea type="text" defaultValue={bookDetails.bookId} disabled/>
                    </div>
                    <div className="d-flex flex-column">
                        <label htmlFor="">Book Name</label>
                        <textarea type="text" defaultValue={bookDetails.bookName} disabled/>
                    </div>
                    <div className="d-flex flex-column">
                        <label htmlFor="">Category</label>
                        <input type="text" defaultValue={bookDetails.category} 
                               onChange={(e)=>handleChange(e,"category")}/>
                    </div>
                    <div className="d-flex flex-column">
                        <label htmlFor="">Price</label>
                        <input type="text" defaultValue={bookDetails.price} 
                        onChange={(e)=>handleChange(e,"price")}/>
                    </div>
                    <div className="d-flex flex-column">
                        <label htmlFor="">Descrption</label>
                        <textarea type="text" defaultValue={bookDetails.descrption} 
                        onChange={(e)=>handleChange(e,"descrption")}/>
                    </div>
                    <div className="d-flex flex-column">
                        <label htmlFor="">Cover Image</label>
                        <div className="d-flex ">
                            <div className="h-100">
                                <img className="h-50 w-50" src={imagePath+bookDetails.filePath} alt="" />
                            </div>
                            <div>
                                <input  type="file"
                                    id="image"
                                    accept="image/*"
                                    onChange={handleFileChange}
                                />
                            </div>
                        </div>
                    </div>
                    <div className="d-flex flex-column">
                        <label htmlFor="">Stock</label>
                        <input type="text" defaultValue={bookDetails.stock} 
                        onChange={(e)=>handleChange(e,"stock")}/>
                    </div>
                    <div className="d-flex flex-column">
                        <label htmlFor="">Sold</label>
                        <input type="text" defaultValue={bookDetails.sold} 
                        disabled/>
                    </div>
                    <div className="d-flex flex-column">
                        <label htmlFor="">Updated by</label>
                        <input type="text" defaultValue={bookDetails.updatedBy} disabled/>
                    </div>
                </div>
                <div className="modal-footer">
                    <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                    <button type="button" className="btn btn-primary" data-bs-dismiss="modal" 
                    onClick={()=>updateBoook(bookDetails)}>Save</button>
                </div>
                </div>
            </div>
        </div>
        </div>
    )
}