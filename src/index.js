const {
  BoomErrorHandler,
  InternalServerError,
} = require("./middlewares/errors.handler");
const express = require("express");
const cors = require("cors");
const apiRouter = require("./routes");

require("./auth");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

apiRouter(app);

app.use(BoomErrorHandler);
app.use(InternalServerError);

app.listen(3000, () => {
  console.log("App running at port 3000");
});
