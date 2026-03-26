
export const ProductCard = function({products}){
    const imagePath = import.meta.env.VITE_FETCH_IMAGE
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
                            <div class="spinner-border text-primary " role="status">
                                <span class="sr-only"/>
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
                                        <button className="btn btn-primary">
                                            <i className="bi bi-pencil-square" />
                                        </button>
                                        </td>
                                        <td>
                                        <button className="btn btn-danger">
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
        </div>
    )
}