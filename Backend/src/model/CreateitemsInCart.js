import { DataTypes } from "sequelize";
import dbConfiq from "../confiq/dbConfig.js";

const addingCartItems = dbConfiq.define(
    'Cart-Items',
    {
        cartItemId:{
            type: DataTypes.STRING,
            primaryKey:true,
            allowNull:false
        },
        cartId: {
            type: DataTypes.STRING,
            allowNull:false
        },
        bookId: {
            type: DataTypes.STRING,
            allowNull:false
        },
        bookName: {
            type: DataTypes.STRING,
            allowNull:false
        },
        filePath: {
            type: DataTypes.STRING,
            allowNull:false
        },
        price: {
            type: DataTypes.FLOAT,
            allowNull:false
        },
        count: {
            type: DataTypes.FLOAT,
            allowNull:false
        }
    }
)

export default addingCartItems