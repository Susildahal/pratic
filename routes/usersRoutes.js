import {createusers ,loginusers} from "../controllers/usersContollers.js"
import express from "express"

const userrouter = express.Router();

userrouter.post("/", createusers);
userrouter.post("/login", loginusers);

export default userrouter;