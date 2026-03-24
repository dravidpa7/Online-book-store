import { DataTypes } from "sequelize";
import dbConfiq from "../confiq/dbConfig.js"; 

const orderJunction = dbConfiq.define(
    'order',
    {
        orderId: {
            type: DataTypes.STRING,
            primaryKey:true,
            allowNull:false
        },
        userId: {
            type: DataTypes.STRING,
            allowNull:false
        },
        status: {
            type: DataTypes.STRING,
            allowNull:false
        },

    }
)

export default orderJunction