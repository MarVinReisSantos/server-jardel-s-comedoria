const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },

  description: {
    type: String,
    trim: true
  },

  price: {
    type: Number,
    required: true,
    min: 0
  },

  // usado somente em bebidas
  volume: {
    type: String
  },

  // categoria/tipo: "Pizza", "Sushi", "Hambúrguer", "Pasta", "Bebida" ...
  type: {
    type: String,
    required: true,
    trim: true
  },

  // exibir como destaque no app
  popular: {
    type: Boolean,
    default: false
  },

  // URL da imagem (não usar require aqui)
  image: {
    type: String,
    default: ""
  }

}, {
  timestamps: true
});


module.exports = mongoose.model("Product", productSchema);
