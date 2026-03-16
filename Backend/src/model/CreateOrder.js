import { DataTypes } from "sequelize";
import dbConfiq from "../confiq/dbConfig.js";

const orderData = dbConfiq.define(
    'Order',
    {
        orderItemsId:{
            type: DataTypes.STRING,
            primaryKey:true,
            allowNull:false
        },

        OrderId:{
            type: DataTypes.STRING,
            allowNull:false
        },

        bookId:{
            type: DataTypes.STRING,
            allowNull:false
        },

        bookName:{
            type: DataTypes.STRING,
            allowNull:false
        },

        price:{
            type: DataTypes.STRING,
            allowNull:false
        }        
    }
)

export default orderData