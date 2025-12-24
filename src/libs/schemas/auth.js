import z from 'zod';
import { userSchema } from './user.js';

const loginSchema=z.object({
    email:z.email(),
    password:z.string(),

    // email:z.string().optional(),
    // password:z.string().optional(),
    // phone:z.string().optional(),

});

const registerSchema=userSchema;

const forgetPasswordSchema=z.object({
    email:z.email(),
});
const resetPasswordSchema=z.object({
    password:z.string(),
});

export {loginSchema,registerSchema,forgetPasswordSchema,resetPasswordSchema};