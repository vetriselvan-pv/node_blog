import { CreateUserDTO } from "../dto/userDTO";
import { UserService } from "../service/userService";

const userService = new UserService();

export const createUser = async ( req : Request , res : Response , next  ) => {
    try {
        const validateUser = CreateUserDTO.parse(req.body);
        const newUser = userService.createUser(validateUser);
        return res.status(201).json(newUser);
    } catch (error) {
        next(error) 
    }
}