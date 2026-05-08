const express = require('express')
const controller = require('../controllers/product.controllers')
const auth = require('../middlewares/auth.middlewares')
const authorize = require('../middlewares/role.middleware')
const { producer } = require('../config/kafka');

const router = express.Router()

router.post("/",auth,authorize("ADMIN"), controller.createProduct)
router.get("/category/:category",controller.getProductsByCategory)
router.get("/", controller.getProducts)
router.get("/:id" , controller.getProduct)
router.put("/:id", controller.updateProduct)
router.delete("/:id", controller.deleteProduct)

module.exports = router

