import { useState } from 'react';
import { motion } from 'framer-motion';
import './App.css';
import WritingSection from './WritingSection';

const FadeIn = ({ children, delay = 0 }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.6, delay, ease: "easeOut" }}
    >
        {children}
    </motion.div>
);

function App() {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <div className="app">
            {/* Navigation Bar */}
            <nav className="navbar">
                <div className="nav-container">
                    <a href="#hero" className="nav-logo">Vedant Desai</a>
                    <button
                        className={`hamburger ${menuOpen ? 'open' : ''}`}
                        onClick={() => setMenuOpen(!menuOpen)}
                        aria-label="Toggle menu"
                    >
                        <span></span>
                        <span></span>
                        <span></span>
                    </button>
                    <div className={`nav-links ${menuOpen ? 'show' : ''}`}>
                        <a href="#education" onClick={() => setMenuOpen(false)}>Background</a>
                        <a href="#experience" onClick={() => setMenuOpen(false)}>Work</a>
                        <a href="#projects" onClick={() => setMenuOpen(false)}>Projects</a>
                        <a href="#publications" onClick={() => setMenuOpen(false)}>Research</a>
                        <a href="#writing" onClick={() => setMenuOpen(false)}>Writing</a>
                        <a href="#certifications" onClick={() => setMenuOpen(false)}>Awards</a>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="section hero-section" id="hero">
                <div className="hero-container">
                    <div className="hero-info">
                        <FadeIn>
                            <h1 className="hero-name">Vedant Desai</h1>
                        </FadeIn>
                        
                        <FadeIn delay={0.1}>
                            <div className="hero-title">
                                ML Engineer · AI Researcher
                            </div>
                        </FadeIn>

                        <FadeIn delay={0.2}>
                            <div className="hero-contact">
                                <a href="https://maps.google.com/?q=New+York+City" target="_blank" rel="noopener noreferrer" className="contact-icon" title="NYC" aria-label="Location: NYC">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                                </a>
                                <a href="mailto:vad6929@nyu.edu" className="contact-icon" title="vad6929@nyu.edu" aria-label="Email: vad6929@nyu.edu">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                                </a>
                                <a href="tel:+13323215594" className="contact-icon" title="+1 332 321 5594" aria-label="Phone: +1 332 321 5594">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                                </a>
                            </div>
                        </FadeIn>
                        
                        <FadeIn delay={0.3}>
                            <p className="hero-bio">
                                First-year Master's student in Computer Science at <span className="accent">NYU Courant</span>. 
                                Graduate of NMIMS University in Computer Science and Business Systems with a strong research foundation in <span className="accent">deep learning</span>, <span className="accent">computer vision</span>, and <span className="accent">NLP</span>, backed by IEEE-published and CRC Press-published work. Experienced in designing and fine-tuning neural network architectures, building production-level AI systems, and translating research methods into applied ML solutions. Seeking a Research Scientist or AI Research role at a Big Tech organization where rigorous methodology and novel system design are valued.
                            </p>
                        </FadeIn>

                        <FadeIn delay={0.4}>
                            <div className="hero-socials">
                                <a href="https://github.com/Vedant-D04" target="_blank" rel="noopener noreferrer" className="social-btn">
                                    GitHub
                                </a>
                                <span>·</span>
                                <a href="https://scholar.google.com/citations?user=MDzXM3AAAAAJ&hl=en" target="_blank" rel="noopener noreferrer" className="social-btn">
                                    Google Scholar
                                </a>
                            </div>
                        </FadeIn>
                    </div>
                    
                    <FadeIn delay={0.5}>
                        <div className="hero-photo-wrapper">
                            <div className="photo-frame">
                                <img src="/vedant-photo.jpg" alt="Vedant Desai" className="hero-photo" />
                                <div className="photo-border"></div>
                            </div>
                        </div>
                    </FadeIn>
                </div>
            </section>

            {/* Education Section */}
            <section className="section" id="education">
                <FadeIn>
                    <h2 className="section-title">Education</h2>
                </FadeIn>
                <div className="timeline">
                    <FadeIn delay={0.05}>
                        <div className="timeline-item">
                            <span className="timeline-period">Sept 2026 – Present</span>
                            <h3 className="timeline-title">Master of Science in Computer Science</h3>
                            <div className="timeline-org">Courant Institute of Mathematical Sciences, New York University (NYU)</div>
                            <div className="timeline-desc">
                                <p>
                                    <strong>First Semester Courses:</strong>{' '}
                                    <a href="https://cs.nyu.edu/home/courses/descriptions/#csci-ga2110-001" target="_blank" rel="noopener noreferrer" className="course-link">CSCI-GA.2110 Programming Languages</a>,{' '}
                                    <a href="https://cs.nyu.edu/home/courses/descriptions/#csci-ga1170-001" target="_blank" rel="noopener noreferrer" className="course-link">CSCI-GA.1170 Fundamental Algorithms</a>, and{' '}
                                    <a href="https://www.saiqianzhang.com/COURSE/" target="_blank" rel="noopener noreferrer" className="course-link">CSCI-GA.3033 Efficient AI Computing</a>
                                </p>
                            </div>
                        </div>
                    </FadeIn>
                    <FadeIn delay={0.1}>
                        <div className="timeline-item">
                            <span className="timeline-period">May 2026</span>
                            <h3 className="timeline-title">Bachelor of Technology in Computer Science and Business Systems</h3>
                            <div className="timeline-org">Mukesh Patel School of Technology and Management, NMIMS University</div>
                            <div className="timeline-desc">
                                <p><strong>GPA:</strong> 3.7/4.0</p>
                                <p><strong>Relevant Coursework:</strong> AI/ML, Computational Statistics, Linear Algebra, Robotics, DBMS, Business Strategy and Communication</p>
                            </div>
                        </div>
                    </FadeIn>
                    <FadeIn delay={0.2}>
                        <div className="timeline-item">
                            <span className="timeline-period">2022</span>
                            <h3 className="timeline-title">Higher Secondary Certificate (HSC)</h3>
                            <div className="timeline-org">RR International College</div>
                            <div className="timeline-desc">
                                <p><strong>Percentage:</strong> 81.67%</p>
                            </div>
                        </div>
                    </FadeIn>
                    <FadeIn delay={0.3}>
                        <div className="timeline-item">
                            <span className="timeline-period">2020</span>
                            <h3 className="timeline-title">Indian Certificate of Secondary Education (ICSE)</h3>
                            <div className="timeline-org">Thakur International School</div>
                            <div className="timeline-desc">
                                <p><strong>Percentage:</strong> 95.66%</p>
                            </div>
                        </div>
                    </FadeIn>
                </div>
            </section>

            {/* Experience Section */}
            <section className="section" id="experience">
                <FadeIn>
                    <h2 className="section-title">Experience</h2>
                </FadeIn>
                <div className="timeline">
                    <FadeIn delay={0.1}>
                        <div className="timeline-item">
                            <span className="timeline-period">Jan 2026 – June 2026</span>
                            <h3 className="timeline-title">Tech Risk Assurance - AI Intern</h3>
                            <div className="timeline-org">EY</div>
                            <div className="timeline-desc">
                                <ul>
                                    <li>Develop an AI-driven audit assistant to automate transformation of unstructured evidence into structured, audit-ready outputs for ITGC Change Management engagements.</li>
                                    <li>Design assistive audit workflows using Microsoft Copilot Studio and Power Apps, integrating REST APIs and Azure OpenAI.</li>
                                    <li>Enable intelligent data extraction, automated control validation, risk classification, and end-to-end audit traceability within the audit assistant platform.</li>
                                </ul>
                            </div>
                        </div>
                    </FadeIn>

                    <FadeIn delay={0.2}>
                        <div className="timeline-item">
                            <span className="timeline-period">Jul 2025 – Nov 2025</span>
                            <h3 className="timeline-title">ML Engineer</h3>
                            <div className="timeline-org">S.T.R.In.G Labs</div>
                            <div className="timeline-desc">
                                <ul>
                                    <li>Built a Robusta coffee bean price prediction system using Azure Time-Gen to support client hedging strategies, covering data collection, cleaning, and preprocessing into time series format.</li>
                                    <li>Fine-tuned the forecasting model with optimized parameters, achieving 2.2% MAPE to support client risk management and hedging decisions.</li>
                                </ul>
                            </div>
                        </div>
                    </FadeIn>

                    <FadeIn delay={0.3}>
                        <div className="timeline-item">
                            <span className="timeline-period">Ongoing</span>
                            <h3 className="timeline-title">Research Team Co-Lead</h3>
                            <div className="timeline-org">Student Research Group, NMIMS University (in collaboration with Reliance Jio)</div>
                            <div className="timeline-desc">
                                <ul>
                                    <li>Co-led a student research team on projects focused on secure communication systems and quantum-enhanced computation.</li>
                                    <li>Conducted extensive research on 5G technology and Quantum Random Number Generation (QRNG) to enhance next-generation secure communication systems.</li>
                                    <li>Performed a literature review on integrating quantum and communication technologies for scalable secure communication infrastructure.</li>
                                    <li>Developed a QRNG-based password manager prototype using IBM Qiskit for quantum entropy generation to study applicability in cybersecurity.</li>
                                    <li>Conducted exploratory studies applying IBM Qiskit-based QRNG to replace classical pseudo-random noise in Stable Diffusion, evaluating impact on image quality, sample diversity, and susceptibility to mode collapse.</li>
                                </ul>
                            </div>
                        </div>
                    </FadeIn>
                </div>
            </section>

            {/* Projects Section */}
            <section className="section" id="projects">
                <FadeIn>
                    <h2 className="section-title">Projects</h2>
                </FadeIn>
                <div className="grid-container">
                    <FadeIn delay={0.1}>
                        <div className="card project-card">
                            <h3>Neuromorphic World Models <span className="status-badge ongoing">Ongoing</span></h3>
                            <ul>
                                <li>Exploring the creation of V-JEPA–inspired predictive world models built on neuromorphic (event-camera) data.</li>
                                <li>Currently paused due to relocation to NYC; planned to resume once graduate studies begin at NYU and necessary compute resources are available.</li>
                            </ul>
                        </div>
                    </FadeIn>
                    <FadeIn delay={0.15}>
                        <div className="card project-card">
                            <h3>MuJoCo Simulation Experiments</h3>
                            <ul>
                                <li>Completed hands-on tutorials from the official MuJoCo documentation, covering physics simulation fundamentals, MJCF model definition, and contact dynamics.</li>
                                <li>Built exploratory environments for robotic object manipulation (pick-and-place, grasping) and locomotion tasks using MuJoCo's native Python bindings.</li>
                                <li>Experimented with JAX-accelerated simulation via MuJoCo MJX for batched rollouts, and explored NVIDIA Warp for differentiable physics workflows.</li>
                            </ul>
                        </div>
                    </FadeIn>
                    <FadeIn delay={0.25}>
                        <div className="card project-card">
                            <h3>Cinemind - AI-Based Film Director Assistant</h3>
                            <ul>
                                <li>Built an AI assistant for film scene analysis using YOLOv5, MediaPipe, and a custom PyTorch CNN for facial emotion recognition.</li>
                                <li>Leveraged OpenCV, RAG, and AudioGen to generate context-aware color palettes and sound effects from video scenes.</li>
                            </ul>
                        </div>
                    </FadeIn>
                    <FadeIn delay={0.35}>
                        <div className="card project-card">
                            <h3>Instagram Content Performance Analyzer</h3>
                            <ul>
                                <li>Built a pipeline using the Meta Graph API, Azure Computer Vision, and Azure OpenAI to analyze Instagram content and generate actionable recommendations for improving engagement and reach.</li>
                            </ul>
                        </div>
                    </FadeIn>
                    <FadeIn delay={0.45}>
                        <div className="card project-card">
                            <h3>YesterdayLand</h3>
                            <ul>
                                <li>Developed an interactive fantasy world in Unity and Blender featuring modular village houses, terrain, water bodies with controllable boats, skyboxes, dynamic lighting, and ambient audio.</li>
                                <li>Created Blender animations including bird flight and implemented a server-based multiplayer experience allowing players to join and explore the virtual world in real time.</li>
                            </ul>
                        </div>
                    </FadeIn>
                    <FadeIn delay={0.55}>
                        <div className="card project-card">
                            <h3>Kurukshetra Simulation</h3>
                            <ul>
                                <li>Built an experimental recreation of the Mahabharata battlefield in Unity and Blender featuring palace structures, war zones, terrain, dynamic lighting, environmental effects, and a player controller optimized for low-end hardware.</li>
                            </ul>
                        </div>
                    </FadeIn>
                    <FadeIn delay={0.65}>
                        <div className="card project-card">
                            <h3>Asset Generation</h3>
                            <ul>
                                <li>Used ModDiff AI-assisted 3D asset generation workflows to create realistic assets for Unity worlds.</li>
                            </ul>
                        </div>
                    </FadeIn>
                </div>
            </section>

            {/* Publications and Research Section */}
            <section className="section" id="publications">
                <FadeIn>
                    <h2 className="section-title">Publications and Research</h2>
                </FadeIn>
                <div className="publications-list">
                    <FadeIn delay={0.05}>
                        <div className="pub-item">
                            <h3 className="pub-title">Comparing 2D Gaussian Splatting and Photogrammetric Meshes for Interactive 3D Reconstruction <span className="status-badge ongoing">Ongoing</span></h3>
                            <div className="pub-meta">Ongoing Research</div>
                            <p className="pub-desc">Comparing meshes derived from 2DGS with conventional photogrammetric meshes across three first-hand image datasets. Provides evidence that glossy dark surfaces produce depth-biased holing artifacts in 2DGS, and demonstrates that geometry-aware capture is needed to reduce occlusion-driven meshing artifacts. Results show photogrammetry produces more metrically accurate and structurally reliable meshes.</p>
                        </div>
                    </FadeIn>
                    <FadeIn delay={0.1}>
                        <div className="pub-item">
                            <h3 className="pub-title">Efficient Facial Emotion Recognition Using Residual Squeeze-and-Excitation and Enhanced Inception Networks (2026)</h3>
                            <div className="pub-meta">IEEE-associated 9th International Conference on Computational Intelligence in Data Science (ICCIDS)</div>
                            <p className="pub-desc">Proposed a parameter-efficient CNN achieving 93.31% accuracy on the FER2013 dataset.</p>
                        </div>
                    </FadeIn>
                    <FadeIn delay={0.2}>
                        <div className="pub-item">
                            <h3 className="pub-title">Voice-Signal based Prediction of Parkinson's Disease with Machine Learning Models (2025)</h3>
                            <div className="pub-meta">Co-authored Research Paper</div>
                            <p className="pub-desc">Applied Random Forest, SVM, KNN, XGBoost, Decision Tree, and Naive Bayes with SMOTE-based hyperparameter optimization, achieving 96.6% accuracy on UCI ML Repository voice recordings from 31 individuals.</p>
                        </div>
                    </FadeIn>
                    <FadeIn delay={0.3}>
                        <div className="pub-item">
                            <h3 className="pub-title">Enhancing XAI Accessibility (2025)</h3>
                            <div className="pub-meta">CRC Press Publications (Book Chapter)</div>
                            <p className="pub-desc">Co-authored a book chapter showcasing a Streamlit-based tool using Captum to demonstrate deep learning explainability via Integrated Gradients, Occlusion, Grad-CAM, LIME, and SHAP.</p>
                        </div>
                    </FadeIn>
                </div>
            </section>

            {/* Skills Section */}
            <section className="section" id="skills">
                <FadeIn>
                    <h2 className="section-title">Skills</h2>
                </FadeIn>
                <div className="skills-container">
                    <FadeIn delay={0.1}>
                        <div className="skill-category">
                            <h3>AI/ML</h3>
                            <div className="skill-list">
                                {['PyTorch', 'TensorFlow', 'JAX', 'LangChain', 'Hugging Face', 'OpenAI SDK', 'Diffusers', 'ROS2', 'IBM Qiskit'].map(skill => (
                                    <span key={skill} className="skill-tag">{skill}</span>
                                ))}
                            </div>
                        </div>
                    </FadeIn>
                    <FadeIn delay={0.2}>
                        <div className="skill-category">
                            <h3>Languages</h3>
                            <div className="skill-list">
                                {['Python', 'C++', 'C#', 'C', 'Rust', 'SQL', 'JavaScript', 'HTML', 'CSS'].map(skill => (
                                    <span key={skill} className="skill-tag">{skill}</span>
                                ))}
                            </div>
                        </div>
                    </FadeIn>
                    <FadeIn delay={0.3}>
                        <div className="skill-category">
                            <h3>Computer Graphics and Simulation</h3>
                            <div className="skill-list">
                                {['Unity', 'Unreal Engine', 'Blender', 'Gaussian Splatting (2D/3D)', '3D Asset Creation', 'Terrain Design', 'Lighting', 'Animation', 'Scene Reconstruction', 'CloudCompare'].map(skill => (
                                    <span key={skill} className="skill-tag">{skill}</span>
                                ))}
                            </div>
                        </div>
                    </FadeIn>
                    <FadeIn delay={0.4}>
                        <div className="skill-category">
                            <h3>Tools</h3>
                            <div className="skill-list">
                                {['Git', 'FAISS', 'Azure OpenAI', 'Microsoft Copilot Studio', 'Power Apps'].map(skill => (
                                    <span key={skill} className="skill-tag">{skill}</span>
                                ))}
                            </div>
                        </div>
                    </FadeIn>
                </div>
            </section>

            <WritingSection />

            {/* Certifications and Awards */}
            <section className="section" id="certifications">
                <div className="grid-container" style={{ gridTemplateColumns: '1fr 1fr' }}>
                    <FadeIn>
                        <div>
                            <h2 className="section-title" style={{ marginBottom: '1.5rem' }}>Certifications</h2>
                            <ul className="timeline-desc" style={{ paddingLeft: 0, listStylePosition: 'inside' }}>
                                <li>Mastering Multi-Agent AI: Building Intelligent Collaborative Systems (IUCEE)</li>
                                <li>Machine Learning and Deep Learning Specialization (Coursera/deeplearning.ai)</li>
                            </ul>
                        </div>
                    </FadeIn>
                    <FadeIn delay={0.2}>
                        <div>
                            <h2 className="section-title" style={{ marginBottom: '1.5rem' }}>Awards & Honors</h2>
                            <ul className="timeline-desc" style={{ paddingLeft: 0, listStylePosition: 'inside' }}>
                                <li>Secured 3rd position at MPSTME Shirpur's Ambiora Drone Competition.</li>
                            </ul>
                        </div>
                    </FadeIn>
                </div>
            </section>

            <footer className="site-footer">
                <div className="footer-content">
                    <h4 className="footer-heading">Contact Me</h4>
                    <div className="footer-links">
                        <a href="https://www.instagram.com/vedant.a.desai/" target="_blank" rel="noopener noreferrer">Instagram</a>
                        <a href="https://www.linkedin.com/in/desaivedant" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                        <a href="mailto:vad6929@nyu.edu">vad6929@nyu.edu</a>
                        <a href="tel:+13323215594">+1 332 321 5594</a>
                    </div>
                </div>
            </footer>
        </div>
    );
}

export default App;
