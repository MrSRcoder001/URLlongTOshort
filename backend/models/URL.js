import mongoose from "mongoose";
const Schema = mongoose.Schema;
const URLSchema = new Schema({
    websiteName: {
        type: String
    },
    originalUrl: {
        type: String
    },
    shortUrl: {
        type: String
    },
    createdAt: {
        type: Date
    }
});
export const url = mongoose.model('urldata', URLSchema);