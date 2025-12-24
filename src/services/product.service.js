import fs from "fs";
import Product from "../models/Product.js";
import uploadFile from "../utils/fileUploader.js";

const products = fs.readFileSync("data/products.json", "utf8");

const getProducts = async (query) => {
  // const username=query.username;
  // const data=JSON.parse(products);
  // return data.filter((item)=>(username ? item.username==username:true))

  const { category, brand, name, min, max, limit, offset, createdBy } = query;
  const filters = {};

  const sort = query.sort ? JSON.parse(query.sort) : {}; // query.sort={createdAt:1}

  if (category) filters.category = category; // Exact Match
  if (brand) filters.brand = { $in: brand.split(",") }; // Match data from list of items  [Apple,Samsung]
  if (name) filters.name = { $regex: name, $options: "i" }; // like match
  if (min) filters.price = { $gte: min };
  if (max) filters.price = { ...filters.price, $lte: max };
  if (createdBy) filters.createdBy = createdBy;

  const products = await Product.find(filters)
    .sort(sort) // postman: key:sort value:{"price":1}
    .limit(limit)
    .skip(offset);
  return products;
  v;
};
const getProductById = async (id) => {
  // const data=JSON.parse(products);
  // return data.find((item)=> item.id == id);
  const product = await Product.findById(id);
  if (!product)
    throw {
      status: 404,
      message: "Product not found",
    };
  return product;
};
const createProduct = async (data, files, userId) => {
  // here userId is added for createdBy user ko lagi
  // const productItems=JSON.parse(products);
  // productItems.push(data);
  // fs.writeFileSync("data/products.json",JSON.stringify(productItems));

  const uploadedFiles = await uploadFile(files);
  const imageUrls = uploadedFiles.map((item) => item.url);
  return await Product.create({ ...data, imageUrls, createdBy: userId });
};

const deleteProduct = async (id) => {
  await getProductById(id); // it is used for checking product is exist or not
  await Product.findByIdAndDelete(id);
};

const updateProduct = async (id, data, files) => {
  await getProductById(id);

  const updateData = data;

  if (files && files.length > 0) {
    // here if files comes the if part execute otherwise not
    const uploadedFiles = await uploadFile(files);

    updateData.imageUrls = uploadedFiles.map((item) => item.url);
  }

  return await Product.findByIdAndUpdate(id, updateData, { new: true }); // here new:true is used to updated value
};

export default {
  getProducts,
  getProductById,
  createProduct,
  deleteProduct,
  updateProduct,
};
