import { Request, Response, NextFunction } from 'express'
import { ObjectSchema } from 'joi'

export interface ValidationSchemas {
    body?: ObjectSchema;
    params?: ObjectSchema;
    query?: ObjectSchema;  
}

export const validateMiddleware = (schemas: ValidationSchemas) => {
    return ( req: Request, res: Response, next: NextFunction ) => {
        const errors: string[] =[]

        // validate body 
        if (schemas.body) {
            const { error, value } = schemas.body.validate(req.body, { abortEarly: false});
            if (error) errors.push(...error.details.map(d => d.message))
                else req.body = value;
        }


        // validate params
        if (schemas.params ) {
            const { error, value } = schemas.params.validate(req.params,{abortEarly: false });
            if (error) errors.push(...error.details.map(d => d.message))
                else req.params = value;
        }


        // validate query 
        if (schemas.query) {
            const { error, value } = schemas.query.validate(req.query, {abortEarly: false})
            if (error) errors.push(...error.details.map(d => d.message))
                else req.query = value;
        }

        if (errors.length > 0 ) {
            return res.status(400).json({
                success: false,
                message: 'Validation failed',
                errors: errors
            });
        }
        next()
    }

}