const product = require('../models/product');
const Product = require('../models/product') //importando a model do produto

class ProductRepository{
//buscar todos
async findAll(){
    //buscar todos os produtos ativos
    //{active:true} : é um filtro
    return await Product.find({active:true});
}

//buscar por id
async findById(id){
    return await Product.findById(id)
}

//criar
async create (productData){
    //criando uma instancia para pesistir os dados no mongo
    const product = new Product (productData)
    return await product.save();
}

//update
async update(id,productData){
    return await Product.findByIdAndUpdate(
        id,
        productData
    )
}

//delete
async delete (id){
    return await Product.findByIdAndUpdate
(
    id,
    {active:false}
)

}

}

module.exports = new ProductRepository();