const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const User = require('../models/User');

// @route   PUT api/user/progress
// @desc    Update problem completion status
// @access  Private
router.put('/progress', auth, async (req, res) => {
    const { problemId, isCompleted } = req.body;

    try {
        const user = await User.findById(req.user.id);

        if (isCompleted) {
            // Add to completed if not already there
            if (!user.completedProblems.includes(problemId)) {
                user.completedProblems.push(problemId);
            }
        } else {
            // Remove from completed
            user.completedProblems = user.completedProblems.filter(
                id => id.toString() !== problemId
            );
        }

        await user.save();
        res.json(user.completedProblems);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   GET api/user/progress
// @desc    Get completed problems
// @access  Private
router.get('/progress', auth, async (req, res) => {
    try {
        const user = await User.findById(req.user.id);
        res.json(user.completedProblems);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

const { Problem } = require('../models/Topic');

// @route   GET api/user/analytics
// @desc    Get all users with progress stats
// @access  Private (Admin)
router.get('/analytics', auth, async (req, res) => {
    if (req.user.role !== 'admin') {
        return res.status(403).json({ msg: 'Authorization denied' });
    }

    try {
        const users = await User.find()
            .select('-password')
            .populate('completedProblems');

        const analytics = users.map(user => {
            const completed = user.completedProblems;
            const easy = completed.filter(p => p.difficulty === 'Easy').length;
            const medium = completed.filter(p => p.difficulty === 'Medium').length;
            const tough = completed.filter(p => p.difficulty === 'Tough').length;

            return {
                _id: user._id,
                name: user.name,
                email: user.email,
                totalSolved: completed.length,
                easy,
                medium,
                tough
            };
        });

        res.json(analytics);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
