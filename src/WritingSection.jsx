import { useState } from 'react';
import './WritingSection.css';

const profiles = {
    Substack: 'https://substack.com/@vedantdesai',
    Medium: 'https://medium.com/@vedant050626',
};

const articles = [
    {
        title: 'Hacked the chip!',
        platform: 'Substack',
        topic: 'Hands-on AI',
        date: '2026-10-22',
        dateLabel: 'Oct 22, 2026',
        description: 'Notes from the AWS Trainium chip hackathon.',
        url: 'https://vedantdesai.substack.com/p/hacked-the-chip',
    },
    {
        title: 'Linearisation!',
        platform: 'Substack',
        topic: 'Math & life',
        date: '2026-06-23',
        dateLabel: 'Jun 23, 2026',
        description: 'Another mathematical concept, explored as a life lesson.',
        url: 'https://vedantdesai.substack.com/p/linearisation',
    },
    {
        title: 'Is anything Truly Random? Central Limit Theorem and Life',
        platform: 'Medium',
        topic: 'Probability',
        date: '2026-04-02',
        dateLabel: 'Apr 2, 2026',
        description: 'Reflections on randomness, learning, and the patterns that emerge from everyday decisions.',
        url: 'https://medium.com/@vedant050626/is-anything-truly-random-central-limit-theorem-and-life-6e72b637fd12',
    },
    {
        title: 'The Physical Turing Test: NVIDIA’s Vision for Embodied AI',
        platform: 'Medium',
        topic: 'Embodied AI',
        date: '2025-07-18',
        dateLabel: 'Jul 18, 2025',
        description: 'How simulation and generative models could help robots learn to adapt to the real world.',
        url: 'https://medium.com/@vedant050626/the-physical-turing-test-nvidias-vision-for-embodied-ai-e0b325ad4df1',
    },
    {
        title: 'My First Drone Competition Experience: From Beginner to Podium Finish',
        platform: 'Medium',
        topic: 'Building & learning',
        date: '2025-03-07',
        dateLabel: 'Mar 7, 2025',
        description: 'A personal account of a first drone competition and the journey to a podium finish.',
        url: 'https://medium.com/@vedant050626/my-first-drone-competition-experience-from-beginner-to-podium-finish-1c7b52609016',
    },
    {
        title: 'Understanding Retrieval-Augmented Generation (RAG) with an easy example',
        platform: 'Medium',
        topic: 'Language models',
        date: '2025-02-26',
        dateLabel: 'Feb 26, 2025',
        description: 'An approachable introduction to connecting language models with relevant information.',
        url: 'https://medium.com/@vedant050626/understanding-retrieval-augmented-generation-rag-with-an-easy-example-45ec613055b1',
    },
];

export default function WritingSection() {
    const [platform, setPlatform] = useState('All');
    const visibleArticles = articles.filter(article => platform === 'All' || article.platform === platform);

    return (
        <section className="section writing-section" id="writing" aria-labelledby="writing-title">
            <h2 className="section-title" id="writing-title">Writing</h2>
            <div className="writing-panel">
                <div className="writing-intro">
                    <div>
                        <p className="writing-eyebrow">On Substack & Medium</p>
                        <h3>Ideas beyond the code.</h3>
                        <p className="writing-description">Exploring machine learning, embodied intelligence, mathematics, creativity, and the questions of understanding and safety that emerge as AI systems become more capable.</p>
                    </div>
                    <div className="writing-profiles" aria-label="Writing profiles">
                        {Object.entries(profiles).map(([name, url]) => (
                            <a key={name} href={url} target="_blank" rel="noopener noreferrer">
                                {name} <span aria-hidden="true">↗</span><span className="writing-sr-only"> (opens in a new tab)</span>
                            </a>
                        ))}
                    </div>
                </div>
                <div className="writing-toolbar">
                    <div className="writing-filters" role="group" aria-label="Filter articles by platform">
                        {['All', ...Object.keys(profiles)].map(name => (
                            <button key={name} type="button" aria-pressed={platform === name} onClick={() => setPlatform(name)}>
                                {name === 'All' ? 'All articles' : name}
                            </button>
                        ))}
                    </div>
                    <p className="writing-count" role="status">{visibleArticles.length} selected articles</p>
                </div>
                <ul className="writing-grid">
                    {visibleArticles.map(article => (
                        <li className="writing-float" key={article.url}>
                            <a className="writing-card" href={article.url} target="_blank" rel="noopener noreferrer">
                                <div className="writing-card-meta">
                                    <span className={`writing-platform writing-platform-${article.platform.toLowerCase()}`}>{article.platform}</span>
                                    <time dateTime={article.date}>{article.dateLabel}</time>
                                </div>
                                <span className="writing-topic">{article.topic}</span>
                                <h4>{article.title}</h4>
                                <p>{article.description}</p>
                                <span className="writing-read">Read article <span aria-hidden="true">↗</span><span className="writing-sr-only"> (opens in a new tab)</span></span>
                            </a>
                        </li>
                    ))}
                </ul>
                <p className="writing-footnote">A selection from my writing. Explore the full archives on <a href={profiles.Substack} target="_blank" rel="noopener noreferrer">Substack<span className="writing-sr-only"> (opens in a new tab)</span></a> and <a href={profiles.Medium} target="_blank" rel="noopener noreferrer">Medium<span className="writing-sr-only"> (opens in a new tab)</span></a>.</p>
            </div>
        </section>
    );
}
