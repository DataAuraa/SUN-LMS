window.DAY11_TOPICS = [
  {
    title: `Project Planning`,
    subtitle: `Scoping the Capstone Sprint`,
    icon: `fas fa-map`,
    col: `#10b981`,
    col2: `#059669`,
    definition: `<p>Effective project planning involves framing the problem, defining success metrics, and structuring an agile sprint. In a time-constrained capstone, scoping vs. cutting is critical.</p>`,
    keyPoints: [
    `Problem Framing: Clearly state what you are solving and why.`,
    `Success Metrics: Define what a 'good' model or application looks like.`,
    `Timeboxing: Allocate strict time limits to each pipeline stage.`,
    `MVP (Minimum Viable Product): Build a working end-to-end version first before optimising.`
  ],
    mistakes: [
    `Spending too much time on EDA and running out of time for modeling.`,
    `Failing to define success criteria early on.`,
    `Trying to build a complex deep learning model when a simple baseline works.`
  ],
    syntaxRules: [
    { title: `Agile Sprint`, body: `Iterative approach focusing on delivering functional increments.` }
  ],
    example: `<pre><code><span class="sc"># 1-Day Capstone Sprint Plan</span>
<span class="sn">09:00 - 10:30</span> <span class="sk">Phase 1:</span> Problem framing, repo setup, dataset loading
<span class="sn">10:30 - 12:30</span> <span class="sk">Phase 2:</span> EDA & Feature Engineering (Baseline)
<span class="sn">12:30 - 13:30</span> <span class="sc">Lunch</span>
<span class="sn">13:30 - 15:30</span> <span class="sk">Phase 3:</span> Model Training & Evaluation
<span class="sn">15:30 - 17:00</span> <span class="sk">Phase 4:</span> Streamlit UI & FastAPI Integration
<span class="sn">17:00 - 18:00</span> <span class="sk">Phase 5:</span> Polish, Documentation, Slides
</code></pre>`,
    output: `Plan your sprint carefully to ensure end-to-end completion.`
  },
  {
    title: `GitHub Workflow`,
    subtitle: `Version Control for Teams`,
    icon: `fas fa-code-branch`,
    col: `#10b981`,
    col2: `#059669`,
    definition: `<p>Mastering version control is essential for tracking changes, collaborating, and deploying code. A proper GitHub workflow involves branching, commits, and pull requests.</p>`,
    keyPoints: [
    `Always use a .gitignore to exclude data files, venv, and secrets.`,
    `Create feature branches instead of committing to main directly.`,
    `Write clear, descriptive commit messages.`,
    `Use Pull Requests (PRs) for code review before merging.`
  ],
    mistakes: [
    `Committing large datasets (e.g., CSV files > 50MB) to Git.`,
    `Working entirely on the main branch.`,
    `Resolving merge conflicts carelessly and losing code.`
  ],
    syntaxRules: [
    { title: `git branch`, body: `List, create, or delete branches.` },
    { title: `git merge`, body: `Join two or more development histories together.` }
  ],
    example: `<pre><code><span class="sc"># Basic DS Git Workflow</span>
<span class="sk">git</span> init
<span class="sk">touch</span> .gitignore <span class="sc"># Add venv/, *.csv, .env</span>
<span class="sk">git</span> add .gitignore
<span class="sk">git</span> commit <span class="ss">-m "Add gitignore"</span>

<span class="sc"># Create feature branch</span>
<span class="sk">git</span> checkout <span class="ss">-b feature/data-prep</span>

<span class="sc"># Make changes, then commit</span>
<span class="sk">git</span> add src/data_prep.py
<span class="sk">git</span> commit <span class="ss">-m "Add initial data cleaning script"</span>

<span class="sc"># Push and create PR</span>
<span class="sk">git</span> push origin feature/data-prep
</code></pre>`,
    output: `Consistent Git workflows prevent code loss and enable collaboration.`
  },
  {
    title: `End-to-End Pipeline`,
    subtitle: `Connecting the Dots`,
    icon: `fas fa-cogs`,
    col: `#10b981`,
    col2: `#059669`,
    definition: `<p>An end-to-end pipeline seamlessly integrates data ingestion, preprocessing, modeling, evaluation, and deployment, automating the workflow from raw data to predictions.</p>`,
    keyPoints: [
    `Modularity: Write separate scripts/functions for data prep, training, and inference.`,
    `Scikit-Learn Pipelines: Use Pipeline and ColumnTransformer to bundle preprocessing and modeling.`,
    `Reproducibility: Save pipeline objects (e.g., using joblib) for inference.`,
    `Testing: Ensure the pipeline handles new, unseen data robustly.`
  ],
    mistakes: [
    `Data leakage by applying transformations before train-test split.`,
    `Hardcoding file paths instead of using relative paths.`,
    `Failing to save the scaler/encoder along with the model.`
  ],
    syntaxRules: [
    { title: `Pipeline`, body: `Sequentially apply a list of transforms and a final estimator.` }
  ],
    example: `<pre><code><span class="sk">from</span> sklearn.pipeline <span class="sk">import</span> Pipeline
<span class="sk">from</span> sklearn.compose <span class="sk">import</span> ColumnTransformer
<span class="sk">from</span> sklearn.preprocessing <span class="sk">import</span> StandardScaler, OneHotEncoder
<span class="sk">from</span> sklearn.ensemble <span class="sk">import</span> RandomForestClassifier
<span class="sk">import</span> joblib

<span class="sc"># Define preprocessing</span>
<span class="sb">numeric_features</span> = [<span class="ss">'age'</span>, <span class="ss">'income'</span>]
<span class="sb">categorical_features</span> = [<span class="ss">'city'</span>]

<span class="sb">preprocessor</span> = <span class="sf">ColumnTransformer</span>(
    transformers=[
        (<span class="ss">'num'</span>, <span class="sf">StandardScaler</span>(), numeric_features),
        (<span class="ss">'cat'</span>, <span class="sf">OneHotEncoder</span>(), categorical_features)
    ])

<span class="sc"># Build pipeline</span>
<span class="sb">pipeline</span> = <span class="sf">Pipeline</span>(steps=[
    (<span class="ss">'preprocessor'</span>, preprocessor),
    (<span class="ss">'classifier'</span>, <span class="sf">RandomForestClassifier</span>())
])

<span class="sc"># Train and save</span>
pipeline.<span class="sf">fit</span>(X_train, y_train)
joblib.<span class="sf">dump</span>(pipeline, <span class="ss">'model_pipeline.pkl'</span>)
</code></pre>`,
    output: `Pipeline object 'model_pipeline.pkl' saved successfully.`
  },
  {
    title: `Streamlit FastAPI`,
    subtitle: `Serving and UI`,
    icon: `fas fa-layer-group`,
    col: `#10b981`,
    col2: `#059669`,
    definition: `<p>Combine FastAPI for high-performance model serving (backend) with Streamlit for rapid, interactive user interfaces (frontend).</p>`,
    keyPoints: [
    `FastAPI: Use Pydantic for request validation and API endpoints.`,
    `Streamlit: Use st.form and st.file_uploader for input, st.plotly_chart for visuals.`,
    `Separation of Concerns: The UI (Streamlit) makes HTTP requests to the Backend (FastAPI).`,
    `Requests Library: Use python 'requests' in Streamlit to call FastAPI.`
  ],
    mistakes: [
    `Putting heavy model loading logic directly inside the Streamlit render loop.`,
    `Not handling API errors gracefully in the Streamlit app.`,
    `Blocking the main thread with long-running predictions.`
  ],
    syntaxRules: [
    { title: `FastAPI @app.post`, body: `Define an endpoint to receive POST requests.` },
    { title: `st.write`, body: `Render text, data, or objects in Streamlit.` }
  ],
    example: `<pre><code><span class="sc"># FastAPI Backend (app.py)</span>
<span class="sk">from</span> fastapi <span class="sk">import</span> FastAPI
<span class="sk">from</span> pydantic <span class="sk">import</span> BaseModel

<span class="sb">app</span> = <span class="sf">FastAPI</span>()

<span class="sk">class</span> <span class="sf">InputData</span>(BaseModel):
    feature1: <span class="sb">float</span>

<span class="sk">@app.post</span>(<span class="ss">"/predict"</span>)
<span class="sk">def</span> <span class="sf">predict</span>(data: InputData):
    <span class="sc"># Mock prediction</span>
    <span class="sk">return</span> {<span class="ss">"prediction"</span>: data.feature1 * <span class="sn">2</span>}

<span class="sc"># Streamlit Frontend (ui.py)</span>
<span class="sk">import</span> streamlit <span class="sk">as</span> st
<span class="sk">import</span> requests

st.<span class="sf">title</span>(<span class="ss">"Model UI"</span>)
<span class="sb">val</span> = st.<span class="sf">number_input</span>(<span class="ss">"Enter feature1:"</span>)

<span class="sk">if</span> st.<span class="sf">button</span>(<span class="ss">"Predict"</span>):
    <span class="sb">res</span> = requests.<span class="sf">post</span>(<span class="ss">"http://localhost:8000/predict"</span>, json={<span class="ss">"feature1"</span>: val})
    st.<span class="sf">write</span>(<span class="ss">"Result:"</span>, res.<span class="sf">json</span>()[<span class="ss">"prediction"</span>])
</code></pre>`,
    output: `Run backend with \`uvicorn app:app\` and frontend with \`streamlit run ui.py\``
  },
  {
    title: `Documentation Standards`,
    subtitle: `Making Code Maintainable`,
    icon: `fas fa-file-alt`,
    col: `#10b981`,
    col2: `#059669`,
    definition: `<p>Good documentation ensures that your project is understandable, reproducible, and professional. It includes a strong README, docstrings, and a requirements file.</p>`,
    keyPoints: [
    `README: Should explain the problem, dataset, setup instructions, and results.`,
    `Docstrings: Use a standard format (e.g., Google or NumPy style) for functions and classes.`,
    `Environment: Always provide a requirements.txt or environment.yml.`,
    `Inline Comments: Explain *why* you did something, not just *what* the code does.`
  ],
    mistakes: [
    `Assuming others know how to run your code without instructions.`,
    `Leaving out the required library versions, leading to dependency hell.`,
    `Writing a README that is just a code dump.`
  ],
    syntaxRules: [
    { title: `Docstring`, body: `A multi-line string literal appearing as the first statement in a function.` }
  ],
    example: `<pre><code><span class="sk">def</span> <span class="sf">calculate_accuracy</span>(y_true, y_pred):
    <span class="ss">"""
    Calculates the accuracy score of predictions.
    
    Args:
        y_true (list or array): True labels.
        y_pred (list or array): Predicted labels.
        
    Returns:
        float: Accuracy score between 0.0 and 1.0.
    """</span>
    <span class="sb">correct</span> = <span class="sf">sum</span>(<span class="sn">1</span> <span class="sk">for</span> t, p <span class="sk">in</span> <span class="sf">zip</span>(y_true, y_pred) <span class="sk">if</span> t == p)
    <span class="sk">return</span> correct / <span class="sf">len</span>(y_true)

<span class="sc"># Generate requirements.txt</span>
<span class="sc"># pip freeze > requirements.txt</span>
</code></pre>`,
    output: `Clean, documented code is standard for senior-level data scientists.`
  },
  {
    title: `Capstone Rubric Deep Dive`,
    subtitle: `Scoring 100/100`,
    icon: `fas fa-tachometer-alt`,
    col: `#10b981`,
    col2: `#059669`,
    definition: `<p>Understanding the evaluation criteria is key to maximizing your capstone score. The rubric is balanced across implementation, modeling, product design, and presentation.</p>`,
    keyPoints: [
    `Implementation (20) & ML Quality (15): Robust code, correct evaluation, handling edge cases.`,
    `GenAI Integration (15): Meaningful use of LLMs (e.g., RAG, agents) beyond basic prompting.`,
    `Problem (10) & Data (10): Clear scope, high-quality data prep, compelling EDA.`,
    `UI (10) & Innovation (5): User-friendly app and creative solutions.`,
    `Business (5), GitHub (5), Pres. (5): Impact sizing, good commits, strong delivery.`
  ],
    mistakes: [
    `Focusing 90% of effort on ML models and ignoring the UI and GitHub repo.`,
    `Failing to tie model metrics back to business impact (e.g., Rs. saved).`,
    `Presenting a generic problem without a clear, specific use case.`
  ],
    syntaxRules: [
    { title: `Rubric Breakdown`, body: `Balance effort across all 10 dimensions for a top grade.` }
  ],
    example: `<pre><code><span class="sc"># Example: 5/5 vs 2/5 on ML Quality</span>

<span class="sk">2/5 Submission:</span>
- Trains one Random Forest with default params.
- Reports only accuracy on an imbalanced dataset.
- No cross-validation.

<span class="sk">5/5 Submission:</span>
- Compares Baseline, LightGBM, and XGBoost.
- Tunes hyperparameters with Optuna.
- Reports Precision, Recall, F1, and PR-AUC.
- Analyzes feature importance and SHAP values.
- Saves robust pipeline artifacts.
</code></pre>`,
    output: `Aim for depth in modeling, clarity in UI, and professionalism in Git/Docs.`
  }
];
