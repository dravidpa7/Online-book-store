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


cartData.hasOne(orderJunction,{
    foreignKey:'cartId'
})
orderJunction.belongsTo(cartData,{
    foreignKey:'cartId'
})


orderJunction.hasMany(orderData,{
    foreignKey:'orderId'
})

orderData.belongsTo(orderJunction,{
    foreignKey:'orderId'
})

export {cartData,orderData,UserData,addingCartItems,orderJunction}