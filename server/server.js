import "dotenv/config";
import { app } from "./app.js";
import connectDb from "./db/db.js";
const port = process.env.PORT || 5000;

connectDb()
  .then((res) => {
    console.log(res);
  })
  .catch((err) => {
    console.log(err);
  });
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
