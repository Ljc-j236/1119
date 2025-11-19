// 自动售货系统实现
// 作者：基于类与对象的学习
// 日期：2024-11-19

// 商品类 (Product)
class Product {
    // 构造函数：初始化商品属性
    constructor(name, price, stock) {
        this.name = name;      // 商品名称
        this.price = price;    // 商品价格
        this.stock = stock;    // 商品库存
    }

    // 显示商品信息
    displayInfo() {
        return `${this.name} - 价格: ¥${this.price} - 库存: ${this.stock}件`;
    }

    // 检查库存是否充足
    hasEnoughStock(quantity) {
        return this.stock >= quantity;
    }

    // 减少库存
    reduceStock(quantity) {
        if (this.hasEnoughStock(quantity)) {
            this.stock -= quantity;
            return true;
        }
        return false;
    }

    // 增加库存（补货）
    addStock(quantity) {
        this.stock += quantity;
    }
}

// 售货机类 (SellingMachine)
class SellingMachine {
    // 构造函数：初始化售货机
    constructor(name) {
        this.name = name;              // 售货机名称
        this.products = [];            // 商品列表
        this.totalSales = 0;          // 总销售额
        this.initDefaultProducts();   // 初始化默认商品
    }

    // 初始化默认商品
    initDefaultProducts() {
        this.addProduct(new Product("可口可乐", 3.5, 10));
        this.addProduct(new Product("雪碧", 3.5, 8));
        this.addProduct(new Product("矿泉水", 2.0, 15));
        this.addProduct(new Product("薯片", 5.0, 6));
        this.addProduct(new Product("巧克力", 4.5, 12));
    }

    // 添加商品到售货机
    addProduct(product) {
        // 检查商品是否已存在
        const existingProduct = this.products.find(p => p.name === product.name);
        if (existingProduct) {
            // 如果商品已存在，增加库存
            existingProduct.addStock(product.stock);
            console.log(`商品 ${product.name} 已存在，库存增加 ${product.stock} 件`);
        } else {
            // 如果商品不存在，添加新商品
            this.products.push(product);
            console.log(`成功添加商品: ${product.name}`);
        }
    }

    // 列出所有商品
    listProducts() {
        console.log(`\n=== ${this.name} 商品列表 ===`);
        if (this.products.length === 0) {
            console.log("售货机暂无商品");
            return;
        }
        
        this.products.forEach((product, index) => {
            console.log(`${index + 1}. ${product.displayInfo()}`);
        });
        console.log(`\n总销售额: ¥${this.totalSales.toFixed(2)}`);
        console.log("========================\n");
    }

    // 根据名称查找商品
    findProduct(name) {
        return this.products.find(p => p.name === name);
    }

    // 补货功能
    restock(productName, quantity) {
        const product = this.findProduct(productName);
        if (product) {
            product.addStock(quantity);
            console.log(`✅ 补货成功: ${productName} 增加 ${quantity} 件，当前库存: ${product.stock} 件`);
            return true;
        } else {
            console.log(`❌ 补货失败: 未找到商品 "${productName}"`);
            return false;
        }
    }

    // 销售商品
    sellProduct(productName, quantity, money) {
        const product = this.findProduct(productName);
        
        // 检查商品是否存在
        if (!product) {
            console.log(`❌ 销售失败: 未找到商品 "${productName}"`);
            return { success: false, message: "商品不存在" };
        }

        // 检查库存是否充足
        if (!product.hasEnoughStock(quantity)) {
            console.log(`❌ 销售失败: ${productName} 库存不足，当前库存: ${product.stock} 件`);
            return { success: false, message: "库存不足" };
        }

        // 计算总价
        const totalPrice = product.price * quantity;

        // 检查金额是否足够
        if (money < totalPrice) {
            const shortage = totalPrice - money;
            console.log(`❌ 销售失败: 金额不足，还需 ¥${shortage.toFixed(2)}`);
            return { success: false, message: `金额不足，还需 ¥${shortage.toFixed(2)}` };
        }

        // 执行销售
        const change = money - totalPrice;
        product.reduceStock(quantity);
        this.totalSales += totalPrice;

        console.log(`✅ 销售成功!`);
        console.log(`   商品: ${productName} x ${quantity}`);
        console.log(`   总价: ¥${totalPrice.toFixed(2)}`);
        console.log(`   实付: ¥${money.toFixed(2)}`);
        console.log(`   找零: ¥${change.toFixed(2)}`);
        console.log(`   ${productName} 剩余库存: ${product.stock} 件`);

        return { 
            success: true, 
            change: change, 
            totalPrice: totalPrice,
            remainingStock: product.stock
        };
    }

    // 获取销售统计
    getSalesStats() {
        return {
            totalProducts: this.products.length,
            totalSales: this.totalSales,
            products: this.products.map(p => ({
                name: p.name,
                stock: p.stock,
                price: p.price
            }))
        };
    }
}

// 控制台操作界面
class VendingMachineConsole {
    constructor() {
        this.machine = new SellingMachine("智能售货机");
    }

    // 显示主菜单
    showMenu() {
        console.log("\n🏪 智能自动售货系统");
        console.log("==================");
        console.log("1. 查看所有商品");
        console.log("2. 购买商品");
        console.log("3. 补货");
        console.log("4. 销售统计");
        console.log("5. 退出系统");
        console.log("==================");
    }

    // 运行控制台程序
    async run() {
        console.log("🎉 欢迎使用自动售货系统!");
        
        // 显示初始商品列表
        this.machine.listProducts();

        // 演示基本功能
        this.demonstrateFeatures();
    }

    // 演示系统功能
    demonstrateFeatures() {
        console.log("\n📋 系统功能演示:");
        console.log("==================");

        // 1. 显示所有商品
        console.log("\n1️⃣ 查看商品列表:");
        this.machine.listProducts();

        // 2. 演示购买成功
        console.log("\n2️⃣ 购买商品演示 (成功案例):");
        this.machine.sellProduct("可口可乐", 2, 10.0);

        // 3. 演示购买失败（库存不足）
        console.log("\n3️⃣ 购买商品演示 (库存不足):");
        this.machine.sellProduct("薯片", 10, 50.0);

        // 4. 演示购买失败（金额不足）
        console.log("\n4️⃣ 购买商品演示 (金额不足):");
        this.machine.sellProduct("巧克力", 2, 5.0);

        // 5. 演示补货
        console.log("\n5️⃣ 补货演示:");
        this.machine.restock("薯片", 5);

        // 6. 显示最终状态
        console.log("\n6️⃣ 最终商品状态:");
        this.machine.listProducts();

        // 7. 显示销售统计
        console.log("\n7️⃣ 销售统计:");
        const stats = this.machine.getSalesStats();
        console.log(`总商品种类: ${stats.totalProducts}`);
        console.log(`总销售额: ¥${stats.totalSales.toFixed(2)}`);
        console.log("==================");
        console.log("🎉 演示完成!");
    }
}

// 创建可视化HTML界面
function createWebInterface() {
    const htmlContent = `
<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>智能自动售货系统</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: 'Microsoft YaHei', Arial, sans-serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
            display: flex;
            justify-content: center;
            align-items: center;
            padding: 20px;
        }

        .container {
            background: white;
            border-radius: 20px;
            box-shadow: 0 20px 40px rgba(0,0,0,0.1);
            max-width: 1200px;
            width: 100%;
            padding: 30px;
        }

        .header {
            text-align: center;
            margin-bottom: 30px;
            padding-bottom: 20px;
            border-bottom: 3px solid #f0f0f0;
        }

        .header h1 {
            color: #333;
            font-size: 2.5em;
            margin-bottom: 10px;
        }

        .header p {
            color: #666;
            font-size: 1.1em;
        }

        .main-content {
            display: grid;
            grid-template-columns: 2fr 1fr;
            gap: 30px;
            margin-bottom: 30px;
        }

        .products-section {
            background: #f8f9fa;
            border-radius: 15px;
            padding: 25px;
        }

        .section-title {
            color: #333;
            font-size: 1.5em;
            margin-bottom: 20px;
            padding-bottom: 10px;
            border-bottom: 2px solid #e9ecef;
        }

        .products-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
            gap: 15px;
        }

        .product-card {
            background: white;
            border-radius: 10px;
            padding: 15px;
            box-shadow: 0 5px 15px rgba(0,0,0,0.08);
            transition: transform 0.3s ease, box-shadow 0.3s ease;
            border: 2px solid transparent;
        }

        .product-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 10px 25px rgba(0,0,0,0.15);
            border-color: #667eea;
        }

        .product-name {
            font-weight: bold;
            color: #333;
            font-size: 1.1em;
            margin-bottom: 8px;
        }

        .product-price {
            color: #e74c3c;
            font-size: 1.2em;
            font-weight: bold;
            margin-bottom: 5px;
        }

        .product-stock {
            color: #666;
            font-size: 0.9em;
        }

        .stock-low {
            color: #e74c3c;
            font-weight: bold;
        }

        .operations-section {
            background: #f8f9fa;
            border-radius: 15px;
            padding: 25px;
        }

        .form-group {
            margin-bottom: 20px;
        }

        .form-group label {
            display: block;
            margin-bottom: 8px;
            color: #333;
            font-weight: 500;
        }

        .form-group select,
        .form-group input {
            width: 100%;
            padding: 12px;
            border: 2px solid #e9ecef;
            border-radius: 8px;
            font-size: 1em;
            transition: border-color 0.3s ease;
        }

        .form-group select:focus,
        .form-group input:focus {
            outline: none;
            border-color: #667eea;
        }

        .btn {
            width: 100%;
            padding: 12px 20px;
            border: none;
            border-radius: 8px;
            font-size: 1em;
            font-weight: 500;
            cursor: pointer;
            transition: all 0.3s ease;
            margin-bottom: 10px;
        }

        .btn-primary {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
        }

        .btn-primary:hover {
            transform: translateY(-2px);
            box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4);
        }

        .btn-success {
            background: linear-gradient(135deg, #11998e 0%, #38ef7d 100%);
            color: white;
        }

        .btn-success:hover {
            transform: translateY(-2px);
            box-shadow: 0 5px 15px rgba(17, 153, 142, 0.4);
        }

        .stats-section {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            border-radius: 15px;
            padding: 25px;
            text-align: center;
        }

        .stats-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
            gap: 20px;
        }

        .stat-item {
            background: rgba(255,255,255,0.1);
            border-radius: 10px;
            padding: 15px;
        }

        .stat-value {
            font-size: 2em;
            font-weight: bold;
            margin-bottom: 5px;
        }

        .stat-label {
            font-size: 0.9em;
            opacity: 0.9;
        }

        .message {
            padding: 15px;
            border-radius: 8px;
            margin-bottom: 20px;
            font-weight: 500;
        }

        .message.success {
            background: #d4edda;
            color: #155724;
            border: 1px solid #c3e6cb;
        }

        .message.error {
            background: #f8d7da;
            color: #721c24;
            border: 1px solid #f5c6cb;
        }

        .message.info {
            background: #d1ecf1;
            color: #0c5460;
            border: 1px solid #bee5eb;
        }

        @media (max-width: 768px) {
            .main-content {
                grid-template-columns: 1fr;
            }
            
            .products-grid {
                grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
            }
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>🏪 智能自动售货系统</h1>
            <p>基于JavaScript类与对象的完整实现</p>
        </div>

        <div id="messageArea"></div>

        <div class="main-content">
            <div class="products-section">
                <h2 class="section-title">📦 商品列表</h2>
                <div id="productsList" class="products-grid">
                    <!-- 商品卡片将在这里动态生成 -->
                </div>
            </div>

            <div class="operations-section">
                <h2 class="section-title">🛒 购买商品</h2>
                <div class="form-group">
                    <label for="productSelect">选择商品:</label>
                    <select id="productSelect">
                        <!-- 选项将动态生成 -->
                    </select>
                </div>
                <div class="form-group">
                    <label for="quantity">购买数量:</label>
                    <input type="number" id="quantity" min="1" value="1">
                </div>
                <div class="form-group">
                    <label for="money">支付金额 (¥):</label>
                    <input type="number" id="money" min="0" step="0.1" value="10">
                </div>
                <button class="btn btn-primary" onclick="buyProduct()">立即购买</button>

                <h2 class="section-title" style="margin-top: 30px;">📦 补货管理</h2>
                <div class="form-group">
                    <label for="restockProduct">选择商品:</label>
                    <select id="restockProduct">
                        <!-- 选项将动态生成 -->
                    </select>
                </div>
                <div class="form-group">
                    <label for="restockQuantity">补货数量:</label>
                    <input type="number" id="restockQuantity" min="1" value="10">
                </div>
                <button class="btn btn-success" onclick="restockProduct()">补货</button>
            </div>
        </div>

        <div class="stats-section">
            <h2 class="section-title" style="color: white; border-bottom-color: rgba(255,255,255,0.3);">📊 销售统计</h2>
            <div class="stats-grid">
                <div class="stat-item">
                    <div class="stat-value" id="totalProducts">0</div>
                    <div class="stat-label">商品种类</div>
                </div>
                <div class="stat-item">
                    <div class="stat-value" id="totalSales">¥0</div>
                    <div class="stat-label">总销售额</div>
                </div>
                <div class="stat-item">
                    <div class="stat-value" id="totalStock">0</div>
                    <div class="stat-label">总库存量</div>
                </div>
            </div>
        </div>
    </div>

    <script>
        // 商品类 (Product)
        class Product {
            constructor(name, price, stock) {
                this.name = name;
                this.price = price;
                this.stock = stock;
            }

            displayInfo() {
                return \`\${this.name} - 价格: ¥\${this.price} - 库存: \${this.stock}件\`;
            }

            hasEnoughStock(quantity) {
                return this.stock >= quantity;
            }

            reduceStock(quantity) {
                if (this.hasEnoughStock(quantity)) {
                    this.stock -= quantity;
                    return true;
                }
                return false;
            }

            addStock(quantity) {
                this.stock += quantity;
            }
        }

        // 售货机类 (SellingMachine)
        class SellingMachine {
            constructor(name) {
                this.name = name;
                this.products = [];
                this.totalSales = 0;
                this.initDefaultProducts();
            }

            initDefaultProducts() {
                this.addProduct(new Product("可口可乐", 3.5, 10));
                this.addProduct(new Product("雪碧", 3.5, 8));
                this.addProduct(new Product("矿泉水", 2.0, 15));
                this.addProduct(new Product("薯片", 5.0, 6));
                this.addProduct(new Product("巧克力", 4.5, 12));
            }

            addProduct(product) {
                const existingProduct = this.products.find(p => p.name === product.name);
                if (existingProduct) {
                    existingProduct.addStock(product.stock);
                } else {
                    this.products.push(product);
                }
            }

            findProduct(name) {
                return this.products.find(p => p.name === name);
            }

            restock(productName, quantity) {
                const product = this.findProduct(productName);
                if (product) {
                    product.addStock(quantity);
                    return true;
                }
                return false;
            }

            sellProduct(productName, quantity, money) {
                const product = this.findProduct(productName);
                
                if (!product) {
                    return { success: false, message: "商品不存在" };
                }

                if (!product.hasEnoughStock(quantity)) {
                    return { success: false, message: \`库存不足，当前库存: \${product.stock} 件\` };
                }

                const totalPrice = product.price * quantity;

                if (money < totalPrice) {
                    const shortage = totalPrice - money;
                    return { success: false, message: \`金额不足，还需 ¥\${shortage.toFixed(2)}\` };
                }

                const change = money - totalPrice;
                product.reduceStock(quantity);
                this.totalSales += totalPrice;

                return { 
                    success: true, 
                    change: change, 
                    totalPrice: totalPrice,
                    remainingStock: product.stock
                };
            }

            getSalesStats() {
                const totalStock = this.products.reduce((sum, p) => sum + p.stock, 0);
                return {
                    totalProducts: this.products.length,
                    totalSales: this.totalSales,
                    totalStock: totalStock,
                    products: this.products.map(p => ({
                        name: p.name,
                        stock: p.stock,
                        price: p.price
                    }))
                };
            }
        }

        // 初始化售货机
        let vendingMachine = new SellingMachine("智能售货机");

        // 显示消息
        function showMessage(message, type = 'info') {
            const messageArea = document.getElementById('messageArea');
            messageArea.innerHTML = \`<div class="message \${type}">\${message}</div>\`;
            setTimeout(() => {
                messageArea.innerHTML = '';
            }, 5000);
        }

        // 更新商品显示
        function updateProductsDisplay() {
            const productsList = document.getElementById('productsList');
            const productSelect = document.getElementById('productSelect');
            const restockProduct = document.getElementById('restockProduct');
            
            // 清空现有内容
            productsList.innerHTML = '';
            productSelect.innerHTML = '';
            restockProduct.innerHTML = '';
            
            // 生成商品卡片和选项
            vendingMachine.products.forEach(product => {
                // 创建商品卡片
                const stockClass = product.stock < 5 ? 'stock-low' : '';
                const card = document.createElement('div');
                card.className = 'product-card';
                card.innerHTML = \`
                    <div class="product-name">\${product.name}</div>
                    <div class="product-price">¥\${product.price.toFixed(2)}</div>
                    <div class="product-stock \${stockClass}">库存: \${product.stock} 件</div>
                \`;
                productsList.appendChild(card);
                
                // 添加到选择框
                const option1 = document.createElement('option');
                option1.value = product.name;
                option1.textContent = \`\${product.name} (¥\${product.price})\`;
                productSelect.appendChild(option1);
                
                const option2 = document.createElement('option');
                option2.value = product.name;
                option2.textContent = product.name;
                restockProduct.appendChild(option2);
            });
        }

        // 更新统计信息
        function updateStats() {
            const stats = vendingMachine.getSalesStats();
            document.getElementById('totalProducts').textContent = stats.totalProducts;
            document.getElementById('totalSales').textContent = \`¥\${stats.totalSales.toFixed(2)}\`;
            document.getElementById('totalStock').textContent = stats.totalStock;
        }

        // 购买商品
        function buyProduct() {
            const productName = document.getElementById('productSelect').value;
            const quantity = parseInt(document.getElementById('quantity').value);
            const money = parseFloat(document.getElementById('money').value);
            
            const result = vendingMachine.sellProduct(productName, quantity, money);
            
            if (result.success) {
                showMessage(\`✅ 购买成功！找零: ¥\${result.change.toFixed(2)}\`, 'success');
            } else {
                showMessage(\`❌ 购买失败: \${result.message}\`, 'error');
            }
            
            // 更新显示
            updateProductsDisplay();
            updateStats();
        }

        // 补货
        function restockProduct() {
            const productName = document.getElementById('restockProduct').value;
            const quantity = parseInt(document.getElementById('restockQuantity').value);
            
            const success = vendingMachine.restock(productName, quantity);
            
            if (success) {
                showMessage(\`✅ 补货成功！\${productName} 增加 \${quantity} 件\`, 'success');
            } else {
                showMessage(\`❌ 补货失败\`, 'error');
            }
            
            // 更新显示
            updateProductsDisplay();
            updateStats();
        }

        // 页面加载完成后初始化
        document.addEventListener('DOMContentLoaded', function() {
            updateProductsDisplay();
            updateStats();
            showMessage('🎉 欢迎使用智能自动售货系统！', 'info');
        });
    </script>
</body>
</html>
    `;
    
    return htmlContent;
}

// 导出类供其他模块使用
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { Product, SellingMachine, VendingMachineConsole };
}

// 如果直接运行此文件，执行演示
if (typeof window === 'undefined') {
    // Node.js 环境
    const console = new VendingMachineConsole();
    console.run();
    
    // 生成HTML文件
    const fs = require('fs');
    const htmlContent = createWebInterface();
    fs.writeFileSync('vendingMachine.html', htmlContent);
    console.log('\n🌐 可视化界面已生成: vendingMachine.html');
    console.log('请在浏览器中打开此文件查看可视化界面');
}