import { createUser } from "../models/userModel.js";

export const addUser = async (req, res) => {
  try {
    const { name, email } = req.body;

    const result = await createUser(name, email);

    // result:  ResultSetHeader {
    //   fieldCount: 0,
    //   affectedRows: 1,
    //   insertId: 2,
    //   info: '',
    //   serverStatus: 2,
    //   warningStatus: 0,
    //   changedRows: 0
    // }

    res.status(201).json({
      message: "User created successfully",
      id: result.insertId,
      name,
      email,
    });
  } catch (error) {
    req.status(500).json({
      message: "Failed to create user",
    });
  }
};
