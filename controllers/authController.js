import User from "../models/User";
import { hashPassword, comparePassword } from "../services/hashService";
import { generateToken } from "../services/jwtService";

export const register = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "User Already exists" });

        }
        const hashedPassword = await hashPassword(password);

        const user = new User({ name, email, password: hashedPassword });
        await user.save();

        res.status(201).json({ message: "User registered Successfully" });



    } catch (error) {
        res.status(500).json({ error: error.message });

    }
}

export const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: "Invalid email or Password" });


        }
        const isMatch = await comparePassword(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: "Invalid email or Password" });

        }
        const token = generateToken({ id: user._id, email: user.email });
        res.json({ message: "Login successful!", token });


    } catch (error) {
        res.status(500).json({ error: error.message })

    }

}
export const profile = (req, res) => {
    res.json({
        message: "Welcome tp Your Profile",
        user: req.user,
    })
}