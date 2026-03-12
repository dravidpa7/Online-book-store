// import {useEffect } from "react";

// function FetchAllData(END_POINT){
//     let data = []
//     useEffect(() => {
//         async function fetchData() {
//         const response = await fetch(
//             `${import.meta.env.VITE_URL}${END_POINT}`,
//         );
//         data = await response.json();
//         }
//         fetchData();
//     }, []);

//     return data
// }

// export default FetchAllData

// import FetchAllData from "../utils/FetchAllData";
// import { useState } from "react";

//   const [fetchProduct,setFetchProduct] = useState([])
//   const fetchProduct = FetchAllData(_END_POINT);