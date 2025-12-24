import express from 'express'
import userController from '../controllers/user.controller.js';
import validate from '../middlewares/validator.js';
import { updateRolesSchema, userSchema } from '../libs/schemas/user.js';
import roleBasedAuth from '../middlewares/roleBasedAuth.js';
import { ROLE_ADMIN } from '../constants/roles.js';

const router=express.Router();

router.get("/",roleBasedAuth(ROLE_ADMIN), userController.getUsers);

router.post("/",roleBasedAuth(ROLE_ADMIN),validate(userSchema),userController.createUser);

router.patch("/profile-image",userController.updateProfileImage);

router.get("/me",userController.getLoggedInUser); // note keep static route("/me") on above of dynamic route("/:id")

router.get("/:id",roleBasedAuth(ROLE_ADMIN),userController.getUserById);

router.put("/:id",userController.updateUser);

router.delete("/:id",roleBasedAuth(ROLE_ADMIN),userController.deleteUser);

router.put("/:id/roles",roleBasedAuth(ROLE_ADMIN),validate(updateRolesSchema),userController.updateUserRoles);

export default router;