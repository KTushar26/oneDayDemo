import mongoose from 'mongoose';

type UserSessionType = {
  _id?: mongoose.Types.ObjectId;
  userId: mongoose.Types.ObjectId;
  token: string;
  status?: 'active' | 'expired';
  createdAt?: Date;
  expiresAt: Date;
};

const userSessionSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    token: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ['active', 'expired'],
      default: 'active',
    },
    expiresAt: {
      type: Date,
      required: true,
    },
  },
  { timestamps: true }
);

const UserSession = mongoose.model<UserSessionType>('UserSession', userSessionSchema);

export { UserSession, UserSessionType };
