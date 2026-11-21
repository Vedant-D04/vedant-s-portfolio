import './ResearchPage.css';

const currentResearch = [
    {
        id: 'assembly-aware-codegen',
        title: 'Assembly-Aware LLM Code Generation',
        description: 'Can a language model write correct C++ that compiles to fewer instructions? I use CodeNet problems to compare generated solutions against human-written baselines, checking correctness with test cases and counting static assembly instructions. I’m evaluating LoRA fine-tuning and exploring instruction count as a reward for reinforcement learning.',
    },
    {
        id: 'cross-embodiment',
        title: 'Cross-Embodiment Robot Learning',
        description: 'Can a control policy transfer to a humanoid it never saw in training? I’m exploring a shared geometric representation for motion goals, with each robot’s kinematics, balance, and contact dynamics determining which motions are feasible. The planned experiment trains on two humanoids and tests the frozen policy on a third.',
    },
    {
        id: 'vla-action-repetition',
        title: 'Action Repetition in VLA Models',
        description: 'How often do vision–language–action models generate similar actions? I’m analyzing OpenVLA rollouts on LIBERO to identify repeatable action patterns. I plan to test whether a lightweight classifier can handle common actions, with autoregressive decoding for rarer cases, and measure the impact on inference latency and task success.',
    },
];

export default function ResearchPage() {
    return (
        <main className="research-page">
            <section className="section research-current" aria-labelledby="research-title">
                <header className="research-header">
                    <h1 id="research-title">Research</h1>
                    <h2>Current research</h2>
                </header>
                <div className="research-clouds">
                    {currentResearch.map(({ id, title, description }) => (
                        <article className="research-cloud" key={id} aria-labelledby={id}>
                            <h3 id={id}>{title}</h3>
                            <p>{description}</p>
                        </article>
                    ))}
                </div>
            </section>

            <section className="section research-previous" id="publications" aria-labelledby="publications-title">
                <h2 className="section-title" id="publications-title">Publications and Earlier Work</h2>
                <div className="publications-list">
                    <article className="pub-item">
                        <h3 className="pub-title">Comparing 2D Gaussian Splatting and Photogrammetric Meshes for Interactive 3D Reconstruction</h3>
                        <div className="pub-meta">Ongoing research</div>
                        <p className="pub-desc">Compared meshes derived from 2D Gaussian splatting with conventional photogrammetric meshes across three image datasets. Observed depth-biased holes on glossy dark surfaces in 2D Gaussian splatting and found that geometry-aware capture reduced occlusion artifacts. Photogrammetry produced more metrically accurate and structurally reliable meshes.</p>
                    </article>
                    <article className="pub-item">
                        <h3 className="pub-title">Neuromorphic World Models</h3>
                        <div className="pub-meta">Paused</div>
                        <p className="pub-desc">Explored V-JEPA–inspired predictive world models built on neuromorphic event-camera data.</p>
                    </article>
                    <article className="pub-item">
                        <h3 className="pub-title">Efficient Facial Emotion Recognition Using Residual Squeeze-and-Excitation and Enhanced Inception Networks (2026)</h3>
                        <div className="pub-meta">IEEE-associated 9th International Conference on Computational Intelligence in Data Science (ICCIDS)</div>
                        <p className="pub-desc">Proposed a parameter-efficient CNN achieving 93.31% accuracy on the FER2013 dataset.</p>
                        <a className="project-link" href="https://github.com/Vedant-D04/Efficient-Facial-Emotion-Recognition" target="_blank" rel="noopener noreferrer">View facial emotion recognition code on GitHub</a>
                    </article>
                    <article className="pub-item">
                        <h3 className="pub-title">Voice-Signal based Prediction of Parkinson's Disease with Machine Learning Models (2025)</h3>
                        <div className="pub-meta">Co-authored Research Paper</div>
                        <p className="pub-desc">Applied Random Forest, SVM, KNN, XGBoost, Decision Tree, and Naive Bayes with SMOTE-based hyperparameter optimization, achieving 96.6% accuracy on UCI ML Repository voice recordings from 31 individuals.</p>
                    </article>
                    <article className="pub-item">
                        <h3 className="pub-title">Enhancing XAI Accessibility (2025)</h3>
                        <div className="pub-meta">CRC Press Publications (Book Chapter)</div>
                        <p className="pub-desc">Co-authored a book chapter showcasing a Streamlit-based tool using Captum to demonstrate deep learning explainability via Integrated Gradients, Occlusion, Grad-CAM, LIME, and SHAP.</p>
                        <a className="project-link" href="https://github.com/Vedant-D04/UI-for-Captum-features" target="_blank" rel="noopener noreferrer">View the Captum tool on GitHub</a>
                    </article>
                </div>
            </section>
        </main>
    );
}
