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
