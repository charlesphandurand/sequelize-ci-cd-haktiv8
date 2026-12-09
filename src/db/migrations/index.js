
// console.log("aku terpanggi;")

const { connectPool } = require("../config/db")



const args = process.argv[2]

const createTableBranch = `
  CREATE TABLE branches (
    id NUMBER PRIMARY KEY,
    branch_code VARCHAR2(20) NOT NULL UNIQUE,
    name_branch VARCHAR2(100) NOT NULL,
    address VARCHAR2(200) NOT NULL
  );
`

const createTableCustomers = `
  CREATE TABLE customers (
    id NUMBER PRIMARY KEY,
    cif_no VARCHAR2(20) NOT NULL UNIQUE,
    full_name VARCHAR2(100) NOT NULL,
    segment VARCHAR2(50) NOT NULL,
    branch_id VARCHAR2(20) NOT NULL
  );
`

const createTableAccounts = `
  CREATE TABLE accounts (
    id NUMBER PRIMARY KEY,
    no_account VARCHAR2(30) NOT NULL UNIQUE,
    balance NUMBER(15,2) DEFAULT 0 NOT NULL,
    status VARCHAR2(20) NOT NULL,
    customer_id NUMBER NOT NULL
  );
`

const createTableTransfer = `
  CREATE TABLE transfers (
    id NUMBER PRIMARY KEY,
    ref_no VARCHAR2(30) NOT NULL UNIQUE,
    from_account_id NUMBER NOT NULL,
    to_account_id NUMBER NOT NULL,
    amount NUMBER(15,2) NOT NULL
  );
`

const dropTableBranch = `
  DROP TABLE branches CASCADE CONSTRAINTS
`

const dropTableCustomers = `
  DROP TABLE customers CASCADE CONSTRAINTS
`

const dropTableAccounts = `
  DROP TABLE accounts CASCADE CONSTRAINTS
`

const dropTableTransfer = `
  DROP TABLE transfers CASCADE CONSTRAINTS
`


async function up() {
    const connPool = await connectPool()

    // console.log(connPool, "===> ini connPOll")

    const conn =  await connPool.getConnection()

    try {

        // console.log("INI UP")
        await conn.execute(createTableBranch)
        await conn.execute(createTableCustomers)
        await conn.execute(createTableAccounts)
        await conn.execute(createTableTransfer)
        conn.commit()
        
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
        
        await conn.execute(dropTableBranch)
        await conn.execute(dropTableCustomers)
        await conn.execute(dropTableAccounts)
        await conn.execute(dropTableTransfer)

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


