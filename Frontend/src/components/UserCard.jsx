import { useState } from "react"

export const UserCard = function ({users,updateUserDetails,deleteUser}){
    const [user, setUser] = useState({
        userId:"",
        name:"",
        mail:"",
        password:"",
        role:"",
        status:"",
    })

    const [userId, setUserId] = useState(null)

    function setDetail(Element){
        setUser({
            userId:Element.userId,
            name:Element.name,
            mail:Element.mail,
            password:"********",
            role:Element.role,
            status:Element.active?"active":"not active",
        })
    }

    function handleChange(e,type){
        setUser({...user,[type]:e.target.value})
    }
    return(
        <div className="m-3 shadow-lg ">
        <table className="table table-white table-striped p-3 ">
            <thead>
                <tr>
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
                                    <td>{Element.name}</td>
                                    <td>{Element.mail}</td>
                                    <td>{Element.role}</td>
                                    <td className={Element.active?"text-success":"text-danger"}>{Element.active? "active":"deactive"}</td>
                                    <td>
                                        <button className="btn btn-primary"
                                            data-bs-toggle="modal" 
                                            data-bs-target="#editUserProfile"
                                            onClick={()=>setDetail(Element)}
                                            >
                                            <i className="bi bi-pencil-square" />
                                        </button>
                                        </td>
                                        <td>
                                        <button className="btn btn-danger"
                                            onClick={()=>setUserId(Element.userId)} data-bs-toggle="modal" 
                                            data-bs-target="#deleteUser"
                                        >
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
         <div className="modal fade " id="deleteUser"  tabIndex="-1">
            <div className="modal-dialog position-absolute top-50 start-50 translate-middle">
                <div className="modal-content">
                <div className="modal-header">
                    <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
                </div>
                <div className="modal-body">
                    Do you need to delete this user
                </div>
                <div className="modal-footer">
                    <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                    <button type="button" className="btn btn-danger" data-bs-dismiss="modal" 
                    onClick={()=>deleteUser(userId)}>Delete</button>
                </div>
                </div>
            </div>
        </div>
        <div className="modal fade " id="editUserProfile"  tabIndex="-1">
            <div className="modal-dialog position-absolute top-50 start-50 translate-middle">
                <div className="modal-content">
                <div className="modal-header">
                    <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
                </div>
                <div className="modal-body">
                    <div className="d-flex flex-row justify-content-evenly">
                        <span>Status</span>
                        <span className={user.status?"text-success":"text-danger"}>
                            {user.status? "active":"deactive"}</span>
                    </div>
                    <div className="d-flex flex-column">
                        <label htmlFor="">User name</label>
                        <input type="text" defaultValue={user.name} 
                        onChange={(e)=>{handleChange(e,"name")}}
                        />
                    </div>
                    <div className="d-flex flex-column">
                        <label htmlFor="">Email Id</label>
                        <input type="text" defaultValue={user.mail} disabled/>
                    </div>
                    <div className="d-flex flex-column">
                        <label htmlFor="">Password</label>
                        <input type="text" defaultValue={user.password} 
                               disabled/>
                    </div>
                    <div className="d-flex flex-column">
                        <label htmlFor="">Role</label>
                        <select className="w-100" name="role" id="roleSelction" onChange={(e)=>{handleChange(e,"role")}}required>
                            <option value="buyer">buyer</option>  
                            <option value="seller">seller</option>  
                            <option value="admin">admin</option>
                        </select> 
                    </div>
                </div>
                <div className="modal-footer">
                    <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                    <button type="button" className="btn btn-primary" data-bs-dismiss="modal" 
                    onClick={()=>updateUserDetails(user)}>Save</button>
                </div>
                </div>
            </div>
        </div>
        </div>
    )
}