import User from "../models/usersModels.js"
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken"

const createusers = async (req,resp) => {
    try {
        const { name, email, password } = req.body;
        console.log( "users was created with data:", req.body);
        const hashedPassword = await bcrypt.hash(password, 10);
        const user = new User({ name, email, password: hashedPassword });
        await user.save();
        resp.status(201).json(user);
    } catch (error) {
        console.error("Error creating user:", error);
        resp.status(400).json({ error: error.message });
    }
}
 const loginusers = async (req,resp) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if (!user) {
            return resp.status(400).json({ error: "Invalid credentials" });
        }
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return resp.status(400).json({ error: "Invalid credentials" });
        }
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "1h" });
        resp.json({ token });
    } catch (error) {
        console.error("Error logging in user:", error);
        resp.status(400).json({ error: error.message });
    }
    
 }

 const deleteusers = async (req,resp) => {
    try {
const {id } = req.params;
const userexist = await User.findById(id)
if (!userexist) {
    return resp.status(404).json({ error: "User not found" });
}
else {
    await User.findByIdAndDelete(id);
    resp.json({ message: "User deleted successfully" });
}
  
    } catch (error) {
        console.error("Error deleting user:", error);
        resp.status(400).json({ error: error.message });
    }

    
 }


 const updateusers = async (req,resp) => {
    try {
        const { id } = req.params;
        const { name, email } = req.body;
        const user = await User.findByIdAndUpdate(id, { name, email }, { new: true });
        if (!user) {
            return resp.status(404).json({ error: "User not found" });
        }
        resp.json(user);
    } catch (error) {
        console.error("Error updating user:", error);
        resp.status(400).json({ error: error.message });
    }
}

const logout = async (req,resp) => {
    try {
        
    } catch (error) {
        
    }
    
}




export { createusers, loginusers, deleteusers, updateusers };