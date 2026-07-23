import mongoose from 'mongoose'

const taskSchema = new mongoose.Schema({
    titulo: {
        type: String,
        requited: true,
    } ,
    descripcion:  {
        type: String,
        requited: true,
    } ,
    fecha:  {
        type: Date,
        default: Date.now,
    },
    user:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    }
}, {
    timestamps: true,
})


export default mongoose.model('Task', taskSchema)