import { Router } from "express"
import * as userService from "./user.service.js"
import { successResponse } from "../../Common/index.js"
const router = Router()

//// user by id ///////
router.get("/:id", async (req, res) => {
    const data = await userService.profile(req.params);
    return successResponse(res, 200, data);
})

//// all users /////
router.get("", async (req, res) => {
    const data = await userService.users();
    return successResponse(res, 200, data);
})

/// delete user ///
router.delete("/:id", async (req, res) => {
    await userService.deleteUser(req.params);
    return successResponse(res)
})

/// update user ///
router.patch("/:id", async (req, res) => {
    await userService.updateUser(req.params, req.body);
    return successResponse(res)
})

// router.get("/", async (req, res) => {
//     const data = await userService.searchUser(req.query)
//     return successResponse(res, 200, data)
// })

export default router;