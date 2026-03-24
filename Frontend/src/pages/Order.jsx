import useFetchAllData from "../customHook/useFetchAllData";
import NavBar from "../components/Navbar";
import Card from "../components/Card";

const Orders = function () {
  const _END_POINT = "/user/orderstatus";
  const fetchData = useFetchAllData(_END_POINT);

  function orderCancelled(orderId){
    console.log(orderId);
    
  }
  return (
    <>
      <NavBar />
      {
        fetchData.map((Element) => {
          let total = 0
          return (
            <div className="p-4 m-3 shadow rounded-4" >
              <div className="d-flex flex-column flex-md-row gap-4">
                {
                  Element.orderItems.map((product) => {
                  total = product.price * product.count + total
                  return (
                    <Card
                      key={product.bookId}
                      bookId={product.bookId}
                      bookName={product.bookName}
                      price={product.price}
                      filePath={import.meta.env.VITE_FETCH_IMAGE + product.filePath}
                      descrption={product.descrption}
                      count={product.count}
                    />
                  );
                })
              }
              </div>
              <footer className="p-3">
                <p><span className="fw-bold">Order Id : </span>{Element.orderId}</p>
                <p><span className="fw-bold">Order Status : </span>{Element.status}</p>
                <p ><span className="fw-bold">Total: </span>{total}</p>
                <button className="btn btn-danger" onClick={()=>orderCancelled(Element.orderId)}>cancel order</button>
              </footer>
            </div>
        )
      })}
    </>
  );
};

export default Orders;
