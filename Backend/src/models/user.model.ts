import mongoose from 'mongoose';


type UserType = {
  _id?: mongoose.Types.ObjectId;
  username: string;
  email: string;
  password: string;
  role?: 'user';
  createdAt?: Date;
  updatedAt?: Date;
};


const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      default: 'user',
    }
  },
  { timestamps: true }
);


const User = mongoose.model<UserType>('User', userSchema);


export { User, UserType }; 
