
export const UserProfile = function({user}) {
    return(
        <div class="modal fade " id="editUserProfile"  tabIndex="-1">
            <div class="modal-dialog position-absolute top-50 start-50 translate-middle">
                <div class="modal-content">
                <div class="modal-header">
                    <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                </div>
                <div class="modal-body">
                    <div className="d-flex flex-row justify-content-evenly">
                        <span>Status</span>
                        <span className="text-success">{user.status}</span>
                    </div>
                    <div className="d-flex flex-column">
                        <label htmlFor="">User name</label>
                        <input type="text" defaultValue={user.name}/>
                    </div>
                    <div className="d-flex flex-column">
                        <label htmlFor="">Email Id</label>
                        <input type="text" defaultValue={user.mail} disabled/>
                    </div>
                    <div className="d-flex flex-column">
                        <label htmlFor="">Password</label>
                        <input type="text" defaultValue={user.password} disabled/>
                    </div>
                    <div className="d-flex flex-column">
                        <label htmlFor="">Role</label>
                        <input type="text" defaultValue={user.role} disabled/>
                    </div>
                </div>
                </div>
            </div>
        </div>
    )
}