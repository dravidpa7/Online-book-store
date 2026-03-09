function isValidUserName(name){
    const reGex = /(^[A-Za-z][\D]*[A-Za-z]*$)/
    return reGex.test(name)

}

function isValidPassword(password){
    const regex = /^(?=.*\d)(?=.*[A-Z])(?=.*[a-z])(?=.*[^\w\d\s:])([^\s]){8,16}$/
    return regex.test(password)
}
 
export  {isValidUserName,isValidPassword}