import express from "express";
import appRouter from "./modules/index.js";
import morgan from "morgan";
const app = express();
const port = 5010;
const host = '0.0.0.0';

app.use(morgan("dev"));
app.use(express.json());

app.use("/auth", appRouter);

app.listen(port, host, () => {
  console.log(`app running on http://${host}:${port}`);
});
