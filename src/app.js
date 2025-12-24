import express from "express";
import bodyParser from "body-parser";
import multer from "multer";

import config from "./config/config.js";
import productRoute from "./routes/product.routes.js";
import userRoute from "./routes/user.route.js";
import connectDB from "./config/database.js";
import authRoute from "./routes/auth.route.js";
import logger from "./middlewares/logger.js";
import auth from "./middlewares/auth.js";
// import roleBasedAuth from "./middlewares/roleBasedAuth.js";
// import { ROLE_ADMIN } from "./constants/roles.js";
import orderRoute from "./routes/order.route.js";
import connectCloudinary from "./config/cloudinary.js";
// import uploadFile from "./utils/fileUploader.js";

const app = express();
const upload = multer({ storage: multer.memoryStorage() }); // store file temporarily in RAM(local storage)

connectDB();
connectCloudinary();

app.use(bodyParser.json());
app.use(logger); // middleware

// app.get("/",(req,res)=>{
//     res.send(`api-name ${config.name} api-port ${config.port} api-version ${config.version}`);
// })
// app.get("/",(req,res)=>{
//     res.json({
//         name:config.name,
//         port:config.port,
//         version:config.version,
//         status:"OK"
//     });
// })
// app.get("/admin",(req,res)=>{
//     if(config.feature.admin.enabled) res.send("Admin Panel")

//     res.status(400).send("Admin panel not enabled")
// })

// For test purposes
// app.post("/api/upload", upload.array("images", 5), async (req, res) => {
//   const files = req.files;
//   //   console.log(file.buffer);
//   console.log(files);

//   const result = await uploadFile(files);

//   res.json(result);
// });

app.use("/api/products/", upload.array("images", 5), productRoute); //here 5 means maximum 5 file can be uploaded and upload.array is a middleware
app.use("/api/users/", auth,upload.single("image"), userRoute); // here single image upload
app.use("/api/auth/", authRoute);
app.use("/api/orders/",auth, orderRoute);

// Middlewares

// const myMiddleware=(req,res,next)=>{
//     console.log("This is my first middleware");
//     next();
// }

// app.get("/test",
//     myMiddleware,
//     (req,res,next)=>{
//         console.log("This is my second middlewares");

//     },
//     (req,res)=>{
//         console.log("Test");
//     }
// )

app.listen(5000, () => {
  console.log(`Server is running at port ${config.port}.......`);
});
