import { DataTypes, UUID } from "sequelize";
import dbConfig from "../confiq/dbConfig.js";

const handleBooksData = dbConfig.define(
    'Products',
    {
        bookId: {
            type:DataTypes.STRING,
            primaryKey:true,
            allowNull:false,
        },
        bookName:{
            type:DataTypes.STRING,
            allowNull:false,
        },
        category:{
            type:DataTypes.STRING,
            allowNull:false,
        },
        price:{
            type:DataTypes.FLOAT,
            allowNull:false,
        },
        descrption:{
            type:DataTypes.STRING,
            allowNull:false,
        },
        filePath:{
            type:DataTypes.STRING,
            allowNull:false,
        },
        stock:{
            type:DataTypes.INTEGER,
            allowNull:false,
        },
        sold:{
            type:DataTypes.INTEGER,
            allowNull:false,
        },
        available:{
            type:DataTypes.BOOLEAN,
            allowNull:false,
        },
        updatedBy:{
            type:DataTypes.STRING,
            allowNull:false,
        }
    }
)

export default handleBooksData