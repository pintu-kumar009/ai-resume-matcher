import mongoose from 'mongoose';

const User = mongoose.model('User', new mongoose.Schema({
  email: { type: String, unique: true, required: true },
  passwordHash: { type: String, required: true }
}));
const Analysis = mongoose.model('Analysis', new mongoose.Schema(
  { userId: { type: String, index: true }, jobTitle: String, score: Number, source: String }, { timestamps: true }));

export const mongoStore = {
  async createUser(email, passwordHash) {
    try {
      return await User.create({ email, passwordHash });
    } catch (e) {
      if (e.code === 11000) return null;
      throw e;
    }
  },
  findUser: (email) => User.findOne({ email }),
  saveAnalysis: (data) => Analysis.create(data),
  history: (userId) => Analysis.find({ userId }).sort({ createdAt: -1 }).limit(10).lean()
};

// For local practice only: everything is lost when the server stops.
export function memoryStore() {
  const users = new Map();
  const analyses = [];
  return {
    async createUser(email, passwordHash) {
      if (users.has(email)) return null;
      const user = { id: String(users.size + 1), email, passwordHash };
      users.set(email, user);
      return user;
    },
    findUser: async (email) => users.get(email),
    saveAnalysis: async (data) => { analyses.unshift({ _id: String(analyses.length + 1), ...data }); },
    history: async (userId) => analyses.filter((a) => a.userId === userId).slice(0, 10)
  };
}
