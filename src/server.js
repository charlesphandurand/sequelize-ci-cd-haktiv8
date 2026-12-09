require("dotenv").config();
const app = require("./app");
const { sequelize } = require("./models");
const PORT = 3000;

sequelize
  .authenticate()
  .then(() => {
    console.log("connected to database");
  })
  .catch((err) => {
    console.log(err);
  });

app.listen(PORT, () => {
  console.log(`I LOVE YOU ${PORT}`);
});
