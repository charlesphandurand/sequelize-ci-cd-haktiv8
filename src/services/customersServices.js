
const { findAll, findById } = require("../repositories/customersRepositories")

async function getAllData() {
    try {
        const dataResult = await findAll()

        return dataResult
    } catch (error) {
        console.log(error)
    }
}

async function findId(id) {
    try {
        const dataResult = await findById(id)

        return dataResult
    } catch (error) {
        console.log(error)
    }
}

module.exports = {
    getAllData,
    findId
}