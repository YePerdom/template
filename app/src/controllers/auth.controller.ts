import { Request, Response } from 'express';
import jwt, { SignOptions } from 'jsonwebtoken';
import { AuthDAO } from '../dao/user.dao';
import { LoginUserDto, CreateUserDto } from '../dto/user.dto';

const JWT_SECRET = process.env.JWT_SECRET!;

export const register = async (req: Request, res: Response) => {
    try {
        const data: CreateUserDto = req.body;

        const existingUser = await AuthDAO.findByEmail(data.email);
        if (existingUser) return res.status(400).json({ message: 'Email alredy exist.' })

        const newUser = await AuthDAO.createUser(data);

        return res.status(201).json({
            message: 'User created successfully.',
            user: newUser.name
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error instanceof Error ? error.message : 'Unexpected error occurred'
        });
    }
}

export const login = async (req: Request, res: Response) => {
    try {
        const data: LoginUserDto = req.body;

        const user = await AuthDAO.findByEmail(data.email);
        if (!user) return res.status(400).json({ message: 'Credentias invalids.' })

        const isValidPassword = await AuthDAO.validatePassword(data.password, user.password);
        if (!isValidPassword) return res.status(401).json({ message: 'Credentias invalids.' });


        const token = jwt.sign(
            { id: user.id_user, name: user.name },
            JWT_SECRET,
            {expiresIn: "1h"}
        );

        return res.status(200).json({
            message: 'Login successfully.',
            user: user.name,
            token
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error instanceof Error ? error.message : 'Unexpected error occurred'
        });
    }
}