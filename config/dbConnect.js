import mongoose from 'mongoose';

export const connectDB = () => {
  let DB_URI = process.env.DB_URI;

  mongoose
    .connect(DB_URI)
    .then((con) => {
      console.log(
        `MongoDB Dattabase connected with HOST: ${con?.connection?.host}`
      );
    })
    .catch((err) => {
      console.log(err);
    });
};
