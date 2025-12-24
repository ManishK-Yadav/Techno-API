import { get } from "http";
import productService from "../services/product.service.js";
import fs from "fs";
import { verifyJWT } from "../utils/jwt.js";

const products = fs.readFileSync("data/products.json", "utf8");

const getProducts = async (req, res) => {
  const query = req.query;
  const data = await productService.getProducts(query);
  res.json(data);
};

const getProductById = async (req, res) => {
  const id = req.params.id;
  try {
    const data = await productService.getProductById(id);
    res.json(data);
  } catch (error) {
    res.status(error.status || 400).send(error.message);
  }
};

const createProduct = async (req, res) => {
  // console.log(req.body);

  // productService.createProduct(req.body)

  // const data=req.body;
  // productService.createProduct(data)
  // res.status(201).send("Product Created");

  // Token verify it is used in auth.js
  // const cookie=req.headers.cookie;
  // console.log(cookie)
  // const token=cookie.split("=")[1];

  try {
    // const result= await verifyJWT(token);
    // console.log(result);

    const createdProduct = await productService.createProduct(
      req.body,
      req.files,
      req.user._id
    );
    res.status(201).json(createdProduct);
  } catch (error) {
    res.status(400).send(error?.message);
  }
};
const deleteProduct = async (req, res) => {
  try {
    const deletedProduct = await productService.deleteProduct(req.params.id);
    res
      .status(204)
      .json({ message: "Producted deleted Sucessfully.", id: req.params.body });
  } catch (error) {
    res.status(error.status || 400).send(error?.message);
  }
};

const updateProduct = async (req, res) => {
  try {
    const updatedProduct = await productService.updateProduct(
      req.params.id,
      req.body,
      req.files
    );
    res.status(201).json(updatedProduct);
  } catch (error) {
    res.status(error.status || 400).send(error?.message);
  }
};

// const getProducts=(req,res)=>{
//     res.json(["Iphone","Samsung"]);
// }
export default {
  getProducts,
  getProductById,
  createProduct,
  deleteProduct,
  updateProduct,
};
