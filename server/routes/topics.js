const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { Topic, Problem } = require('../models/Topic');

// @route   GET api/topics
// @desc    Get all topics with problems
// @access  Public (or Private? Let's keep public so people can see what's there)
router.get('/', async (req, res) => {
    try {
        const topics = await Topic.find().populate('problems');
        res.json(topics);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   POST api/topics/seed
// @desc    Seed default topics
// @access  Public (Should be protected or admin only in real app, but for this assignment it's fine)
router.post('/seed', async (req, res) => {
    try {
        // Clear existing
        await Topic.deleteMany({});
        await Problem.deleteMany({});

        const sampleData = [
            {
                title: "Arrays",
                description: "Fundamental array problems",
                problems: [
                    { title: "Two Sum", difficulty: "Easy", leetcodeLink: "https://leetcode.com/problems/two-sum/", youtubeLink: "https://youtube.com/watch?v=KLlXCFvuS0" },
                    { title: "Best Time to Buy and Sell Stock", difficulty: "Easy", leetcodeLink: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/", youtubeLink: "https://youtube.com/watch?v=1pjPOFB" },
                    { title: "Product of Array Except Self", difficulty: "Medium", leetcodeLink: "https://leetcode.com/problems/product-of-array-except-self/", youtubeLink: "https://youtube.com/watch?v=tSRFtR3pv74" }
                ]
            },
            {
                title: "Strings",
                description: "String manipulation problems",
                problems: [
                    { title: "Valid Anagram", difficulty: "Easy", leetcodeLink: "https://leetcode.com/problems/valid-anagram/", youtubeLink: "https://youtube.com/watch?v=9UtInBqnCgA" },
                    { title: "Longest Substring Without Repeating Characters", difficulty: "Medium", leetcodeLink: "https://leetcode.com/problems/longest-substring-without-repeating-characters/", youtubeLink: "https://youtube.com/watch?v=wiGpQwOflow" }
                ]
            }
        ];

        for (const topicData of sampleData) {
            const problems = [];
            for (const prob of topicData.problems) {
                const newProb = new Problem({ ...prob, topic: topicData.title });
                await newProb.save();
                problems.push(newProb._id);
            }

            const newTopic = new Topic({
                title: topicData.title,
                description: topicData.description,
                problems: problems
            });
            await newTopic.save();
        }

        res.json({ msg: 'Data Seeded Successfully' });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   POST api/topics
// @desc    Create a new topic
// @access  Private (Admin)
router.post('/', auth, async (req, res) => {
    if (req.user.role !== 'admin') {
        return res.status(403).json({ msg: 'Authorization denied' });
    }

    const { title, description } = req.body;

    try {
        const newTopic = new Topic({
            title,
            description,
            problems: []
        });

        const topic = await newTopic.save();
        res.json(topic);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   PUT api/topics/:id
// @desc    Update a topic
// @access  Private (Admin)
router.put('/:id', auth, async (req, res) => {
    if (req.user.role !== 'admin') {
        return res.status(403).json({ msg: 'Authorization denied' });
    }

    const { title, description } = req.body;

    try {
        let topic = await Topic.findById(req.params.id);

        if (!topic) return res.status(404).json({ msg: 'Topic not found' });

        topic.title = title || topic.title;
        topic.description = description || topic.description;

        await topic.save();
        res.json(topic);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   DELETE api/topics/:id
// @desc    Delete a topic
// @access  Private (Admin)
router.delete('/:id', auth, async (req, res) => {
    if (req.user.role !== 'admin') {
        return res.status(403).json({ msg: 'Authorization denied' });
    }

    try {
        // Use deleteOne() instead of remove() which is deprecated
        const topic = await Topic.findById(req.params.id);

        if (!topic) return res.status(404).json({ msg: 'Topic not found' });

        await Topic.deleteOne({ _id: req.params.id });

        // Also remove associated problems? strictly speaking yes, but for now just topic
        await Problem.deleteMany({ topic: topic.title });

        res.json({ msg: 'Topic removed' });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   POST api/topics/problems
// @desc    Create a new problem and add to a topic
// @access  Private (Admin)
router.post('/problems', auth, async (req, res) => {
    if (req.user.role !== 'admin') {
        return res.status(403).json({ msg: 'Authorization denied' });
    }

    const { title, topic: topicTitle, difficulty, leetcodeLink, youtubeLink, articleLink } = req.body;

    try {
        // Find the topic first
        const topic = await Topic.findOne({ title: topicTitle });
        if (!topic) {
            return res.status(404).json({ msg: 'Topic not found' });
        }

        const newProblem = new Problem({
            title,
            topic: topicTitle,
            difficulty,
            leetcodeLink,
            youtubeLink,
            articleLink
        });

        const problem = await newProblem.save();

        // Add problem to topic's problem list
        topic.problems.push(problem._id);
        await topic.save();

        res.json(problem);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   PUT api/topics/problems/:id
// @desc    Update a problem
// @access  Private (Admin)
router.put('/problems/:id', auth, async (req, res) => {
    if (req.user.role !== 'admin') {
        return res.status(403).json({ msg: 'Authorization denied' });
    }

    const { title, topic: topicTitle, difficulty, leetcodeLink, youtubeLink, articleLink } = req.body;

    try {
        let problem = await Problem.findById(req.params.id);
        if (!problem) return res.status(404).json({ msg: 'Problem not found' });

        // If topic changed, we need to update the references
        if (topicTitle && problem.topic !== topicTitle) {
            // Remove from old topic
            await Topic.updateOne({ title: problem.topic }, { $pull: { problems: problem._id } });

            // Add to new topic
            const newTopic = await Topic.findOne({ title: topicTitle });
            if (newTopic) {
                newTopic.problems.push(problem._id);
                await newTopic.save();
            }
        }

        problem.title = title || problem.title;
        problem.topic = topicTitle || problem.topic;
        problem.difficulty = difficulty || problem.difficulty;
        problem.leetcodeLink = leetcodeLink || problem.leetcodeLink;
        problem.youtubeLink = youtubeLink || problem.youtubeLink;
        problem.articleLink = articleLink || problem.articleLink;

        await problem.save();
        res.json(problem);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   DELETE api/topics/problems/:id
// @desc    Delete a problem
// @access  Private (Admin)
router.delete('/problems/:id', auth, async (req, res) => {
    if (req.user.role !== 'admin') {
        return res.status(403).json({ msg: 'Authorization denied' });
    }

    try {
        const problem = await Problem.findById(req.params.id);
        if (!problem) return res.status(404).json({ msg: 'Problem not found' });

        // Remove from topic
        await Topic.updateOne({ title: problem.topic }, { $pull: { problems: problem._id } });

        await Problem.deleteOne({ _id: req.params.id });

        res.json({ msg: 'Problem removed' });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   GET api/topics/problems
// @desc    Get all problems
// @access  Public (or Private Admin)
router.get('/problems/all', async (req, res) => {
    try {
        const problems = await Problem.find();
        res.json(problems);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

const User = require('../models/User');

// @route   GET api/topics/stats
// @desc    Get dashboard statistics
// @access  Private (Admin)
router.get('/stats', auth, async (req, res) => {
    if (req.user.role !== 'admin') {
        return res.status(403).json({ msg: 'Authorization denied' });
    }

    try {
        const totalUsers = await User.countDocuments();
        const totalTopics = await Topic.countDocuments();
        const totalProblems = await Problem.countDocuments();

        // Get top 5 users by solved count
        const topUsers = await User.find()
            .select('name email completedProblems')
            .lean();

        const topPerformers = topUsers
            .map(u => ({
                name: u.name,
                email: u.email,
                solved: u.completedProblems.length
            }))
            .sort((a, b) => b.solved - a.solved)
            .slice(0, 5);

        // Get popular problems (top 5 by solver count)
        const problems = await Problem.find().lean();
        const problemSolveCounts = {};

        topUsers.forEach(user => {
            user.completedProblems.forEach(pId => {
                const idStr = pId.toString();
                problemSolveCounts[idStr] = (problemSolveCounts[idStr] || 0) + 1;
            });
        });

        const popularProblems = problems
            .map(p => ({
                title: p.title,
                topic: p.topic,
                difficulty: p.difficulty,
                solves: problemSolveCounts[p._id.toString()] || 0
            }))
            .sort((a, b) => b.solves - a.solves)
            .slice(0, 5);

        res.json({
            totalUsers,
            totalTopics,
            totalProblems,
            topPerformers,
            popularProblems
        });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
