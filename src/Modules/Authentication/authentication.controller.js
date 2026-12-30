import { Router } from "express"
import * as authService from "./authentication.service.js"
import { successResponse } from "../../Common/index.js"
const router = Router()

router.post("/signup", async (req, res) => {
    const message = await authService.signup(req.body)
    return successResponse(res, 201, message)
})

router.post("/signin", async (req, res) => {
    const data = await authService.login(req.body)
    return successResponse(res, 200, "login successfully", data)
})

export default router;