// Import Mongoose and bcrypt
import { Schema, model } from "mongoose";
import bcrypt from "bcrypt";

// Define the User schema
const userSchema = new Schema(
    {
        username: {
            type: String,
            required: [true, "Username is required."],
            unique: true,
            trim: true
        },
        email: {
            type: String,
            required: [true, "Email is required."],
            unique: true,
            lowercase: true,
            trim: true,
            match: [
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                "Please enter a valid email address."
            ]
        },
        password: {
            type: String,
            required: [true, "Password is required."],
            minlength: [
                8,
                "Password must be at least 8 characters."
            ],
            select: false
        }
    },
    {
        timestamps: true
    }
);

// Hash the password before saving the user
userSchema.pre("save", async function () {
    if (this.isModified("password")) {
        const saltRounds = 10;

        this.password = await bcrypt.hash(
            this.password,
            saltRounds
        );
    }
});

// Compare the submitted password with the stored hash
userSchema.methods.isCorrectPassword = async function (password) {
    return bcrypt.compare(password, this.password);
};

// Create the User model
const User = model("User", userSchema);

// Export the User model
export default User;
