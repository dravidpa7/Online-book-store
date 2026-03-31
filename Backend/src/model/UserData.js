import { DataTypes, UUID } from "sequelize";
import dbConfiq from "../confiq/dbConfig.js";

const UserData = dbConfiq.define(
    'User',
        {
        userId: {
            type: DataTypes.STRING,
            primaryKey:true,
            allowNull: false
        },
        name: {
            type: DataTypes.STRING, 
            allowNull: false,
        },
        mail: {
            type: DataTypes.STRING,
            unique:true,
            allowNull: false,
        },
        role:{
            type: DataTypes.STRING,
            allowNull: false,
        },
        password: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        active: {
            type: DataTypes.BOOLEAN,
            allowNull: false,
        },
    }
)

export default UserData;