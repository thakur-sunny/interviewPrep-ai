const app = require("./src/app");
const connectDb = require("./src/db/db");
require("dotenv").config();
const invokeGeminiAi = require("./src/services/ai.service");

connectDb();
invokeGeminiAi();

app.listen(3000, () => {
  console.log("server started at 3000");
});
