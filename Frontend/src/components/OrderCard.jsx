
export const OrderCard = function ({orders}) {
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
                        <button className="btn btn-danger">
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
    </div>
  );
};
