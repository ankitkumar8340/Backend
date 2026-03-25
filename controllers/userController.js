import userModel from "../models/userModel.js";

const showUser = async (req, res)=>{
    const result = await userModel.find();
    res.json(result);
}

const addUser = async (req, res) =>{
    const body = req.body;
    const result = await userModel.create(body);
    res.json(result);
}

export {showUser, addUser};









