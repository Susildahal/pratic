import {createusers ,loginusers ,deleteusers ,updateusers} from "../controllers/usersContollers.js"
import express from "express"

const userrouter = express.Router();

userrouter.post("/", createusers);
userrouter.post("/login", loginusers);
userrouter.delete("/:_id", deleteusers);
userrouter.put("/:_id", updateusers);

export default userrouter;