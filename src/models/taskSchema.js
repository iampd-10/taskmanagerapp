// This is task schema
import mongoose from 'mongoose';

const taskSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "taskUserdata", required: true },
    task: { type: String, required: true },
    status: { type: String, enum: ['pending', 'in-progress', 'completed'], default: 'pending' },
    dueDate: { type: Date },
    description: { type: String}
}, { timestamps: true });
export default mongoose.model('UsersTask', taskSchema);