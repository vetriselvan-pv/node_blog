import z, { email } from 'zod';

export const CreateUserDTO = z.object({
    name : z.string().min(3,"Name is invalid"),
    password : z.string().min(6, "Invalid password"),
    email : z.email("Invalid Email"),
    isActive : z.boolean().optional()
});