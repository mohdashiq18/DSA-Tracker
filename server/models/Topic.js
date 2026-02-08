const mongoose = require('mongoose');

const ProblemSchema = new mongoose.Schema({
    title: { type: String, required: true },
    topic: { type: String, required: true }, // e.g., "Arrays"
    difficulty: {
        type: String,
        enum: ['Easy', 'Medium', 'Tough'],
        required: true
    },
    youtubeLink: { type: String },
    leetcodeLink: { type: String },
    articleLink: { type: String },
    isActive: { type: Boolean, default: true }
});

const TopicSchema = new mongoose.Schema({
    title: { type: String, required: true, unique: true },
    description: { type: String },
    problems: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Problem' }]
});

const Problem = mongoose.model('Problem', ProblemSchema);
const Topic = mongoose.model('Topic', TopicSchema);

module.exports = { Problem, Topic };
