window.DAY12_TOPICS = [
  {
    title: `Presentation Structure`,
    subtitle: `The 7-5-5-3 Format`,
    icon: `fas fa-chalkboard`,
    col: `#10b981`,
    col2: `#059669`,
    definition: `<p>A structured presentation ensures you communicate your project effectively within time limits. The 7-5-5-3 format breaks down the pitch, demo, Q&A, and business impact.</p>`,
    keyPoints: [
    `7-Min Pitch: Problem statement, dataset, methodology, and key results.`,
    `5-Min Live Demo: Show the working application, emphasizing user experience.`,
    `5-Min Q&A: Be prepared to defend technical choices and discuss limitations.`,
    `3-Min Business Impact: Translate metrics into ROI, cost savings, or revenue.`
  ],
    mistakes: [
    `Spending 5 minutes on EDA and rushing the final results and demo.`,
    `Reading directly from slides.`,
    `Failing to anticipate common technical questions during Q&A.`
  ],
    syntaxRules: [
    { title: `Storytelling`, body: `Start with the 'Why', then the 'How', and end with the 'Impact'.` }
  ],
    example: `<pre><code><span class="sc"># Slide Deck Skeleton</span>
<span class="sn">Slide 1:</span> Title & Team
<span class="sn">Slide 2:</span> Problem Statement (The Pain Point)
<span class="sn">Slide 3:</span> Data Strategy & Architecture
<span class="sn">Slide 4:</span> Modeling Approach & Experiments
<span class="sn">Slide 5:</span> Key Results (Confusion Matrix / ROC)
<span class="sn">Slide 6:</span> Live Demo Transition
<span class="sn">Slide 7:</span> Business Impact (e.g., Est. Rs. 50L saved)
<span class="sn">Slide 8:</span> Future Enhancements
</code></pre>`,
    output: `Practice your transitions and keep an eye on the clock.`
  },
  {
    title: `Resume Construction`,
    subtitle: `ATS-Optimised Impact`,
    icon: `fas fa-file-alt`,
    col: `#10b981`,
    col2: `#059669`,
    definition: `<p>A data science resume should pass ATS (Applicant Tracking Systems) and highlight quantified achievements rather than just listing job duties.</p>`,
    keyPoints: [
    `Format: Clean, single-column layout, standard fonts, no complex graphics.`,
    `Action Verbs: Start bullets with words like 'Engineered', 'Deployed', 'Optimised'.`,
    `XYZ Formula: Achieved [X] as measured by [Y], by doing [Z].`,
    `Skills Section: Group by category (Languages, ML/DL, Tools/Cloud).`
  ],
    mistakes: [
    `Using a two-column heavily styled template that ATS cannot parse.`,
    `Listing soft skills like 'hard worker' instead of demonstrating them.`,
    `Failing to quantify results.`
  ],
    syntaxRules: [
    { title: `Quantify Impact`, body: `Include metrics: accuracy improvements, time saved, revenue generated.` }
  ],
    example: `<pre><code><span class="sc"># Resume Bullet Transformation</span>

<span class="sk">Before:</span>
<span class="ss">"Built a model to predict customer churn."</span>

<span class="sk">After:</span>
<span class="ss">"Engineered a XGBoost churn prediction model pipeline, 
improving recall by 18% and retaining an estimated 
Rs. 25L in annual recurring revenue."</span>

<span class="sk">Before:</span>
<span class="ss">"Used RAG to make a chatbot."</span>

<span class="sk">After:</span>
<span class="ss">"Developed an enterprise RAG chatbot using LangChain 
and Pinecone, reducing IT helpdesk resolution times by 30%."</span>
</code></pre>`,
    output: `Strong resumes focus on business outcomes, not just technical tasks.`
  },
  {
    title: `GitHub Portfolio Polish`,
    subtitle: `Showcasing Your Best Work`,
    icon: `fas fa-github`,
    col: `#10b981`,
    col2: `#059669`,
    definition: `<p>Your GitHub profile is your technical portfolio. Hiring managers look for clean code, documentation, and a professional presentation of your top projects.</p>`,
    keyPoints: [
    `Profile README: Add a bio, tech stack icons, and links to LinkedIn/Kaggle.`,
    `Pinned Repos: Pin your top 4-6 most impressive, completed projects.`,
    `Project README: Must include badges, an architecture diagram, and setup steps.`,
    `Commit History: Demonstrates consistent, ongoing coding habits.`
  ],
    mistakes: [
    `Leaving empty or default 'initial commit' READMEs.`,
    `Pinning tutorial forks instead of original project work.`,
    `Exposing API keys or credentials in public repos.`
  ],
    syntaxRules: [
    { title: `Badges`, body: `Use shields.io for build status, Python version, or license badges.` }
  ],
    example: `<pre><code><span class="sc"># Ideal Project README Structure</span>

<span class="sn">#</span> Project Title
<span class="ss">[Python 3.10] [FastAPI] [Streamlit]</span>

<span class="sn">##</span> Overview
Brief description of the problem and the AI solution.

<span class="sn">##</span> Architecture
Image/Diagram of the data flow and tech stack.

<span class="sn">##</span> Results
Performance metrics (e.g., 94% F1-score) and impact.

<span class="sn">##</span> Quickstart
<span class="sk">git</span> clone &lt;repo&gt;
<span class="sk">pip</span> install -r requirements.txt
<span class="sk">streamlit</span> run app.py
</code></pre>`,
    output: `A well-polished GitHub dramatically increases interview callback rates.`
  },
  {
    title: `Technical Mock Interview`,
    subtitle: `Live Coding & Concepts`,
    icon: `fas fa-microphone`,
    col: `#10b981`,
    col2: `#059669`,
    definition: `<p>Technical interviews test your grasp of fundamentals (ML, Stats, Python, SQL) and your ability to articulate complex concepts clearly under pressure.</p>`,
    keyPoints: [
    `SQL Live Coding: Expect JOINs, Window Functions, and aggregations.`,
    `ML Fundamentals: Be ready to explain Bias-Variance tradeoff, Overfitting, metrics.`,
    `System Design: High-level discussions on how to deploy and scale a model.`,
    `Think Out Loud: Communicate your thought process, even if you are stuck.`
  ],
    mistakes: [
    `Jumping straight into coding without clarifying the requirements.`,
    `Memorizing definitions without understanding the underlying intuition.`,
    `Giving up when hitting an error during live coding.`
  ],
    syntaxRules: [
    { title: `STAR Method`, body: `Situation, Task, Action, Result for behavioral questions.` }
  ],
    example: `<pre><code><span class="sc"># Common Technical Questions</span>

<span class="sn">1.</span> <span class="ss">"Explain the difference between Random Forest and Gradient Boosting."</span>
<span class="sk">Ans:</span> RF builds independent trees in parallel (bagging) to reduce variance. 
GB builds trees sequentially (boosting) to reduce bias, focusing on errors.

<span class="sn">2.</span> <span class="ss">"How do you handle severe class imbalance?"</span>
<span class="sk">Ans:</span> Use SMOTE to oversample, adjust class weights in the model, 
or use appropriate metrics like PR-AUC rather than accuracy.

<span class="sn">3.</span> <span class="ss">"Write a SQL query for the 2nd highest salary."</span>
<span class="sk">SELECT</span> MAX(salary) <span class="sk">FROM</span> employees 
<span class="sk">WHERE</span> salary &lt; (<span class="sk">SELECT</span> MAX(salary) <span class="sk">FROM</span> employees);
</code></pre>`,
    output: `Practice live coding on platforms like LeetCode or HackerRank.`
  },
  {
    title: `Communication Drill`,
    subtitle: `Explaining Complexity`,
    icon: `fas fa-comments`,
    col: `#10b981`,
    col2: `#059669`,
    definition: `<p>A data scientist must translate complex statistical or AI concepts into simple, actionable insights for non-technical stakeholders.</p>`,
    keyPoints: [
    `The 60-Second Pitch: Concisely explain who you are and your best project.`,
    `Analogies: Use everyday analogies to explain technical concepts.`,
    `Audience Awareness: Adjust technical depth based on who you are speaking to (CEO vs. Engineer).`,
    `Confidence & Posture: Speak clearly, maintain eye contact, and pause for emphasis.`
  ],
    mistakes: [
    `Using heavy math jargon with business stakeholders.`,
    `Rambling without a clear point (lack of structure).`,
    `Being defensive when challenged on methodology.`
  ],
    syntaxRules: [
    { title: `EL5`, body: `'Explain Like I'm 5' - crucial skill for stakeholder management.` }
  ],
    example: `<pre><code><span class="sc"># Translating Concepts</span>

<span class="sk">Prompt:</span> Explain P-Value to a Marketing Manager.
<span class="sk">Bad:</span> "It's the probability of observing the test statistic assuming the null hypothesis is true."
<span class="sk">Good:</span> "It measures how likely it is that our campaign's success was just a coincidence. A low value means the campaign actually worked."

<span class="sk">Prompt:</span> Explain RAG (Retrieval-Augmented Generation) to a CEO.
<span class="sk">Good:</span> "Imagine an open-book exam. An LLM alone takes a closed-book test. RAG gives the AI a secure search engine to look up our company documents before answering, preventing hallucinations."
</code></pre>`,
    output: `Clear communication bridges the gap between data and business decisions.`
  },
  {
    title: `Post-Assessment`,
    subtitle: `Measuring Learning Gains`,
    icon: `fas fa-star`,
    col: `#10b981`,
    col2: `#059669`,
    definition: `<p>The final assessment measures your technical growth throughout the bootcamp. It compares your post-test scores with your pre-test baseline to calculate the Learning Gain.</p>`,
    keyPoints: [
    `Final 90-Mark Test: Covers Python, SQL, ML, Deep Learning, and GenAI.`,
    `Skill Matrix: Identifies your strongest domains and areas for continued self-study.`,
    `Learning Gain: Quantifies your relative improvement over the program.`,
    `Feedback Loop: Use the assessment results to target specific interview prep.`
  ],
    mistakes: [
    `Treating the post-assessment lightly; it often influences certification or placement.`,
    `Cramming instead of relying on applied project experience.`,
    `Ignoring the feedback provided in the skill matrix.`
  ],
    syntaxRules: [
    { title: `Gain`, body: `Formula: (Post_Score - Pre_Score) / (Max_Score - Pre_Score)` }
  ],
    example: `<pre><code><span class="sk">def</span> <span class="sf">calculate_learning_gain</span>(pre_score, post_score, max_score=<span class="sn">90</span>):
    <span class="ss">"""Calculates normalized learning gain."""</span>
    <span class="sk">if</span> pre_score == max_score:
        <span class="sk">return</span> <span class="sn">0.0</span>
    <span class="sb">gain</span> = (post_score - pre_score) / (max_score - pre_score)
    <span class="sk">return</span> <span class="sf">round</span>(gain * <span class="sn">100</span>, <span class="sn">2</span>)

<span class="sb">pre</span> = <span class="sn">30</span>
<span class="sb">post</span> = <span class="sn">75</span>
<span class="sb">gain_pct</span> = <span class="sf">calculate_learning_gain</span>(pre, post)
<span class="sf">print</span>(<span class="ss">f"Learning Gain: </span><span class="sb">{</span>gain_pct<span class="sb">}</span><span class="ss">%"</span>)
<span class="sc"># Output: Learning Gain: 75.0%</span>
</code></pre>`,
    output: `High learning gains reflect dedication and mastery of the syllabus.`
  }
];
