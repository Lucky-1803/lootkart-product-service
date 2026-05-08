const { producer } = require("../config/kafka")


const sendProductCreated = async(product)=>{
    await producer.send({
        topic: "Product.created",
        messages : [{value : JSON.stringify(product)}]
    })
}

const sendProductUpdated = async(product)=>{
    await producer.send({
        topic: "Product.updated",
        messages:[{value:JSON.stringify(product)}]
    })
}

const sendProductDeleted = async(id)=>{
    await producer.send({
        topic:"Product.deleted",
        messages:[{value:JSON.stringify(id)}]
    })
}

module.exports = {sendProductCreated,sendProductUpdated,sendProductDeleted}