import { Request, Response, NextFunction } from "express";
import jwt, { JwtPayload } from "jsonwebtoken";
import dotenv from "dotenv";
import { User } from "../models/user.model";
import { UserSession } from "../models/userSession.model";

dotenv.config();

export interface AuthRequest extends Request {
  user?: JwtPayload & { id: string; email: string; };
}

const authMiddleware = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {

    const authHeader = req.headers.authorization || (req.headers.Authorization as string);
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        message: "Access denied. No token provided",
        result: [],
      });
    }

    const token = authHeader.split(" ")[1];
    const secret = process.env.JWT_SECRET as string;

    const decoded = jwt.verify(token, secret) as JwtPayload & {
      id: string;
      email: string;
      role?: string;
    };
    req.user = decoded;


    const sessionExists = await UserSession.findOne({ token });
    if (!sessionExists) {
      return res.status(403).json({
        success: false,
        message: "Token not valid or expired",
        result: [],
      });
    }


    const existingUser = await User.findById(decoded.id);
    if (!existingUser) {
      return res.status(401).json({
        success: false,
        message: "Access denied. User not found",
        result: [],
      });
    }

    next();
  } catch (error) {
    console.error("Token verification error:", error);
    return res.status(403).json({
      success: false,
      message: "Invalid or expired token",
      result: [],
    });
  }
};

export default authMiddleware;
