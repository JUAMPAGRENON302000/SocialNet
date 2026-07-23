import mongoose from 'mongoose'

export const connectDb = async () => {
 try {
    await mongoose.connect('mongodb://localhost/merndb')
    console.log("<<<<db connectd")
 } catch (error) {
    console.log(error)
 }
};