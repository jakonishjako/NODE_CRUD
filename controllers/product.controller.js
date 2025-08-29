const Product = require('../models/Product.model.js')

const getProducts = async (req,res)=>
{
    try{
        const product = await Product.find({})
        res.status(200).json(product)
    }
    catch(error)
    {
        res.status(500).json({message:error.message})
    }
}


const createProduct = async(req,res)=>
{
  try
  {
   const product=  await Product.create(req.body)
   res.status(200).json(product)
  }
  catch(error){
    res.status(500).json({message:error.message})
  }
}

const getProduct = async (req,res)=>
{
    try{
        const Id = req.params.id
        const product = await Product.findById(Id)
        res.status(200).json(product)
        }
    catch(error)
    {
        res.status(500).json({message:error.message})
    }
    
}


const updateProduct = async(req,res)=>
{
    const id =req.params.id
    const updateProduct = await Product.findByIdAndUpdate(id,req.body)

    if(!updateProduct)
    {
        return res.status(500).json({message:"Product not found!!"})
    }
    const updatedProduct = await Product.findById(id)
    res.status(200).json(updatedProduct)
}

const deleteProduct = async(req,res)=>
{
    try{
    const Id = req.params.id
    const productToBeDeleted = await Product.findByIdAndDelete(Id)

    if(!productToBeDeleted)
    {
        return res.status(500).json({message:"product not found"})
    }
    res.status(200).json({message:"product deleted successfully"})
    }
    catch(error)
    {
       res.status(500).json({message:error.message})
    }
}

module.exports={getProducts,createProduct,getProduct,updateProduct,deleteProduct}