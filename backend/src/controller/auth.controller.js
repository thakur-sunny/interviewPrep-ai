const userModel = require("../models/user.model.js");
const blackListTokenModel = require("../models/blacklist.model.js");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

async function registerUser(req, res) {
  const { username, email, password } = req.body;

  if (!username || !email || !password) {
    return res.status(400).json({
      message: "username and eamil password is required",
    });
  }

  const isUserExists = await userModel.findOne({
    $or: [{ email }, { username }],
  });

  if (isUserExists) {
    return res.status(401).json({
      message: "username or email is already exists",
    });
  }
  const hashedPassword = await bcrypt.hash(password, 10);
  const user = await userModel.create({
    username,
    email,
    password: hashedPassword,
  });

  const token = jwt.sign(
    {
      id: user._id,
      username: user.username,
    },
    process.env.JWT_SECRET,
    { expiresIn: "1d" },
  );

  res.cookie("token", token);

  res.status(201).json({
    message: "user registed successfully",
    user: {
      id: user.id,
      email: user.email,
      username: user.username,
      password: user.password,
    },
  });
}

async function userSignIn(req, res) {
  const { email, password } = req.body;

  const user = await userModel.findOne({ email });

  if (!user) {
    res.status(401).json({
      message: "unauthorized",
    });
  }

  try {
    const decode = await bcrypt.compare(password, user.password);
    if (!decode) {
      return res.status(403).json({
        message: "invalid password",
      });
    }

    const token = jwt.sign(
      {
        id: user._id,
        username: user.username,
      },
      process.env.JWT_SECRET,
      { expiresIn: "1d" },
    );

    res.cookie("token", token);

    res.status(200).json({
      message: "user logedIn successfully",
      user: {
        id: user.id,
        email: user.email,
        password: user.password,
      },
    });
  } catch (error) {
    res.status(401).json({
      message: "unauthorized",
    });
  }
}

async function getMe(req, res) {
  const { id } = req.user;

  const user = await userModel.findById(id);

  if (!user) {
    return res.status(404).json({
      message: "user not found",
    });
  }

  return res.status(200).json({
    message: "user fetched successfully",
    user: {
      username: user.username,
      email: user.email,
    },
  });
}

async function logout(req, res) {
  const token = req.cookies.token;
  if (token) {
    await blackListTokenModel.create({ token });
  }

  res.clearCookie("token");

  res.status(200).json({
    message: "user logged out successfully",
  });
}

module.exports = { registerUser, userSignIn, getMe, logout };
