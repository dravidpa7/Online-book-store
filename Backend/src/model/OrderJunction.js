import { DataTypes } from "sequelize";
import dbConfiq from "../confiq/dbConfig.js"; 

const orderJunction = dbConfiq.define(
    'Order-Junction',
    {
        OrderId: {
            type: DataTypes.STRING,
            primaryKey:true,
            allowNull:false
        },
        cartId: {
            type: DataTypes.STRING,
            allowNull:false
        },
    }
)

export default orderJunction