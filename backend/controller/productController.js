import ProductModel from "../models/productModel.js";

export const getProducts = async (req, res) => {
  const query = req.query.keyword
    ? { name: { $regex: req.query.keyword, $options: "i" } }
    : {};

  const products = await ProductModel.find(query);

  res.json({
    success: true,
    products,
  });
};

export const getSingleProduct = async (req, res) => {
  try {
    const singleProduct = await ProductModel.findById(req.params.id);

    res.json({
      success: true,
      singleProduct,
    });
  } catch (error) {
    res.status(404).json({
      success: false,
      message: "Unable to get the product with that ID",
    });
  }
};

export const createProduct = async (req, res) => {
   try {
    const product = await ProductModel.create(req.body);

    res.status(201).json({
      success: true,
      message: "Product created successfully",
      product,
    });
   }
   catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
   }
}

export const updateProduct = async (req, res) => {
  try {
    const product = await ProductModel.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Product updated successfully",
      product,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

export const deleteProduct = async (req, res) => {
  try {
    const product = await ProductModel.findByIdAndDelete(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Product deleted successfully",
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};
