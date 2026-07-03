const OpenAI = require("openai");
const Chat = require("../models/Chat");

const askQuestion = async (req, res) => {
    try{
        const client = new OpenAI({
            apiKey: process.env.OPENAI_KEY?.trim(),
            baseURL: "https://openrouter.ai/api/v1"
        });
          const { question } = req.body;
          if (!question) {
            return res.status(401).json({
              success: false,
              message: "Question is required",
            });
          }

          const response = await client.chat.completions.create({
            model: "openai/gpt-4o-mini",
            messages: [
                {
                    role: "system",
                    content: "You are a helpful assistant that provides answers to students' doubts."
                },
                {
                    role: "user",
                    content: question
                }
            ]
          });

            const answer = response.choices[0].message.content;
            const chat = await Chat.create({ question, answer });

            res.status(201).json({
                success: true,
                message: "Answer generated successfully",
                data: chat
            });
} 
    catch (err){
        console.log("Unable to solve doubt",err);
        res.status(500).json({
            success: false,
            message: "Failed to generate answer",
            error:err.message
        });
    }
};


const getAllChats = async (req, res) => {
    try {
        const chats = await Chat.find().sort({ createdAt: -1 });
        res.status(201).json({
            success: true,
            message: "Chats fetched successfully",
            chats 
        });
    }
    catch(err){
        console.log("Unable to fetch chats",err);
        res.status(500).json({
            success: false,
            message: "Failed to fetch chats",
        });
    }
};  

module.exports = { askQuestion, getAllChats };