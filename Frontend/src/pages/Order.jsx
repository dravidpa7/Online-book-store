import useFetchAllData from "../customHook/useFetchAllData";
import NavBar from "../components/Navbar";
import Card from "../components/Card";
import { instance } from "../config/axios.config";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

const Orders = function () {
  const _END_POINT = "/user/orderstatus";
  const fetchData = useFetchAllData(_END_POINT);
  console.log("🚀 ~ Orders ~ fetchData:", fetchData)
  const navigate = useNavigate();
  const [orderStatus, setOrderStatus] = useState("pending");
  const defaultActive = {
    pending: false,
    shipped: false,
    completed: false,
    cancelled: false,
  };
  const [active, setActive] = useState({ ...defaultActive, pending: true });

  function orderCancelled(orderId) {
    instance
      .patch(`/user/order/${orderId}`)
      .then((response) => {
        console.log(response);
        navigate(`/order/${orderId}`);
      })
      .catch((err) => {
        console.info("Error creating post", err.message);
      });
  }

  function handleOrderType(value) {
    setOrderStatus(value);
  }
  return (
    <>
      <NavBar />
      <div className="card text-center">
        <div className="card-header">
          <ul className="nav nav-tabs card-header-tabs">
            <li className="nav-item">
              <button
                className={active.pending ? "nav-link active" : "nav-link "}
                onClick={() => {
                  handleOrderType("pending");
                  setActive({ ...defaultActive, pending: true });
                }}
              >
                pending
              </button>
            </li>
            <li className="nav-item">
              <button
                className={active.shipped ? "nav-link active" : "nav-link "}
                onClick={() => {
                  handleOrderType("shipped");
                  setActive({ ...defaultActive, shipped: true });
                }}
              >
                shipped
              </button>
            </li>
            <li className="nav-item">
              <button
                className={active.completed ? "nav-link active" : "nav-link"}
                onClick={() => {
                  handleOrderType("completed");
                  setActive({ ...defaultActive, completed: true });
                }}
              >
                completed
              </button>
            </li>
            <li className="nav-item">
              <button
                className={active.cancelled ? "nav-link active" : "nav-link "}
                onClick={() => {
                  handleOrderType("cancelled");
                  setActive({ ...defaultActive, cancelled: true });
                }}
              >
                cancelled
              </button>
            </li>
          </ul>
        </div>
      </div>

      {fetchData.map((Element, index) => {
        let total = 0;
        const statusColor = (Element.status == 'pending') ? "warning" : 
                            (Element.status == 'shipped') ? "info" : 
                            (Element.status == 'completed') ? "success" : "danger";

        const modifiedClass = `text-${statusColor} fw-bold`

        if ( Element.status == orderStatus ) {
          return (
            <div key={index} className="p-4 m-3 shadow rounded-4">
              <div className="d-flex flex-column flex-md-row gap-4">
                {Element.orderItems.map((product) => {
                  total = product.price * product.count + total;
                  return (
                    <Card
                      key={product.bookId}
                      bookId={product.bookId}
                      bookName={product.bookName}
                      price={product.price}
                      filePath={import.meta.env.VITE_FETCH_IMAGE + product.filePath}
                      descrption={product.descrption}
                      count={product.count}
                      show={false}
                    />
                  );
                })}
              </div>
              <footer className="p-3">
                <p>
                  <span className="fw-bold">Order Id : </span>
                  {Element.orderId}
                </p>
                <p>
                  <span className="fw-bold" >Order Status : </span>
                  <span className={modifiedClass}>{Element.status}</span>  
                </p>
                <p>
                  <span className="fw-bold">Date : </span>
                  {Element.createdAt.split('T')[0]}
                </p>
                <p>
                  <span className="fw-bold">Total: </span>
                  {total}
                </p>
                {
                  (orderStatus == 'pending'|| orderStatus == 'shipped' )&& 
                        <button
                          className="btn btn-danger"
                          onClick={() => orderCancelled(Element.orderId)}
                        >
                          cancel order
                        </button>
                }
              </footer>
            </div>
          );
        }
      })}
    </>
  );
};

export default Orders;
