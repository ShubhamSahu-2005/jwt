import bcrypt from "bcryptjs";

export const hashPassword = async (plainPassword) => {
    return await bcrypt.hash(plainPassword, 10)
};
export const comparePassword = async (plainPassword, hashPassword) => {
    return await bcrypt.compare(plainPassword, hashPassword);
}
