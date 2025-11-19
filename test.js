console.log('开始测试自动售货系统...');

// 简单的商品类
class Product {
    constructor(name, price, stock) {
        this.name = name;
        this.price = price;
        this.stock = stock;
    }
}

// 简单的售货机类
class SellingMachine {
    constructor() {
        this.products = [
            new Product("可口可乐", 3.5, 10),
            new Product("薯片", 5.0, 6)
        ];
        this.totalSales = 0;
    }
    
    listProducts() {
        console.log('\n=== 商品列表 ===');
        this.products.forEach((p, i) => {
            console.log(`${i+1}. ${p.name} - ¥${p.price} - 库存: ${p.stock}`);
        });
    }
    
    sellProduct(name, quantity, money) {
        const product = this.products.find(p => p.name === name);
        if (!product) return { success: false, message: '商品不存在' };
        if (product.stock < quantity) return { success: false, message: '库存不足' };
        
        const total = product.price * quantity;
        if (money < total) return { success: false, message: '金额不足' };
        
        product.stock -= quantity;
        this.totalSales += total;
        const change = money - total;
        
        return { success: true, change, total };
    }
}

// 测试
const machine = new SellingMachine();
machine.listProducts();

const result = machine.sellProduct("可口可乐", 2, 10);
console.log('\n购买结果:', result);

machine.listProducts();
console.log('\n测试完成!');