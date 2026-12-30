import { Router } from "express"
import * as blogService from "./blog.service.js"
import { successResponse } from "../../Common/index.js"
const router = Router()

/// create blog ////
router.post("/", async (req, res) => {
    const data = await blogService.createBlog(req.body)
    return successResponse(res, 201, data)
})

/// update blog ////
router.patch("/:id", async (req, res) => {
    const data = await blogService.updateBlog(req.params.id, req.body)
    return successResponse(res, 201, data)
})

///// get all blogs ////
router.get("/", async (req, res) => {
    const data = await blogService.getBlogs()
    return successResponse(res, 201, data)
})
export default router;