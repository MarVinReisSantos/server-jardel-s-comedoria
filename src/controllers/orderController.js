// src/controllers/orderController.js
const Product = require('../models/Product');
const Order = require('../models/Order');

// Create a new order
exports.createOrder = async (req, res) => {
  try {
    const { userId, productId, quantity } = req.body;

    // verificar produto existe
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: 'Produto não encontrado' });
    }

    // buscar pedido "pendente" do usuário
    let order = await Order.findOne({ userId, status: 'pending' });

    if (order) {
      // verificar se produto já está no pedido
      const existingProduct = order.products.find(p => p.productId.toString() === productId);

      if (existingProduct) {
        // se já estiver, apenas atualizar a quantidade
        existingProduct.quantity += quantity;
      } else {
        // senão, adicionar novo produto
        order.products.push({
          productId,
          quantity
        });
      }

      // recalcular total
      order.totalAmount = order.products.reduce((sum, p) => {
        const prod = p.productId.toString() === productId ? product : p.productId; // vamos ajustar depois
        const price = p.productId.price || product.price; // precisa do preço correto
        return sum + price * p.quantity;
      }, 0);

      order.updatedAt = new Date();
      await order.save();

    } else {
      // criar novo pedido
      order = await Order.create({
        userId,
        products: [{ productId, quantity }],
        totalAmount: product.price * quantity
      });
    }

    return res.status(201).json(order);

  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Erro ao criar pedido' });
  }
};

// Retrieve all orders
exports.getAllOrders = async (req, res) => {
    try {
        console.log('Buscando todos os pedidos');

        const orders = await Order.find();
        res.status(200).send(orders);
    } catch (error) {
        res.status(500).send(error);
    }
};

// Retrieve a specific order by ID
exports.getOrderByUserId = async (req, res) => {
  try {
    const userId = req.params.id;

    // buscar pedido do usuário (por exemplo, o pedido "pendente")
    const order = await Order.findOne({ userId, status: 'pending' })
    .populate({
        path: 'products.productId',
        select: 'name price type image' // campos que você quer trazer
    });

    if (!order) {
      return res.status(404).json({ message: 'Pedido não encontrado' });
    }

    res.status(200).json(order);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Erro ao buscar pedido' });
  }
};


// Update an order by ID
exports.updateOrder = async (req, res) => {
    try {
        const order = await Order.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
        if (!order) {
            return res.status(404).send();
        }
        res.status(200).send(order);
    } catch (error) {
        res.status(400).send(error);
    }
};

// Delete an order by ID
exports.deleteOrder = async (req, res) => {
    try {
        const order = await Order.findOneAndDelete({ userId: req.params.id });
        if (!order) {
            return res.status(404).send();
        }
        res.status(200).send(order);
    } catch (error) {
        res.status(500).send(error);
    }
};