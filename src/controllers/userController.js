const User = require('../models/User');
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const config = require("../config/config"); // para pegar JWT_SECRET

// Create a new user
exports.createUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // verifica se já existe
    const userExist = await User.findOne({ email });
    if (userExist) {
      return res.status(409).json({ message: "Usuário já existe" });
    }

    // gera hash da senha
    const hashedPassword = await bcrypt.hash(password, 10);

    console.log("hashedPassword", hashedPassword);
    const user = new User({
      name,
      email,
      password: hashedPassword
    });

    await user.save();

    res.status(201).json({ message: "Usuário criado com sucesso!" });

  } catch (error) {
    console.log("create user error", error);
    res.status(500).json({ message: "Erro interno" });
  }
};

// login
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1) verificar se usuário existe
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "Usuário não encontrado" });
    }

    // 2) comparar senha
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Senha inválida" });
    }

    // 3) gerar token
    const token = jwt.sign({ id: user._id }, config.JWT_SECRET, { expiresIn: '7d' });

    // remove password ao retornar
    const userObj = user.toObject();
    delete userObj.password;

    return res.status(200).json({
      message: "Login realizado com sucesso",
      user: userObj,
      token
    });

  } catch (error) {
    console.log("login error", error);
    res.status(500).json({ message: "Erro interno" });
  }
};

// Retrieve all users
exports.getAllUsers = async (req, res) => {
    try {
        const users = await User.find();
        res.status(200).send(users);
    } catch (error) {
        res.status(500).send(error);
    }
};

// Retrieve a user by ID
exports.getUserById = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if (!user) {
            return res.status(404).send();
        }
        res.status(200).send(user);
    } catch (error) {
        res.status(500).send(error);
    }
};

// Update a user by ID
exports.updateUserById = async (req, res) => {
    try {
        const user = await User.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
        if (!user) {
            return res.status(404).send();
        }
        res.status(200).send(user);
    } catch (error) {
        res.status(400).send(error);
    }
};

// Delete a user by ID
exports.deleteUserById = async (req, res) => {
    try {
        const user = await User.findByIdAndDelete(req.params.id);
        if (!user) {
            return res.status(404).send();
        }
        res.status(200).send(user);
    } catch (error) {
        res.status(500).send(error);
    }
};