// import mongoose from "mongoose";

// const assignmentSchema = new mongoose.Schema(
//   {
//     title: { type: String, required: true },
//     description: String,
//     dueDate: { type: Date, required: true },
//     maxMarks: Number,
//     createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },

//     // Which students can upload
//     assignedTo: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
//   },
//   { timestamps: true }
// );

// export default mongoose.model("Assignment", assignmentSchema);



import mongoose from "mongoose";

const assignmentSchema = new mongoose.Schema(
  {
    title: String,
    description: String,
    fileUrl: String,
    startDate: Date,
    endDate: Date,
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
  },
  { timestamps: true }
);

export default mongoose.model("Assignment", assignmentSchema);
