import { BlogModel } from "../../DB/models/blog.models.js";
import { UserModel } from "../../DB/models/user.models.js";

export const profile = async (params) => {
    const { id } = params
    const data = await UserModel.findByPk(id,{
        include:{model: BlogModel}
    });
    return data;
}

export const users = async () => {
    const data = await UserModel.findAll()
    return data;
}

export const deleteUser = async (params) => {
    const { id } = params
    const data = await UserModel.destroy({
        where: {
            id
        }
    })
    return data;
}

export const updateUser = async (params, body) => {
    const { id } = params
    const data = await UserModel.update(body, {
        where: { id }
    })
    return data;
}

// export const searchUser = async (query) => {
//     const { char } = query
//     const findQuery = `SELECT U_email, CONCAT( U_firstName," ",U_lastName) AS fullname FROM users WHERE U_firstName LIKE ?`
//     const [result] = await db.execute(findQuery, [`%${char}%`]);
//     return result;
// }
