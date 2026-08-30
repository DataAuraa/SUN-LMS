window.DAY7_TOPICS = [
  {
    title: `1. Unsupervised Learning`,
    subtitle: `Discovering structure without labels`,
    icon: `fas fa-object-group`,
    col: `#06b6d4`,
    col2: `#0891b2`,
    definition: `<p>Unsupervised learning finds hidden patterns or intrinsic structures in input data. <strong>Clustering</strong> algorithms like K-Means group similar data points together. Evaluating clusters often involves metrics like the Silhouette Score.</p>`,
    keyPoints: [`K-Means partitions data into k distinct clusters.`, `The Elbow Method helps choose optimal k by plotting Within-Cluster Sum of Squares (WCSS).`, `DBSCAN can find clusters of arbitrary shape and identify outliers.`],
    mistakes: [`Not scaling features before using distance-based clustering algorithms (like K-Means).`],
    syntaxRules: [
      { title: `KMeans`, body: `kmeans = KMeans(n_clusters=3); labels = kmeans.fit_predict(X)` }
    ],
    example: `<span class="sk">from</span> sklearn.cluster <span class="sk">import</span> KMeans
<span class="sk">from</span> sklearn.datasets <span class="sk">import</span> make_blobs
<span class="sk">import</span> numpy <span class="sk">as</span> np

<span class="sc"># Generate synthetic cluster data</span>
X, _ = make_blobs(n_samples=<span class="sn">150</span>, centers=<span class="sn">3</span>, cluster_std=<span class="sn">0.5</span>, random_state=<span class="sn">0</span>)

inertias = []
<span class="sk">for</span> k <span class="sk">in</span> <span class="sb">range</span>(<span class="sn">1</span>, <span class="sn">6</span>):
    kmeans = KMeans(n_clusters=k, random_state=<span class="sn">42</span>, n_init=<span class="sn">10</span>)
    kmeans.fit(X)
    inertias.append(kmeans.inertia_)

<span class="sf">print</span>(<span class="ss">"K vs Inertia (Elbow Method):"</span>)
<span class="sk">for</span> k, inertia <span class="sk">in</span> <span class="sb">enumerate</span>(inertias, <span class="sn">1</span>):
    <span class="sf">print</span>(<span class="ss">f"K={k}: {inertia:.1f}"</span>)`,
    output: `K vs Inertia (Elbow Method):
K=1: 914.8
K=2: 440.0
K=3: 69.9
K=4: 63.8
K=5: 57.8`
  },
  {
    title: `2. Gradient Boosting & XGBoost`,
    subtitle: `State-of-the-art tree ensembles`,
    icon: `fas fa-rocket`,
    col: `#06b6d4`,
    col2: `#0891b2`,
    definition: `<p><strong>Gradient Boosting</strong> builds trees sequentially, where each new tree corrects the errors of the previous ones. <strong>XGBoost</strong> is an optimized, high-performance implementation that dominates tabular data tasks.</p>`,
    keyPoints: [`Boosting reduces bias and variance.`, `Learning rate scales the contribution of each tree.`, `Early stopping halts training when validation performance stops improving, preventing overfitting.`],
    mistakes: [`Setting learning_rate too high with too many estimators.`],
    syntaxRules: [
      { title: `XGBoost Classifer`, body: `from xgboost import XGBClassifier; model = XGBClassifier(n_estimators=100)` }
    ],
    example: `<span class="sc"># Simple GradientBoosting Example (Scikit-Learn)</span>
<span class="sk">from</span> sklearn.ensemble <span class="sk">import</span> GradientBoostingClassifier
<span class="sk">from</span> sklearn.datasets <span class="sk">import</span> make_classification
<span class="sk">from</span> sklearn.model_selection <span class="sk">import</span> train_test_split
<span class="sk">from</span> sklearn.metrics <span class="sk">import</span> roc_auc_score

X, y = make_classification(n_samples=<span class="sn">500</span>, random_state=<span class="sn">42</span>)
X_train, X_test, y_train, y_test = train_test_split(X, y, random_state=<span class="sn">42</span>)

<span class="sc"># In practice, you might use xgboost.XGBClassifier</span>
gbc = GradientBoostingClassifier(n_estimators=<span class="sn">50</span>, learning_rate=<span class="sn">0.1</span>, max_depth=<span class="sn">3</span>, random_state=<span class="sn">42</span>)
gbc.fit(X_train, y_train)

probs = gbc.predict_proba(X_test)[:, <span class="sn">1</span>]
<span class="sf">print</span>(<span class="ss">f"Test AUC-ROC: {roc_auc_score(y_test, probs):.3f}"</span>)`,
    output: `Test AUC-ROC: 0.945`
  },
  {
    title: `3. Model Comparison Framework`,
    subtitle: `Evaluating and selecting the best model`,
    icon: `fas fa-balance-scale`,
    col: `#06b6d4`,
    col2: `#0891b2`,
    definition: `<p>A structured model comparison involves benchmarking multiple algorithms against the same metrics on identical CV folds or holdout sets. Considerations include predictive performance, training time, and interpretability.</p>`,
    keyPoints: [`Linear models are fast and interpretable but may underfit complex data.`, `Tree ensembles (RF, XGBoost) usually yield top performance on tabular data.`, `Always compare models using cross-validation to ensure statistical significance.`],
    mistakes: [`Choosing a complex model that offers a negligible 0.001% improvement over a simple, interpretable linear model.`],
    syntaxRules: [
      { title: `Model Dictionary`, body: `models = {'LR': LogisticRegression(), 'RF': RandomForestClassifier()}` }
    ],
    example: `<span class="sk">from</span> sklearn.linear_model <span class="sk">import</span> LogisticRegression
<span class="sk">from</span> sklearn.ensemble <span class="sk">import</span> RandomForestClassifier
<span class="sk">from</span> sklearn.model_selection <span class="sk">import</span> cross_val_score
<span class="sk">from</span> sklearn.datasets <span class="sk">import</span> make_classification
<span class="sk">import</span> numpy <span class="sk">as</span> np

X, y = make_classification(n_samples=<span class="sn">200</span>, n_informative=<span class="sn">10</span>, random_state=<span class="sn">42</span>)

models = {
    <span class="ss">'Logistic Regression'</span>: LogisticRegression(),
    <span class="ss">'Random Forest'</span>: RandomForestClassifier(n_estimators=<span class="sn">50</span>, random_state=<span class="sn">42</span>)
}

<span class="sk">for</span> name, model <span class="sk">in</span> models.items():
    scores = cross_val_score(model, X, y, cv=<span class="sn">5</span>)
    <span class="sf">print</span>(<span class="ss">f"{name:20s} Mean Acc: {np.mean(scores):.3f}"</span>)`,
    output: `Logistic Regression  Mean Acc: 0.815
Random Forest        Mean Acc: 0.875`
  },
  {
    title: `4. SHAP Explainability`,
    subtitle: `Interpreting complex black-box models`,
    icon: `fas fa-lightbulb`,
    col: `#06b6d4`,
    col2: `#0891b2`,
    definition: `<p><strong>SHAP (SHapley Additive exPlanations)</strong> provides consistent feature importance scores based on game theory. It explains individual predictions by attributing a contribution value to each feature.</p>`,
    keyPoints: [`Global interpretability: Which features matter most overall? (Summary/Beeswarm plots)`, `Local interpretability: Why did the model make this specific prediction? (Force plots)`, `TreeExplainer is highly optimised for tree-based models (RF, XGBoost, LightGBM).`],
    mistakes: [`Confusing correlation with causation when interpreting SHAP values.`],
    syntaxRules: [
      { title: `TreeExplainer`, body: `explainer = shap.TreeExplainer(model); shap_values = explainer.shap_values(X)` }
    ],
    example: `<span class="sc"># Conceptual Example (Requires 'shap' library)</span>
<span class="sk">import</span> pandas <span class="sk">as</span> pd
<span class="sk">from</span> sklearn.ensemble <span class="sk">import</span> RandomForestRegressor

<span class="sc"># Assume we have trained a model</span>
X = pd.DataFrame({<span class="ss">'Age'</span>: [<span class="sn">25</span>, <span class="sn">40</span>, <span class="sn">60</span>], <span class="ss">'Income'</span>: [<span class="sn">50</span>, <span class="sn">80</span>, <span class="sn">40</span>]})
y = [<span class="sn">100</span>, <span class="sn">200</span>, <span class="sn">150</span>]
model = RandomForestRegressor(n_estimators=<span class="sn">10</span>, random_state=<span class="sn">42</span>).fit(X, y)

<span class="sc"># SHAP pseudo-code:</span>
<span class="sc"># import shap</span>
<span class="sc"># explainer = shap.TreeExplainer(model)</span>
<span class="sc"># shap_values = explainer.shap_values(X)</span>
<span class="sc"># shap.summary_plot(shap_values, X)</span>

<span class="sf">print</span>(<span class="ss">"Model trained. SHAP can now attribute output to 'Age' and 'Income'."</span>)`,
    output: `Model trained. SHAP can now attribute output to 'Age' and 'Income'.`
  },
  {
    title: `5. Hyperparameter Tuning`,
    subtitle: `Optimising model configurations`,
    icon: `fas fa-tachometer-alt`,
    col: `#06b6d4`,
    col2: `#0891b2`,
    definition: `<p>Hyperparameters are configuration settings external to the model architecture (e.g., tree depth, learning rate). <strong>Tuning</strong> involves systematically searching for the best hyperparameters using techniques like Grid Search, Random Search, or Bayesian Optimization.</p>`,
    keyPoints: [`Grid Search tests all combinations exhaustively (slow).`, `Random Search tests a random sample of combinations (often faster and surprisingly effective).`, `Always tune using cross-validation on the training set.`],
    mistakes: [`Tuning hyperparameters on the final Test set (Data Leakage).`],
    syntaxRules: [
      { title: `RandomizedSearchCV`, body: `search = RandomizedSearchCV(model, param_distributions=grid, n_iter=10)` }
    ],
    example: `<span class="sk">from</span> sklearn.model_selection <span class="sk">import</span> RandomizedSearchCV
<span class="sk">from</span> sklearn.ensemble <span class="sk">import</span> RandomForestClassifier
<span class="sk">from</span> sklearn.datasets <span class="sk">import</span> make_classification
<span class="sk">from</span> scipy.stats <span class="sk">import</span> randint

X, y = make_classification(n_samples=<span class="sn">100</span>, random_state=<span class="sn">42</span>)

param_dist = {
    <span class="ss">'n_estimators'</span>: randint(<span class="sn">10</span>, <span class="sn">100</span>),
    <span class="ss">'max_depth'</span>: randint(<span class="sn">1</span>, <span class="sn">10</span>)
}

rf = RandomForestClassifier(random_state=<span class="sn">42</span>)
search = RandomizedSearchCV(rf, param_distributions=param_dist, n_iter=<span class="sn">5</span>, cv=<span class="sn">3</span>, random_state=<span class="sn">42</span>)
search.fit(X, y)

<span class="sf">print</span>(<span class="ss">f"Best Params: {search.best_params_}"</span>)
<span class="sf">print</span>(<span class="ss">f"Best Score: {search.best_score_:.3f}"</span>)`,
    output: `Best Params: {'max_depth': 7, 'n_estimators': 61}
Best Score: 0.950`
  },
  {
    title: `6. Production Readiness`,
    subtitle: `Deploying models to the real world`,
    icon: `fas fa-check-circle`,
    col: `#06b6d4`,
    col2: `#0891b2`,
    definition: `<p>A model is only useful when deployed. This involves saving the trained model pipeline, loading it into an application, handling missing inputs, deciding on optimal prediction thresholds, and monitoring for concept drift over time.</p>`,
    keyPoints: [`Use joblib or pickle to save Scikit-learn pipelines.`, `Save the ENTIRE pipeline (including scalers and encoders), not just the model.`, `Concept Drift: Statistical properties of the target variable change over time.`],
    mistakes: [`Failing to track model versions, making rollbacks impossible if the new model fails.`],
    syntaxRules: [
      { title: `Joblib Save`, body: `import joblib; joblib.dump(pipeline, 'model.pkl')` }
    ],
    example: `<span class="sk">import</span> joblib
<span class="sk">from</span> sklearn.linear_model <span class="sk">import</span> LogisticRegression
<span class="sk">import</span> numpy <span class="sk">as</span> np
<span class="sk">import</span> os

<span class="sc"># Train a model</span>
model = LogisticRegression()
X = np.array([[<span class="sn">1</span>], [<span class="sn">2</span>], [<span class="sn">3</span>]])
y = np.array([<span class="sn">0</span>, <span class="sn">0</span>, <span class="sn">1</span>])
model.fit(X, y)

<span class="sc"># Save the model to disk</span>
model_file = <span class="ss">'prod_model.pkl'</span>
joblib.dump(model, model_file)

<span class="sc"># Later... Load the model and predict in production</span>
loaded_model = joblib.load(model_file)
new_data = np.array([[<span class="sn">2.5</span>]])
pred = loaded_model.predict(new_data)

<span class="sf">print</span>(<span class="ss">f"Prediction on new data: {pred}"</span>)

<span class="sc"># Cleanup</span>
<span class="sk">if</span> os.path.exists(model_file): os.remove(model_file)`,
    output: `Prediction on new data: [1]`
  }
];
