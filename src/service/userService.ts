import { UserEntity } from "../entity/userEntity";


export class UserService {

    async createUser(userData: any) {
        const user = new UserEntity(userData);
        return await user.save();
    }
}