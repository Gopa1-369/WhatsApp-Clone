import jwt from "jsonwebtoken";
import response from "../utils/responseHandler.js";

const authMiddleware = (req, res, next) => {
  const authToken = req.cookies?.auth_token;

  if (!authToken) {
    return response(res, 401);
  }

  try {
    const decode = jwt.verify(authToken, process.env.JWT_SECRET);
    console.log("decoded from authcontroller line:20", decode);
    req.user = decode;
    console.log("from authcontroller line:22", req.user);
    next();
  } catch (err) {
    console.error(err);
    return response(res, 401, "Invalid or expired token");
  }
};

export default authMiddleware;
