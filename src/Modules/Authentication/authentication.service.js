import { UserModel } from "../../DB/models/user.models.js"

export const signup = async (body) => {
    const { firstName, lastName, gender, email, password } = body;
    const userExist = await UserModel.findOne({ where: { email } });
    if (userExist) {
        throw new Error("email already exists", { cause: { status: 409 } })
    }
    const user = await UserModel.create({ firstName, lastName, gender, email, password })
    return user;
}

export const login = async (body) => {
    const { email, password } = body
    const user = await UserModel.findOne({
        where: { email, password },
        attributes: { exclude: "password" }
    });
    if (!user) {
        throw new Error("invalid data", { cause: { status: 404 } })
    }
    return user
}