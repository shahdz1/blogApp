import { DataTypes } from "sequelize";
import { sequelize } from "../connection.db.js";
export const UserModel = sequelize.define("User",
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
            allowNull: false,
            field: "U_id"
        },
        firstName: {
            type: DataTypes.STRING,
            allowNull: false,
            field: "U_firstName",
            validate: {
                len: {
                    msg: " name must be at least 3 and most 25",
                    args: [3, 25]
                }

            }
        },
        lastName: {
            type: DataTypes.STRING,
            allowNull: false,
            field: "U_lastName",
            validate: {
                len: {
                    msg: " name must be at least 3 and most 25",
                    args: [3, 25]
                }
            }
        },
        fullName: {
            type: DataTypes.VIRTUAL,
            get() {
                return `${this.getDataValue("firstName")} ${this.getDataValue("lastName")}`
            },
            set(value) {
                const [firstName, lastName] = value.split(" ");
                this.setDataValue("firstName", firstName);
                this.setDataValue("lastName", lastName);
            }
        },
        email: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true,
            field: "U_email",
            validate: {
                isEmail: { msg: " email must be valid" }
            }
        },
        password: {
            type: DataTypes.STRING,
            allowNull: false,
            field: "U_password",
            validate: {
                checkLen(val) {
                    if (val.length < 3) {
                        throw new Error("password must be at least 3 char")
                    }
                }
            }
        },
        gender: {
            type: DataTypes.ENUM("male", "female", "other"),
            defaultValue: "male",
            allowNull: false,
            field: "U_gender",
            validate: {
                isIn: {
                    args: [["male", "female"]],
                    msg: "must be female or male"
                }
            }
        },

    }, {
    timestamps: true
})