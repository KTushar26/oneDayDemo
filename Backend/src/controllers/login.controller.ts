import jwt from "jsonwebtoken";
import type { Request, Response } from "express";
import checkRequiredFields from "../validators/checkRequiredFields";
import checkRegexFields from "../validators/checkRegexFields";
import regexRules from "../validators/regex";
import { User } from "../models/user.model";
import { UserSession, UserSessionType } from "../models/userSession.model";

const loginUser = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    const missingField = checkRequiredFields(req.body, ["email", "password"]);
    if (missingField) {
      return res.status(400).json({
        success: false,
        message: missingField,
        result: [],
      });
    }

    const invalidField = checkRegexFields(req.body, regexRules.login);
    if (invalidField) {
      return res.status(400).json({
        success: false,
        message: invalidField,
        result: [],
      });
    }

    const user = await User.findOne({ email, password });
    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password.",
        result: [],
      });
    }

    const token = jwt.sign(
      { id: user._id, email: user.email },
      process.env.JWT_SECRET || "secretkey",
      { expiresIn: "365d" }
    );

    const userSessionData: UserSessionType = {
      userId: user._id,
      token,
      expiresAt: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000),
    };

    const newSession = await UserSession.create(userSessionData);

    return res.status(200).json({
      success: true,
      message: "Login successful",
      result: {
        id: user._id,
        email: user.email,
        username: user.username,
        token,
      },
    });
  } catch (error: any) {
    console.error("Error logging in:", error.message);
    return res.status(500).json({
      success: false,
        message: "Internal Server Error",
        result: [],
      });
    }
  };

export default {
  loginUser,
};
