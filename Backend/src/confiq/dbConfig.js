import 'dotenv/config'
import {Sequelize} from 'sequelize'

 const dbConfiq = new Sequelize(process.env.DB_NAME,process.env.DB_USER,process.env.DB_PASSWORD,{
    host:process.env.HOST,
    dialect: process.env.DB
})

export default dbConfiq;