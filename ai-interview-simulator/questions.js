const interviewData = {
    roles: ["Software Engineer", "Data Analyst", "Product Manager"],
    analyticalQuestions: [
        "If you had to explain a complex technical concept to a non-technical stakeholder, how would you approach it?",
        "Describe a time when you had to solve a problem with incomplete information. What was your strategy?",
        "How do you prioritize tasks when you have multiple urgent deadlines approaching simultaneously?",
        "If you discovered a critical flaw in a project just hours before its launch, what immediate steps would you take?",
        "Tell me about a time you failed or made a significant mistake. What did you learn from it?",
        "How do you stay updated with rapidly changing technology, and how do you decide which new skills to learn?"
    ],
    technicalQuestions: {
        "Software Engineer": [
            "Can you explain the difference between REST and GraphQL, and when you would choose one over the other?",
            "How do you handle memory leaks in a web application?",
            "Describe the principles of SOLID design. Can you give an example of how you've applied one of them?",
            "What is the Event Loop in JavaScript, and how does it handle asynchronous operations?",
            "How would you optimize a slow-performing SQL query that joins multiple large tables?",
            "Explain the concept of microservices architecture compared to a monolithic architecture.",
            "What are the key differences between SQL and NoSQL databases?",
            "How do you ensure the security of a web application against common vulnerabilities like XSS and CSRF?",
            "Walk me through your process of debugging a complex issue in a production environment."
        ],
        "Data Analyst": [
            "Explain the difference between supervised and unsupervised machine learning.",
            "How do you handle missing or corrupted data in a dataset?",
            "Can you describe a time when your data analysis led to a significant business decision?",
            "What is a p-value, and how do you interpret it in the context of A/B testing?",
            "How would you explain the concept of standard deviation to someone without a statistical background?",
            "What are the most common pitfalls to avoid when creating data visualizations?",
            "Explain the difference between a left join and an inner join in SQL.",
            "How do you determine which features are most important in a predictive model?",
            "Describe your process for cleaning and preparing a raw dataset for analysis."
        ],
        "Product Manager": [
            "How do you say 'no' to a feature request from a key stakeholder or major customer?",
            "Describe your framework for prioritizing features in a product roadmap.",
            "How do you balance technical debt with the need to ship new features quickly?",
            "What metrics do you track to determine if a new product launch was successful?",
            "Tell me about a time when user feedback completely changed your product strategy.",
            "How do you align a cross-functional team (engineering, design, marketing) around a common goal?",
            "What is your approach to conducting user research and gathering actionable insights?",
            "How do you handle a situation where engineering estimates a feature will take twice as long as you expected?",
            "Describe the difference between Agile and Waterfall methodologies. When is each appropriate?"
        ]
    }
};

export default interviewData;
