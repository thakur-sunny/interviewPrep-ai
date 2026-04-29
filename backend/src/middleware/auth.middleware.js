const userModel = require("../models/user.model");
const blackListModel = require("../models/blacklist.model");
const jwt = require("jsonwebtoken");

async function authUser(req, res, next) {
  const token = req.cookies?.token;

  if (!token) {
    return res.status(401).json({
      message: "unauthorized do not have token",
    });
  }

  const tokenExists = await blackListModel.findOne({ token });

  if (tokenExists) {
    return res.status(401).json({
      message: "token is blacklisted",
    });
  }

  try {
    const decode = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decode;
    next();
  } catch (error) {
    return res.status(401).json({
      message: "unauthorized",
    });
  }
}

module.exports = authUser;
