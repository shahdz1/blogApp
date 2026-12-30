import { BlogModel } from "../../DB/models/blog.models.js"
import { UserModel } from "../../DB/models/user.models.js";

export const createBlog = async (body) => {
    const { author, ...blogData } = body;
    const user = await UserModel.findByPk(author)
    if (!user) {
        throw new Error("user not found", { cause: { status: 404 } })
    }
    const blog = await BlogModel.create(body);
    return blog;
}

export const updateBlog = async (id, body) => {
    const blog = await BlogModel.findByPk(id)
    if (!blog) {
        throw new Error("blog not found", { cause: { status: 404 } })
    }
    await blog.update(body);
    return blog;
}

export const getBlogs = async (body) => {
    const blogs = await BlogModel.findAll({
        include: { model: UserModel }
    });
    return blogs;
}

