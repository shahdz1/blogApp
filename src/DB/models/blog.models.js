import { DataTypes } from "sequelize";
import { sequelize } from "../connection.db.js";
import { UserModel } from "./user.models.js";

export const BlogModel = sequelize.define("Blog", {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
        field: "B_id"
    },
    title: {
        type: DataTypes.STRING,
        allowNull: false,
        field: "B_title"
    },
    content: {
        type: DataTypes.STRING,
        allowNull: false,
        field: "B_content"
    },
    author: {
        type: DataTypes.INTEGER,
        allowNull: false,
        field: "B_author"
    },
}
);

UserModel.hasMany(BlogModel, {
    foreignKey: "B_author",
    onDelete: "cascade",
    onUpdate: "restrict"
})
BlogModel.belongsTo(UserModel, {
    foreignKey: "B_author",
    onDelete: "cascade",
    onUpdate: "restrict"
})