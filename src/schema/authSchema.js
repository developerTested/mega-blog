import { z } from 'zod';

export const LoginSchema = z.object({
    email: z.email("Invalid email address"),
    password: z.string().min(6, 'Password must be at least 6 characters long'),
});

export const RegisterSchema = z.object({
    name: z.string({
        required_error: "Name is required",
        invalid_type_error: "Name must be a string"
    }).min(1, { message: "Name must be 1 or more characters long" }),
    email: z.email("Invalid email address"),
    password: z.string().min(6, { message: "Password must be at least 6 characters long" }),
})