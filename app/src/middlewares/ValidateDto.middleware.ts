import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { NextFunction, Request, Response } from 'express';

export const validateDto = (DTOClass: any) => {
    return async (req: Request, res: Response, next: NextFunction) =>{
        const dtoInstance = plainToInstance(DTOClass,req.body);
        const errors = await validate(dtoInstance,{whitelist: true});
        if (errors.length > 0) {
            const formattedErrors = errors.map(error => ({
                field: error.property,
                constraints: error.constraints 
            }));

            return res.status(400).json({
                message:'Validation error',
                errors: formattedErrors
            });
        }
        next()
    }
}