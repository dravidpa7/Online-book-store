import cartData from "./CreateCart.js"
import addingCartItems from "./CreateitemsInCart.js"
import orderData from "./CreateOrder.js"
import orderJunction from "./OrderJunction.js"
import UserData from "./UserData.js"


UserData.hasOne(cartData,{
    foreignKey:'userId'
})
cartData.belongsTo(UserData,{
    foreignKey:'userId'
})


cartData.hasMany(addingCartItems,{
    foreignKey:'cartId'
})
addingCartItems.belongsTo(cartData,{
    foreignKey:'cartId'
})

UserData.hasMany(orderJunction,{
    foreignKey:'userId'
})

orderJunction.belongsTo(UserData,{
    foreignKey:'userId'
})

orderJunction.hasMany(orderData,{
    foreignKey:'orderId'
})

orderData.belongsTo(orderJunction,{
    foreignKey:'orderId'
})

export {cartData,orderData,UserData,addingCartItems,orderJunction}