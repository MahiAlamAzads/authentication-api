import express from "express";
import appRouter from "./modules/index.js";
const app = express();
const port = 5010;

app.use("/auth", appRouter);

app.listen(port, () => {
  console.log(`app running on http://localhost:${port}`);
});
