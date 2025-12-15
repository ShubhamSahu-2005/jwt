import { verifyToken } from "../services/jwtService";

const authMiddleWare = (req, res, next) => {
    const authHeader = req.headers["authorization"];
    if (!authHeader) {
        return res.status(401).json({ message: "Unauthorized,No token provided" });

    }


}
export default authMiddleWare;