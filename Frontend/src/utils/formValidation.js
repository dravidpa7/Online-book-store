function isValidUserName(name){
    const reGex = /(^[A-Za-z][\D]*[A-Za-z]*$)/
    return reGex.test(name)

}

function isValidPassword(password){
    const regex = /^(?=.*\d)(?=.*[A-Z])(?=.*[a-z])(?=.*[^\w\d\s:])([^\s]){8,16}$/
    return regex.test(password)
}


function isValidEmail(password){
    const regex = /^[a-z0-9](\.?[a-z0-9]){5,}@g(oogle)?mail\.com$/
    return regex.test(password)
}

function isDropDownDefault(role){
    if (role==='buyer' || role ==="seller" )
        return true
    return false
}
 
export  {isValidUserName,isValidPassword,isDropDownDefault,isValidEmail}