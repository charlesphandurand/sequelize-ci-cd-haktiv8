require('dotenv').config()
const oracledb = require("oracledb")


let cekDb= process.env.DB_CONNECT_STRING

console.log(cekDb, "===> ini yang cekDb");


async function connectPool () {
    try {

        const connectionDataBase = await oracledb.createPool({
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
            connectString: process.env.DB_CONNECT_STRING,
            poolMax: 3,
            poolMin: 1,
            poolIncrement: 1
        })

        return connectionDataBase
        
    } catch (error) {
        console.log(error)
    }
}

module.exports = {
    connectPool
}