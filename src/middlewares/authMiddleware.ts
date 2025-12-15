import * as jwt from "jsonwebtoken"
import { config } from "@/config"
import { Request, Response , NextFunction } from 'express';



export interface AuthRequest extends Request {
    user?: {
        id: string,
        role: string 
    }

}

export const authenticateToken = (req: Request, res: Response, next: NextFunction ) => {
    const authHeader = req.headers.authorization;
    if(!authHeader) {
        return res.status(401).json({ message: "authorization header is missing"});
    }

    const token = authHeader.split(' ')[1];
    if (!token) {
        return res.status(401).json({ message: "Invalid token format"});
    }

    // attanch user info into request 
      
    try {
        const decoded = jwt.verify(token, config.jwtSecret) as jwt.JwtPayload;

        (req as AuthRequest).user = {
            id: decoded.sub as string,
            role: decoded.role as string,
        };

        next();

    } catch (error) {
        return res.status(403).json({ message: "Invalid or expired token"})

    }
}


export const isAdmin = (req: Request, res: Response, next: NextFunction) => {
    const user = (req as AuthRequest).user;
    if(!user){
        return res.status(401).json({ message: "Authentication required" });
    }

    if(user.role !== 'admin') {
        return res.status(403).json({ message: "Access denied. user must have role of admin."});
    }
    
    next();
}


export const isStudent = (req: Request, res: Response, next: NextFunction) => {
    const user = (req as AuthRequest).user;
    if(!user) {
        return res.status(401).json({ message: "authentication required "});
    }

    if (user.role !== 'student') {
        return res.status(403).json({ message: "access denied. user role required."});
    }
    
    next();
}

