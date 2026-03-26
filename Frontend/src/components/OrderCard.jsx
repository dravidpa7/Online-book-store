import { useState } from "react";

export const  OrderCard = function ({orders,deleteOrder}) {
  console.log("🚀 ~ OrderCard ~ deleteOrder:", deleteOrder)
  const [deleteOrderId, setDeleteOrderId] = useState(null)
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
                        <button className="btn btn-primary">
                            <i className="bi bi-pencil-square" />
                        </button>
                        </td>
                        <td>
                        <button className="btn btn-danger" onClick={()=>setDeleteOrderId(Element.orderId)} data-bs-toggle="modal" data-bs-target="#staticBackdrop">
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
      <div class="modal fade " id="staticBackdrop"  tabIndex="-1">
            <div class="modal-dialog position-absolute top-50 start-50 translate-middle">
                <div class="modal-content">
                <div class="modal-header">
                    <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                </div>
                <div class="modal-body">
                    Do you need to delete this order
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                    <button type="button" class="btn btn-danger" data-bs-dismiss="modal" onClick={()=>deleteOrder(deleteOrderId)}>Delete</button>
                </div>
                </div>
            </div>
        </div>
    </div>
  );
};
