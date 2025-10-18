import { User } from '../models';
import { CreateUserDto, UserRole } from '../dto/user.dto';
import bcrypt from 'bcryptjs';

export class AuthDAO {
    static async findByEmail(email: string): Promise<User | null> {
        return await User.findOne({ where: { email } });
    }

    static async createUser(data: CreateUserDto): Promise<User> { 
        const hashsePassword = await bcrypt.hash(data.password, 10);
        let rol = data.rol ?? UserRole.ANALISTA;

        const newUser = await User.create({
            name: data.name,
            email: data.email,
            password: hashsePassword,
            rol: rol
        });

        return newUser;
    }

    static async validatePassword(password: string, hashsePassword: string){
        return await bcrypt.compare(password, hashsePassword);
    }
}