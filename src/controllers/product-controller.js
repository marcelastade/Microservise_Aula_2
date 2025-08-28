const ProductRepository = require('../repositories/product-repository.js')

class ProductController {
    async getAllProducts(req, res) {
        try {
            const product = await ProductRepository.findAll();
            res.status(200).json({
                success: true,
                data: ProductRepository,
                message: 'produtos listados'
            })

        } catch (error) {
            res.status(500).json (
                {
                    success: false,
                    data: ProductRepository,
                    message: 'erro ao buscar os podutos'
                }
            )
        }
    }

    async getProductById (req, res) {
        try {
            const {id} = req.params;
            const product = await ProductRepository.findById(id)

            if(!product) {
                return res.status(404).json ({
                    success: false,
                    message: "Produto não encontrado!"
                })
            }

            res.status(200).json({
                success: true,
                data: product,
                message: 'Produto encontrado!'
            })
            
        } catch {
            res.status(500).json (
                {
                    success: false,
                    message: 'erro ao buscar os produtos'
                }
            )
        }
    }

    async createProduct(req, res) {
        try {
            const productData = req.body
            const newProduct = await ProductRepository.create(productData)
            res.status(201).json({
                success: true,
                data: newProduct,
                message: 'Produto criado com sucesso!'
            })
        } catch (error) {

        }
    }

    async updateProduct(req, res) {
        try {
            const {id} = req.params
            const productData = req.body
            const productUpdated = await ProductRepository.update(id, productData)

            if(!productUpdated) {
                return res.status(404).json({
                success: false,
                message: 'Produto não encontrado!'
            })
        }

        res.status(200).json({
                success: true,
                message: 'Atualizado com sucesso!'
            })
        
        } catch (error) {

        }
        
    }

    async deleteProduct(req, res) {
        try {
            const {id} = req.params
            const deleteProduct = await ProductRepository.delete(id)

            if(!deleteProduct) {
                return res.status(404).json({
                success: false,
                message: 'Produto não encontrado!'
            })
        }

        res.status(200).json({
                success: true,
                message: 'Produto removido com sucesso!'
            })
        
        } catch (error) {

        }
        
    }
}

module.exports = new ProductController()