import { useState } from "react";

export const  OrderCard = function ({orders,deleteOrder,updateOrder}) {
  const [deleteOrderId, setDeleteOrderId] = useState(null)
  const [status,setStatus] = useState({
    orderId:"",
    status:""
  })
  const [orderDetails, setOrderDetails] = useState({
    orderId:"",
    userId:"",
    status:"",
    date:""
  })

  function setDetail(Element){
    setOrderDetails({
        orderId:Element.orderId,
        userId:Element.userId,
        status:Element.status,
        date:Element.createdAt.split("T")[0]
    })
  }

  
  return (
    <div className="m-3 shadow-lg ">

      <table className="table table-white table-striped p-3">
        <thead>
          <tr>
            <th className="col">Order Id</th>
            <th className="col">User ID</th>
            <th className="col">Order Status</th>
            <th className="col">Date</th>
            <th className="col">Edit</th>
            <th className="col">Delete</th>
          </tr>
        </thead>
        <tbody>
          {
            orders.length === 0 ? (
                <tr ><td className="p-5" > order is Empty ...</td></tr>
            ) : (
            orders.map((Element,index) => {
                const statusColor = (Element.status == 'pending') ? "warning" : 
                            (Element.status == 'shipped') ? "info" : 
                            (Element.status == 'completed') ? "success" : "danger";

                const modifiedClass = `text-${statusColor} fw-bold`

                return(
                    <tr key={index}>
                        <th>{Element.orderId}</th>
                        <td>{Element.userId}</td>
                        <td className={modifiedClass}>{Element.status}</td>
                        <td>{Element.createdAt.split("T")[0]}</td>
                        <td>
                        <button className="btn btn-primary"
                                data-bs-toggle="modal" 
                                data-bs-target="#editProfile"
                                onClick={()=>setDetail(Element)}
                                >
                            <i className="bi bi-pencil-square" />
                        </button>
                        </td>
                        <td>
                        <button className="btn btn-danger" 
                                onClick={()=>setDeleteOrderId(Element.orderId)} data-bs-toggle="modal" 
                                data-bs-target="#deleteOrder">
                            <i className="bi bi-trash" />
                        </button>
                        </td>
                    </tr>
                )
            
            }
          ))
            }
        </tbody>
      </table>
      <div className="modal fade " id="deleteOrder"  tabIndex="-1">
            <div className="modal-dialog position-absolute top-50 start-50 translate-middle">
                <div className="modal-content">
                <div className="modal-header">
                    <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
                </div>
                <div className="modal-body">
                    Do you need to delete this order
                </div>
                <div className="modal-footer">
                    <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                    <button type="button" className="btn btn-danger" data-bs-dismiss="modal" 
                    onClick={()=>deleteOrder(deleteOrderId)}>Delete</button>
                </div>
                </div>
            </div>
        </div>

        <div className="modal fade " id="editProfile"  tabIndex="-1">
            <div className="modal-dialog position-absolute top-50 start-50 translate-middle">
                <div className="modal-content">
                <div className="modal-header">
                    <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
                </div>
                <div className="modal-body d-flex flex-column justify-content-start align-items-start">
                    <div>
                        <label htmlFor=""> Order id </label>
                        <input className="w-100" type="text" value={orderDetails.orderId} disabled/>
                    </div>
                    <div>
                        <label htmlFor=""> User id </label>
                        <input className="w-100" type="text" value={orderDetails.userId} />
                    </div>
                    <div>
                        <label className="w-100"> Status </label>
                        <select className="w-100" name="role" id="roleSelction" onChange={e => setStatus({orderId:orderDetails.orderId,status:`${e.target.value}`})}required>
                            <option value="pending">pending</option>  
                            <option value="shipped">shipped</option>  
                            <option value="cancelled">cancelled</option>
                            <option value="completed">completed</option>
                        </select> 
                    </div>
                    <div>
                        <label htmlFor=""> Date </label>
                        <input className="w-100" type="text" value={orderDetails.date} disabled/>
                    </div>
                </div>
                <div className="modal-footer">
                    <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                    <button type="button" className="btn btn-primary" data-bs-dismiss="modal" 
                    onClick={()=>{
                        updateOrder(status)
                        setStatus({
                            orderId:"",
                            status:""
                        })
                        }}>Save</button>
                </div>
                </div>
            </div>
        </div>
    </div>
  );
};
