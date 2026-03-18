import { DataTypes } from "sequelize";
import dbConfiq from "../confiq/dbConfig.js"; 

const cartData = dbConfiq.define(
    'Cart',
    {
        userId: {
            type: DataTypes.STRING,
            allowNull:false,
            unique:true
        },

        cartId: {
            type: DataTypes.STRING,
            primaryKey:true,
            allowNull:false
        }        
    }
)

export default cartData