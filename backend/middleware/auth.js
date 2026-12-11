import User from "../models/user.js";
import jwt from "jsonwebtoken";

export const isAuthenticatedUser = async(req, res, next) => {
    try {
       const authHeader = req.headers.authorization;

       //Check whether the token is provided
       if(!authHeader || !authHeader.startsWith("Bearer "))
       {
        return res.status(401).json({
            success: false,
            message: "Please log in to access the resource"
        })
       }

       //Extract the token
       const token = authHeader.split(" ")[1];

       //verify the token
       const decoded = jwt.verify(token, process.env.JWT_SECRET);
       
       //Find the user from the token's ID
       const user = await User.findById(decoded.id);

       if(!user)
       {
        return res.status(401).json({
            success: false,
            message: "User not found"
        })
       }

       //Make the user available to next function
       req.user = user;

       next();


    } catch (error)
    {
        console.log("JWT Error:", error.message);
        return res.status(401).json({
            success: false,
            message: "Invalid or expired token"
        })
    }
}

export const isAdmin = (req, res,next) => {
    if(req.user?.role !== "admin")
    {
        return res.status(403).json({
            success: false,
            message: "Access denied. Admin only."
        })
    }
    next();
}