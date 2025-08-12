class Product {
    products = [];

    constructor (products=[]){
        this.products = products;
    }

    addProducts(products){
        const id = crypto.randomUUID();
        console.log(id);
    }
}

module.exports = Product;