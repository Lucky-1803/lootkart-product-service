const Product = require('../models/product.model')
const {client : redisClient} = require('../cache/redis')
const { sendProductCreated, sendProductUpdated, sendProductDeleted } = require('../events/product.producer')

 

const createProduct = async (data,user)=>{
    const product = await Product.create({...data})

    await redisClient.del(`category:${data.category}`)
    
    try {
  await sendProductCreated(product);
} catch (err) {
  console.log("Kafka error:", err.message);
}
    

    return product 
}

// get all products 

const getProducts = async()=>{

    const cached = await redisClient.get("products")

    if(cached){
        return JSON.parse(cached)
    }

    const products = await Product.find()

    await redisClient.set("products", JSON.stringify(products),{EX : 60})

    return products
}

// get product by id

const getProductById = async(id)=>{

    const cached = await redisClient.get(`product:${id}`)

    if(cached){
        return JSON.parse(cached)
    }

    const product = await Product.findById(id)

    await redisClient.set(`product:${id}`, JSON.stringify(product),{EX:60})

    return product
}

// update product

const updateProduct = async(id,data,user)=>{

    const product = await Product.findById(id)
    if (!product) {
  throw new Error("Product not found");
}

    if(!product){throw new Error("Product not found")}

    if(!user || user.role !== "ADMIN"){throw new Error("Not authorized")}
    
    Object.assign(product,data)
    await product.save()
     
    await redisClient.del(`product:${id}`)
    await redisClient.del("products")
    await redisClient.del(`category:${product.category}`);

     await redisClient.set(`product:${id}`, JSON.stringify(product), {
        EX: 60
    })

    await sendProductUpdated(product)

    return product
}

// delete product

const deleteProduct = async(id ,user)=>{

    const product = await Product.findById(id)
    if (!product) {
  throw new Error("Product not found");
}

    if(!product){throw new Error("Product not found")}

    if(!user || user.role !== "ADMIN"){throw new Error("Not authorized")}
    
    
    await redisClient.del(`product:${id}`)
    await redisClient.del("products")
    await redisClient.del(`category:${product.category}`);
    await Product.findByIdAndDelete(id)
    await sendProductDeleted(id)
    return true

}

const getProductsByCategory = async (category) => {
  const cacheKey = `category:${category}`;

  const cached = await redisClient.get(cacheKey);
  if (cached) return JSON.parse(cached);

  const products = await Product.find({ category });

  await redisClient.set(cacheKey, JSON.stringify(products), {
    EX: 60,
  });

  return products;
};

module.exports = {createProduct , getProducts , getProductById , updateProduct ,    deleteProduct , getProductsByCategory}