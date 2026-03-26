
export const UserCard = function ({users}){

    return(
        <div className="m-3 shadow-lg ">
        <table className="table table-white table-striped p-3 ">
            <thead>
                <tr>
                    <th>User ID</th>
                    <th>Name</th>
                    <th>Mail</th>
                    <th>Role</th>
                    <th>status</th>
                    <th>Edit</th>
                    <th>Delete</th> 
                </tr>
            </thead>
            <tbody>
                {
                    users.length === 0 ? (
                        <tr ><td className="p-5" > order is Empty ...</td></tr>
                    ) :(
                        users.map((Element,index)=>{

                            return(
                                <tr key={index}>
                                    <th>{Element.userId}</th>
                                    <td>{Element.name}</td>
                                    <td>{Element.mail}</td>
                                    <td>{Element.role}</td>
                                    <td>Active</td>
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