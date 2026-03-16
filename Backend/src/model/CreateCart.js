import { DataTypes } from "sequelize";
import dbConfiq from "../confiq/dbConfig.js"; 

const cartData = dbConfiq.define(
    'Cart',
    {
        userId: {
            type: DataTypes.STRING,
            allowNull:false
        },

        cartId: {
            type: DataTypes.STRING,
            primaryKey:true,
            allowNull:false
        }        
    }
)

export default cartData