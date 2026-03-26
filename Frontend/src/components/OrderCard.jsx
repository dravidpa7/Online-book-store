export const OrderCard = function ({products}) {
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
          {products.length === 0 ? (
            <tr ><td className="p-5" > Cart is Empty ...</td></tr>
          ) : (
            products.map((Element,index) => (
              <tr key={index}>
                <th>{Element.orderId}</th>
                <td>{Element.userId}</td>
                <td>{Element.status}</td>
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
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};
