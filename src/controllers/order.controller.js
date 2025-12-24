import orderService from "../services/order.service.js";

const getOrders = async (req, res) => {
  try {
    const data = await orderService.getOrders();
    res.json(data);
  } catch (error) {
    res.status(400).send(error?.message);
  }
};

const getOrdersByUser = async (req, res) => {
  try {
    const data = await orderService.getOrdersByUser(req.user._id);
    res.json(data);
  } catch (error) {
    res.status(400).send(error?.message);
  }
};
const getOrderById = async (req, res) => {
  try {
    const data = await orderService.getOrderById(req.params.id);
    res.json(data);
  } catch (error) {
    res.status(400).send(error?.message);
  }
};

const createOrder = async (req, res) => {
  try {
    const createdOrder = await orderService.createOrder(req.body, req.user._id);
    res.status(201).json(createdOrder);
  } catch (error) {
    res.status(400).send(error?.message);
  }
};

const updateOderStatus = async (req, res) => {
  try {
    const updateOderStatus = await orderService.updateOderStatus(
      req.params.id,
      req.body?.status
    );
    res.json(updateOderStatus);
  } catch (error) {
    res.status(400).send(error?.message);
  }
};
const cancelOrder = async (req, res) => {
  try {
    const cancelOrder = await orderService.cancelOrder(req.params.id, req.user);
    res.status(201).json(cancelOrder);
  } catch (error) {
    res.status(error.status || 400).send(error?.message);
  }
};
const deleteOrder = async (req, res) => {
  try {
    const deletedOrder = await orderService.deleteOrder(req.params.id);
    res.json(deletedOrder);
  } catch (error) {
    res.status(error.status || 400).send(error?.message);
  }
};

const orderPaymentViaKhalti = async (req, res) => {
  try {
    const orderPayment = await orderService.orderPaymentViaKhalti(
      req.params.id
    );
    res.json(orderPayment);
  } catch (error) {
    res.status(error.status || 400).send(error?.message);
  }
};

const orderPaymentViaCash = async (req, res) => {
  try {
    const orderPayment = await orderService.orderPaymentViaCash(req.params.id);
    res.json(orderPayment);
  } catch (error) {
    res.status(error.status || 400).send(error?.message);
  }
};

const confirmOrderPayment = async (req, res) => {
  if (!req.body?.status)
    return res.status(400).send("Payment status is required.");
  try {
    const orderPayment = await orderService.confirmOrderPayment(
      req.params.id,
      req.body.status
    );
    res.json(orderPayment);
  } catch (error) {
    res.status(error.status || 400).send(error?.message);
  }
};
const getOrdersByMerchant = async (req, res) => {
  try {
    const data = await orderService.getOrdersByMerchant(req.user._id);
    res.json(data);
  } catch (error) {
    res.status(error.status || 400).send(error?.message);
  }
};

export default {
  createOrder,
  getOrders,
  getOrdersByUser,
  cancelOrder,
  deleteOrder,
  getOrderById,
  updateOderStatus,
  orderPaymentViaKhalti,
  confirmOrderPayment,
  orderPaymentViaCash,
  getOrdersByMerchant,
};
