import { Router } from "express";

const postRouter = Router();

postRouter.get("/",(req,res)=>res.status(200).json({success:true,message:"all posts!"}));

export default postRouter;