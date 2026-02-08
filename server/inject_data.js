const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const { Topic, Problem } = require('./models/Topic');
const User = require('./models/User');

dotenv.config();

const questions = [
    {
        topic: "Arrays",
        title: "Container With Most Water",
        difficulty: "Medium",
        leetcodeLink: "https://leetcode.com/problems/container-with-most-water/",
        youtubeLink: "https://www.youtube.com/watch?v=UuiTKBwPgAo"
    },
    {
        topic: "Binary Tree",
        title: "Maximum Depth of Binary Tree",
        difficulty: "Easy",
        leetcodeLink: "https://leetcode.com/problems/maximum-depth-of-binary-tree/",
        youtubeLink: "https://www.youtube.com/watch?v=hTM3phVI6TM"
    },
    {
        topic: "Binary Tree",
        title: "Binary Tree Level Order Traversal",
        difficulty: "Medium",
        leetcodeLink: "https://leetcode.com/problems/binary-tree-level-order-traversal/",
        youtubeLink: "https://www.youtube.com/watch?v=6Zny88aM4xs"
    },
    {
        topic: "Graph",
        title: "Course Schedule",
        difficulty: "Medium",
        leetcodeLink: "https://leetcode.com/problems/course-schedule/",
        youtubeLink: "https://www.youtube.com/watch?v=EgI5nU9etnU"
    },
    {
        topic: "Heap",
        title: "Top K Frequent Elements",
        difficulty: "Medium",
        leetcodeLink: "https://leetcode.com/problems/top-k-frequent-elements/",
        youtubeLink: "https://www.youtube.com/watch?v=YPTqKIgVk-k"
    },
    {
        topic: "Linked List",
        title: "Merge Two Sorted Lists",
        difficulty: "Easy",
        leetcodeLink: "https://leetcode.com/problems/merge-two-sorted-lists/",
        youtubeLink: "https://www.youtube.com/watch?v=GfRQvf7MB3k"
    },
    {
        topic: "Matrix",
        title: "Set Matrix Zeroes",
        difficulty: "Medium",
        leetcodeLink: "https://leetcode.com/problems/set-matrix-zeroes/",
        youtubeLink: "https://www.youtube.com/watch?v=T41rL0LayzE"
    },
    {
        topic: "String",
        title: "Longest Palindromic Substring",
        difficulty: "Medium",
        leetcodeLink: "https://leetcode.com/problems/longest-palindromic-substring/",
        youtubeLink: "https://www.youtube.com/watch?v=xyIQiH27P6Y"
    },
    {
        topic: "Dynamic Programming",
        title: "Coin Change",
        difficulty: "Medium",
        leetcodeLink: "https://leetcode.com/problems/coin-change/",
        youtubeLink: "https://www.youtube.com/watch?v=H9bfqozjoqs"
    },
    {
        topic: "Bit Manipulation",
        title: "Number of 1 Bits",
        difficulty: "Easy",
        leetcodeLink: "https://leetcode.com/problems/number-of-1-bits/",
        youtubeLink: "https://www.youtube.com/watch?v=5Km3utixwZs"
    }
];

const injectData = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB Connected');

        // Add problems and update topics
        for (const q of questions) {
            let topic = await Topic.findOne({ title: q.topic });
            if (!topic) {
                topic = new Topic({ title: q.topic, description: `Problems related to ${q.topic}` });
                await topic.save();
            }

            const problem = new Problem({
                ...q,
                isActive: true
            });
            await problem.save();

            topic.problems.push(problem._id);
            await topic.save();
            console.log(`Added problem: ${q.title} to topic: ${q.topic}`);
        }

        // Add Admin User
        const adminEmail = 'admin@example.com';
        const adminPassword = 'Admin@123';

        let admin = await User.findOne({ email: adminEmail });
        if (!admin) {
            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash(adminPassword, salt);

            admin = new User({
                name: 'Admin User',
                email: adminEmail,
                password: hashedPassword,
                role: 'admin'
            });
            await admin.save();
            console.log(`Admin user created: ${adminEmail}`);
        } else {
            console.log(`Admin user already exists: ${adminEmail}`);
        }

        console.log('Data Injection Completed Successfully');
        process.exit();
    } catch (err) {
        console.error('Error during data injection:', err);
        process.exit(1);
    }
};

injectData();
