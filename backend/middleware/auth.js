// Import JSON Web Token
import jwt from "jsonwebtoken";

// Generate a signed JWT for an authenticated user
export const signToken = (user) => {
    const payload = {
        _id: user._id.toString(),
        username: user.username,
        email: user.email
    };

    return jwt.sign(
        { data: payload },
        process.env.JWT_SECRET,
        {
            expiresIn: "2h",
            algorithm: "HS256"
        }
    );
};

// Verify JWT authentication
export const authMiddleware = (req, res, next) => {
    // Retrieve the authorization header
    const authHeader = req.headers.authorization;

    // Require a Bearer token
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({
            message: "You must be logged in to do that."
        });
    }

    // Extract the JWT
    const token = authHeader.slice(7).trim();

    if (!token) {
        return res.status(401).json({
            message: "You must be logged in to do that."
        });
    }

    try {
        // Verify the token signature and expiration
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET,
            {
                algorithms: ["HS256"]
            }
        );

        // Validate the authenticated user payload
        if (
            !decoded.data ||
            typeof decoded.data._id !== "string" ||
            !/^[a-fA-F0-9]{24}$/.test(decoded.data._id)
        ) {
            return res.status(401).json({
                message: "Invalid or expired token."
            });
        }

        // Attach authenticated user information
        req.user = decoded.data;
    } catch (error) {
        return res.status(401).json({
            message: "Invalid or expired token."
        });
    }

    // Continue to the protected controller
    next();
};
