function isValidUserName(name){
    const reGex = /(^[A-Za-z][\D]*[A-Za-z]*$)/
    return reGex.test(name)

}

function isValidPassword(password){
    const regex = /^(?=.*\d)(?=.*[A-Z])(?=.*[a-z])(?=.*[^\w\d\s:])([^\s]){8,16}$/
    return regex.test(password)
}

function isDropDownDefault(role){
    if (role==='buyer' || role ==="seller" )
        return true
    return false
}
 
export  {isValidUserName,isValidPassword,isDropDownDefault}