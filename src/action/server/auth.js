"use server";

import { dbConnect } from "@/lib/dbConnect";
import bcrypt from "bcryptjs"

export const postUser = async (paylod) => {
    console.log(paylod)

    // check user allready exist 
    const isUserExist = await dbConnect("users").findOne({ email: paylod.email })
    if (isUserExist) {
        return {
            success: false,
            message: "user allready exist"
        }
    }

    // create new user

    const hashpassword = await bcrypt.hash(paylod.password, 10);
    const newUser = {
        ...paylod,
        createdAt: new Date().toISOString(),
        role: "user",
        password: hashpassword
    }
    console.log(newUser);

    // store in db
    const result = await dbConnect("users").insertOne(newUser)
    if (result.acknowledged) {
        return {
            success: true,
            message: `user created ${result.insertedId.toString()}`
        }
    }
}