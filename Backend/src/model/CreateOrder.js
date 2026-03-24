import { DataTypes } from "sequelize";
import dbConfiq from "../confiq/dbConfig.js";

const orderData = dbConfiq.define(
    'orderItems',
    {
        orderItemsId:{
            type: DataTypes.STRING,
            primaryKey:true,
            allowNull:false
        },

        orderId:{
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
        },    
        filePath:{
            type: DataTypes.STRING,
            allowNull:false
        },
        count:{
            type: DataTypes.INTEGER,
            allowNull:false
        }  
        
    }
)

export default orderData