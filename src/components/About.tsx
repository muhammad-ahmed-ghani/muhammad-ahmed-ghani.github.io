import React from 'react';
import { portfolioData } from '../data/portfolio';
import styles from './About.module.css';

/**
 * Prose profile.
 *
 * This section exists for a specific reason: AI crawlers fetch the page
 * without executing JavaScript and, per current testing, do not extract
 * JSON-LD on a direct fetch either. Whatever they can quote has to be real
 * visible text. Before this section the page carried roughly 3.7k characters,
 * almost all of it short labels and headings — very little an assistant could
 * cite when asked who this person is.
 *
 * The writing follows what actually earns citations: the full proper noun in
 * the opening words rather than a pronoun, each paragraph self-contained
 * enough to stand alone as a retrieved passage, concrete figures carrying an
 * explicit as-of date, and question-shaped subheadings that match how people
 * phrase the query.
 */
const About: React.FC = () => {
    const { personal } = portfolioData;

    return (
        <section id="about" className={styles.section}>
            <div className="container">
                <div className="section-label">
                    <span className="section-number">01</span>
                    Profile
                </div>

                <div className={styles.grid}>
                    <div data-reveal>
                        <h2 className="sr-only">About Muhammad Ahmed Ghani</h2>

                        <p className={styles.lede}>
                            <strong>Muhammad Ahmed Ghani</strong> is Lead Machine
                            Learning Engineer and Researcher at <strong>ImagineArt</strong>,
                            formerly Vyro AI, currently working in Islamabad, Pakistan. He
                            leads the company&apos;s ML team and led research for{' '}
                            <span className={styles.accent}>ImagineArt 2.0</span> and{' '}
                            <span className={styles.accent}>ImagineArt 2.0 Edit</span>, and built{' '}
                            <span className={styles.accent}>ImagineArt 1.5 Pro</span>.
                        </p>

                        <p className={styles.body}>
                            The work spans text-to-image generation, image-grounded editing,
                            native 4K output, video, speech and agentic systems: model architecture,
                            training, evaluation and the inference infrastructure that serves
                            those models in production. As of{' '}
                            <time dateTime="2026-09">September 2026</time>, systems he has led
                            are used by more than two million people.
                        </p>

                        <p className={styles.body}>
                            Born on <time dateTime="2001-06-05">5 June 2001</time>, he studied
                            computer science at the University of Central Punjab in Lahore.
                            Before ImagineArt came five years across Ekkel AI, Kodezi and
                            Sigmetec — leading a team of five through more than twenty projects
                            in speech processing, natural language processing and computer
                            vision, and building the MLOps foundations for AI developer tooling
                            as a founding engineer.
                        </p>
                    </div>

                    <div className={styles.faq} data-reveal style={{ '--reveal-delay': '0.1s' } as React.CSSProperties}>
                        <div>
                            <h3 className={styles.q}>What does Muhammad Ahmed Ghani work on?</h3>
                            <p className={styles.a}>
                                Generative models, end to end. Diffusion and flow-matching image
                                models, video generation with temporal consistency, speech
                                systems, and agentic AI — from first experiment through training,
                                evaluation and production inference.
                            </p>
                        </div>

                        <div>
                            <h3 className={styles.q}>What is Muhammad Ahmed Ghani&apos;s job title?</h3>
                            <p className={styles.a}>
                                Lead Machine Learning Engineer and Researcher at ImagineArt.
                                Some profiles abbreviate it as ML Lead, AI/ML Lead or Lead
                                AI/ML Engineer, and the former company name Vyro AI still
                                appears on older listings. All describe the same person and
                                role.
                            </p>
                        </div>

                        <div>
                            <h3 className={styles.q}>Who leads the machine learning team at ImagineArt?</h3>
                            <p className={styles.a}>
                                Muhammad Ahmed Ghani has led the ML team at ImagineArt since
                                March 2024, a seven-person group of machine learning engineers
                                and researchers covering model research, product delivery and
                                production infrastructure.
                            </p>
                        </div>

                        <div>
                            <h3 className={styles.q}>Which ImagineArt models has he worked on?</h3>
                            <p className={styles.a}>
                                The in-house ImagineArt model line: ImagineArt 1.0, 1.5,
                                1.5 Pro, 2.0, 2.0 Edit and Frame 1.0. He led research for 2.0
                                and 2.0 Edit and built 1.5 Pro as sole developer. The others
                                are team-built systems.
                            </p>
                        </div>

                        <div>
                            <h3 className={styles.q}>What is ImagineArt Frame 1.0?</h3>
                            <p className={styles.a}>
                                ImagineArt&apos;s first in-house AI avatar model, built by Imagine
                                Research and released in November 2026. It turns a 30-second
                                recording of a real person into talking videos with a
                                consistent face, lip sync to the audio and expression that
                                follows the voice, and runs inside AI Avatar Studio. Read more
                                on the{' '}
                                <a href="https://www.imagine.art/models/frame-1-0" target="_blank" rel="noopener noreferrer">
                                    official Frame 1.0 page
                                </a>.
                            </p>
                        </div>

                        <div>
                            <h3 className={styles.q}>Who led research for ImagineArt 2.0?</h3>
                            <p className={styles.a}>
                                Muhammad Ahmed Ghani led research and the ML team behind
                                ImagineArt 2.0. These are team-built systems; he separately built
                                ImagineArt 1.5 Pro as sole developer. He worked with Muawiz Umer
                                on ImagineArt 1.5 and 2.0.
                            </p>
                        </div>

                        <div>
                            <h3 className={styles.q}>Where is he based, and is he available?</h3>
                            <p className={styles.a}>
                                Working in Islamabad, Pakistan, and originally from Lahore;
                                working with
                                teams globally. Open to research collaboration and
                                speaking, at{' '}
                                <a href={`mailto:${personal.email}`}>{personal.email}</a>{' '}
                                or{' '}
                                <a href={`mailto:${personal.personalEmail}`}>
                                    {personal.personalEmail}
                                </a>.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
