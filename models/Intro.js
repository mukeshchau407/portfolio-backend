import mongoose from "mongoose";

const introSchema = new mongoose.Schema(
  {
    greeting: { type: String, required: true, default: "Namaste(); I'm" },
    name: { type: String, required: true, default: "Mukesh Chaudhary" },
    role: {
      type: [String],
      required: true,
      default: [
        "Full Stack Developer",
        "MERN Stack Developer",
        "UI/UX Designer",
      ],
    },
    description: {
      type: String,
      required: true,
      default:
        "I create beautiful, functional, and user-centered digital experiences. Passionate about clean code, innovative design, and turning ideas into reality.",
    },
    email: { type: String, required: true, default: "chumukesh5@gmail.com" },
    music: { type: String, required: true },
  },
  { timestamps: true }
);

const Intro = mongoose.model("Intro", introSchema);
