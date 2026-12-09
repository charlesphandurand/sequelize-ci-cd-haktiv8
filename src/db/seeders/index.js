const { connectPool } = require("../config/db")
const args = process.argv[2]

const queryInsertCustomers = `
    INSERT INTO customers (
        id,
        cif_no,
        full_name,
        segment,
        branch_id
    ) VALUES (
        :id,
        :cif_no,
        :full_name,
        :segment,
        :branch_id
    )
`

const queryTruncateCustomers = `
    TRUNCATE TABLE customers
`
const queryTruncateAccounts = `
    TRUNCATE TABLE accounts
`

const queryInsertAccounts = `
    INSERT INTO accounts (
        id,
        no_account,
        balance,
        status,
        customer_id
    ) VALUES (
        :id,
        :no_account,
        :balance,
        :status,
        :customer_id
    )
`



const dataCustomers = [
    {
        id: 1,
        cif_no: "CIF-001",
        full_name: "febri contoh",
        segment: "UMKM",
        branch_id: "BNI-2",
    },
    {
        id: 2,
        cif_no: "CIF-002",
        full_name: "gilang contoh",
        segment: "UMKM",
        branch_id: "BNI-1",
    },
    {
        id: 3,
        cif_no: "CIF-003",
        full_name: "angga contoh",
        segment: "UMKM",
        branch_id: "BNI-1",
    },
]

const dataAccounts = [
    {
        id: 1,
        no_account: "wertyu",
        balance: 600000,
        status: "ACTIVE",
        customer_id: 1
    },
    {
        id: 2,
        no_account: "asdfgh",
        balance: 600000,
        status: "ACTIVE",
        customer_id: 2
    },
    {
        id: 3,
        no_account: "zxcvbnm",
        balance: 600000,
        status: "INACTIVE",
        customer_id: 3
    },

]


async function up() {
    const connPool = await connectPool()

    const conn =  await connPool.getConnection()

    try {

        await conn.executeMany(queryInsertCustomers, dataCustomers, { autoCommit: true })

        await conn.executeMany(queryInsertAccounts, dataAccounts, { autoCommit: true })
        
    } catch (error) {
        console.log(error)
    } finally {
        conn.close()
    }
}


async function down() {
    const connPoll = await connectPool()

    // console.log(connPoll, "==> INI CONNPOLL")
    const conn = await connPoll.getConnection()

    try {
        
       
        await conn.execute(queryTruncateCustomers)
        await conn.execute(queryTruncateAccounts)

        await conn.commit()
        
    } catch (error) {
        console.log(error)
    }finally {
        await conn.close()
    }
}


if (args === "up") {
    up()
}

if (args === "down") {
    down()
}


module.exports = {
    up,
    down
}