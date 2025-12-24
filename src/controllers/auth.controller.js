import authService from "../services/auth.service.js";
import { createJWT } from "../utils/jwt.js";

const login = async (req, res) => {
  try {
    const data = await authService.login(req.body);

    const token = createJWT(data); // generate/create token
    res.cookie("authToken", token, { maxAge: 86400 * 1000 }); // store token into cookie

    res.json(data);
  } catch (error) {
    res.status(error.status || 400).send(error.message);
  }
};
const register = async (req, res) => {
  try {
    const data = await authService.register(req.body);

    const token = createJWT(data);
    res.cookie("authToken", token, { maxAge: 86400 * 1000 });

    res.status(201).json(data);
  } catch (error) {
    res.status(error.status || 409).send(error.message);
  }
};
const forgotPassword = async (req, res) => {
  try {
    const data = await authService.forgotPassword(req.body);

    res.json(data);
  } catch (error) {
    res.status(error.status || 409).send(error.message);
  }
};
const resetPassword = async (req, res) => {
  const query = req.query;
  if (!query.token || !query.userId) {
    return res.status(400).send("Token and UserId are required");
  }
  try {
    const data = await authService.resetPassword(
      query.userId,
      query.token,
      req.body.password
    );

    res.status(201).json(data);
  } catch (error) {
    res.status(error.status || 409).send(error.message);
  }
};

export default { login, register, forgotPassword, resetPassword };
