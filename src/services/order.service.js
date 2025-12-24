import { get } from "mongoose";
import Order from "../models/Order.js";
import crypto from "crypto";
import { ROLE_ADMIN } from "../constants/roles.js";
import {
  ORDER_STATUS_CANCELLED,
  ORDER_STATUS_CONFIRMED,
} from "../constants/orderStatuses.js";
import { ca } from "zod/v4/locales";
import { payViaKhalti } from "../utils/payment.js";
import Payment from "../models/Payment.js";

const getOrders = async () => {
  return await Order.find()
    .sort({ createAt: -1 })
    .populate("user", "name email phone")
    .populate("orderItems.product", "name brand category price imageUrls");
};

const getOrdersByUser = async (userId) => {
  return await Order.find({ user: userId })
    .sort({ createAt: -1 })
    .populate("user", "name email phone")
    .populate("orderItems.product", "name brand category price imageUrls");
};

const getOrderById = async (id) => {
  const order = await Order.findById(id)
    .populate("user", "name email phone")
    .populate("orderItems.product", "name brand category price imageUrls");
  console.log(order);
  if (!order)
    throw {
      status: 404,
      message: "Order not found",
    };
  return order;
};

const createOrder = async (data, userId) => {
  const orderNumber = crypto.randomUUID();
  return await Order.create({ ...data, user: userId, orderNumber });
};

const updateOderStatus = async (id, status) => {
  // admin can only change the status of order
  return await Order.findByIdAndUpdate(id, { status }, { new: true });
};

const cancelOrder = async (id, user) => {
  // here id is order id  and user can only cancel the order
  const order = await getOrderById(id);
  if (!user.roles.includes(ROLE_ADMIN) && order.user._id != user._id)
    throw {
      status: 403,
      message: "Access denied",
    };

  return await Order.findByIdAndUpdate(
    id,
    { status: ORDER_STATUS_CANCELLED },
    { new: true }
  );
};

const deleteOrder = async (id) => {
  await getOrderById(id);
  return await Order.findByIdAndDelete(id);
};

// Payment Via Khalti

const orderPaymentViaKhalti = async (id) => {
  const order = await getOrderById(id); // it is the order which we get payment

  //Payment Initializate
  const orderPayment = await Payment.create({
    method: "ONLINE",
    amount: order.totalPrice,
  });

  // Order Updation
  await Order.findByIdAndUpdate(id, {
    payment: orderPayment._id,
  });

  return await payViaKhalti({
    amount: order.totalPrice,
    purchaseOrderId: order.orderNumber,
    purchaseOrderName: order.orderItems[0].product.name,
    customer: order.user,
  });
};

const orderPaymentViaCash = async (id) => {
  const order = await getOrderById(id); // it is the order which we get payment

  //Payment Initializate
  const orderPayment = await Payment.create({
    method: "CASH",
    amount: order.totalPrice,
  });

  // Order Updation
  await Order.findByIdAndUpdate(id, {
    payment: orderPayment._id,
    status:ORDER_STATUS_CONFIRMED,
  },
  {
    new:true
  }
);

};

// confirm order - payment

const confirmOrderPayment = async (id, status) => {
  const order = await getOrderById(id);

  if (status.toUpperCase() !== "COMPLETED") {
    await Payment.findByIdAndUpdate(order.payment, { status: "FAILED" });
    throw {
      status: 400,
      message: "Payment Failed",
    };
  }

  await Payment.findByIdAndUpdate(order.payment, {
    status: "SUCCESS",
  });

  return await Order.findByIdAndUpdate(
    id,
    {
      status: ORDER_STATUS_CONFIRMED,
    },
    { new: true }
  );
};

// getOrderByMerchant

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
};
