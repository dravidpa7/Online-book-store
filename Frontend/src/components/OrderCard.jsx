export const OrderCard = function (){
    return(
        <div className="m-3 shadow-lg ">
            <table className="table table-white table-striped p-3">
                <thead>
                    <tr>
                        <th className="col">Order Id</th>
                        <th className="col">User ID</th>
                        <th className="col">Order Status</th>
                        <th className="col">Date</th>
                        <th className="col">Status</th>
                        <th className="col">Edit</th>
                        <th className="col">Delete</th>
                    </tr>
                </thead>
                 <tbody>
                    <tr>
                        <th>1</th>
                        <td>Mark</td>
                        <td>Otto</td>
                        <td>@mdo</td>
                        <td>@mdo</td>
                        <td><button className="btn btn-primary"><i class="bi bi-pencil-square"/></button></td>
                        <td><button className="btn btn-danger"><i class="bi bi-trash"/></button></td>
                    </tr>
                </tbody>
            </table>
        </div>
    )
}