const mongoose = require('mongoose');
const dotenv = require('dotenv');
const { Topic, Problem } = require('./models/Topic');

dotenv.config();

const seedData = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB Connected');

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
                    { title: "Product of Array Except Self", difficulty: "Medium", leetcodeLink: "https://leetcode.com/problems/product-of-array-except-self/", youtubeLink: "https://youtube.com/watch?v=tSRFtR3pv74" },
                    { title: "Maximum Subarray", difficulty: "Medium", leetcodeLink: "https://leetcode.com/problems/maximum-subarray/", youtubeLink: "" }
                ]
            },
            {
                title: "Strings",
                description: "String manipulation problems",
                problems: [
                    { title: "Valid Anagram", difficulty: "Easy", leetcodeLink: "https://leetcode.com/problems/valid-anagram/", youtubeLink: "https://youtube.com/watch?v=9UtInBqnCgA" },
                    { title: "Valid Palindrome", difficulty: "Easy", leetcodeLink: "https://leetcode.com/problems/valid-palindrome/", youtubeLink: "" },
                    { title: "Longest Substring Without Repeating Characters", difficulty: "Medium", leetcodeLink: "https://leetcode.com/problems/longest-substring-without-repeating-characters/", youtubeLink: "https://youtube.com/watch?v=wiGpQwOflow" }
                ]
            },
            {
                title: "Linked List",
                description: "Linked List problems",
                problems: [
                    { title: "Reverse Linked List", difficulty: "Easy", leetcodeLink: "https://leetcode.com/problems/reverse-linked-list/", youtubeLink: "" },
                    { title: "Linked List Cycle", difficulty: "Easy", leetcodeLink: "https://leetcode.com/problems/linked-list-cycle/", youtubeLink: "" }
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

        console.log('Data Seeded Successfully');
        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

seedData();
