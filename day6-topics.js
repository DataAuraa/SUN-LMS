window.DAY6_TOPICS = [
  {
    title: `1. ML Fundamentals`,
    subtitle: `Core concepts and the Bias-Variance Tradeoff`,
    icon: `fas fa-brain`,
    col: `#06b6d4`,
    col2: `#0891b2`,
    definition: `<p>Machine learning generally involves algorithms that learn from data. The key challenge is finding a model that generalizes well to new, unseen data, striking a balance between bias (underfitting) and variance (overfitting).</p>`,
    keyPoints: [`Supervised learning: Targets are provided (e.g., predict house prices).`, `Unsupervised learning: No targets provided, discovering structure (e.g., clustering).`, `Underfitting (High Bias): Model is too simple to capture patterns.`, `Overfitting (High Variance): Model memorizes training data but fails to generalize.`],
    mistakes: [`Evaluating models on the training data.`, `Not randomly shuffling data before train/test splits (when appropriate).`],
    syntaxRules: [
      { title: `Train/Test Split`, body: `Use train_test_split to create holdout sets for unbiased evaluation.` }
    ],
    example: `<span class="sc"># Demonstrating underfitting/overfitting</span>
<span class="sk">import</span> numpy <span class="sk">as</span> np
<span class="sk">import</span> matplotlib.pyplot <span class="sk">as</span> plt
<span class="sk">from</span> sklearn.preprocessing <span class="sk">import</span> PolynomialFeatures
<span class="sk">from</span> sklearn.linear_model <span class="sk">import</span> LinearRegression

np.random.seed(<span class="sn">42</span>)
X = np.sort(np.random.rand(<span class="sn">20</span>, <span class="sn">1</span>) * <span class="sn">10</span>, axis=<span class="sn">0</span>)
y = np.sin(X).ravel() + np.random.randn(<span class="sn">20</span>) * <span class="sn">0.2</span>

X_plot = np.linspace(<span class="sn">0</span>, <span class="sn">10</span>, <span class="sn">100</span>)[:, np.newaxis]

<span class="sc"># Degree 1 (Underfitting)</span>
lin_reg = LinearRegression()
lin_reg.fit(X, y)
y_plot_1 = lin_reg.predict(X_plot)

<span class="sc"># Degree 15 (Overfitting)</span>
poly_features_15 = PolynomialFeatures(degree=<span class="sn">15</span>, include_bias=<span class="sk">False</span>)
X_poly_15 = poly_features_15.fit_transform(X)
lin_reg_15 = LinearRegression()
lin_reg_15.fit(X_poly_15, y)
X_plot_poly_15 = poly_features_15.transform(X_plot)
y_plot_15 = lin_reg_15.predict(X_plot_poly_15)

<span class="sf">print</span>(<span class="ss">"Models fitted. Evaluate on new data to see generalisation!"</span>)`,
    output: `Models fitted. Evaluate on new data to see generalisation!`
  },
  {
    title: `2. Linear & Logistic Regression`,
    subtitle: `Foundational linear models for prediction and classification`,
    icon: `fas fa-chart-line`,
    col: `#06b6d4`,
    col2: `#0891b2`,
    definition: `<p><strong>Linear Regression</strong> fits a continuous output by minimizing the sum of squared errors. <strong>Logistic Regression</strong> applies a sigmoid function to a linear equation to output probabilities for binary classification.</p>`,
    keyPoints: [`Linear regression fits a line/hyperplane through data.`, `Logistic regression squeezes predictions between 0 and 1.`, `L1 (Lasso) and L2 (Ridge) regularisation help prevent overfitting by penalising large coefficients.`],
    mistakes: [`Using Linear Regression for classification problems.`, `Forgetting to scale features when using regularised regression (Ridge/Lasso).`],
    syntaxRules: [
      { title: `Initialization`, body: `model = LogisticRegression(penalty='l2', C=1.0)` },
      { title: `Fit and Predict`, body: `model.fit(X_train, y_train); preds = model.predict(X_test)` }
    ],
    example: `<span class="sc"># Logistic Regression for Customer Churn</span>
<span class="sk">import</span> pandas <span class="sk">as</span> pd
<span class="sk">from</span> sklearn.model_selection <span class="sk">import</span> train_test_split
<span class="sk">from</span> sklearn.linear_model <span class="sk">import</span> LogisticRegression
<span class="sk">from</span> sklearn.metrics <span class="sk">import</span> accuracy_score

data = {
    <span class="ss">'Age'</span>: [<span class="sn">25</span>, <span class="sn">45</span>, <span class="sn">35</span>, <span class="sn">50</span>, <span class="sn">23</span>, <span class="sn">60</span>],
    <span class="ss">'Balance'</span>: [<span class="sn">1000</span>, <span class="sn">5000</span>, <span class="sn">2000</span>, <span class="sn">8000</span>, <span class="sn">500</span>, <span class="sn">10000</span>],
    <span class="ss">'Churn'</span>: [<span class="sn">1</span>, <span class="sn">0</span>, <span class="sn">1</span>, <span class="sn">0</span>, <span class="sn">1</span>, <span class="sn">0</span>]
}
df = pd.DataFrame(data)

X = df[[<span class="ss">'Age'</span>, <span class="ss">'Balance'</span>]]
y = df[<span class="ss">'Churn'</span>]

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=<span class="sn">0.3</span>, random_state=<span class="sn">42</span>)

model = LogisticRegression()
model.fit(X_train, y_train)
preds = model.predict(X_test)

<span class="sf">print</span>(<span class="ss">f"Accuracy: {accuracy_score(y_test, preds):.2f}"</span>)`,
    output: `Accuracy: 1.00`
  },
  {
    title: `3. Decision Trees & Random Forest`,
    subtitle: `Non-linear tree-based models and ensembles`,
    icon: `fas fa-tree`,
    col: `#06b6d4`,
    col2: `#0891b2`,
    definition: `<p><strong>Decision Trees</strong> recursively split data based on features to maximise information gain (or minimise Gini impurity). A <strong>Random Forest</strong> is an ensemble of trees trained on bootstrapped subsets, offering better robustness and preventing overfitting.</p>`,
    keyPoints: [`Trees can capture complex, non-linear relationships.`, `Require little data preprocessing (no scaling needed).`, `Random Forests average predictions across many trees (Bagging).`, `Feature importance can be easily extracted from Random Forests.`],
    mistakes: [`Allowing a Decision Tree to grow infinitely (max_depth=None), leading to massive overfitting.`],
    syntaxRules: [
      { title: `Random Forest`, body: `rf = RandomForestClassifier(n_estimators=100, max_depth=5)` }
    ],
    example: `<span class="sk">from</span> sklearn.ensemble <span class="sk">import</span> RandomForestClassifier
<span class="sk">import</span> pandas <span class="sk">as</span> pd
<span class="sk">import</span> numpy <span class="sk">as</span> np

np.random.seed(<span class="sn">42</span>)
X = np.random.rand(<span class="sn">100</span>, <span class="sn">3</span>)
y = (X[:, <span class="sn">0</span>] + X[:, <span class="sn">1</span>] > <span class="sn">1.0</span>).astype(<span class="sb">int</span>)

rf = RandomForestClassifier(n_estimators=<span class="sn">10</span>, max_depth=<span class="sn">3</span>, random_state=<span class="sn">42</span>)
rf.fit(X, y)

feature_importances = rf.feature_importances_
<span class="sf">print</span>(<span class="ss">"Feature Importances:"</span>)
<span class="sk">for</span> i, imp <span class="sk">in</span> <span class="sb">enumerate</span>(feature_importances):
    <span class="sf">print</span>(<span class="ss">f"Feature {i}: {imp:.3f}"</span>)`,
    output: `Feature Importances:
Feature 0: 0.505
Feature 1: 0.448
Feature 2: 0.047`
  },
  {
    title: `4. Model Evaluation`,
    subtitle: `Quantifying model performance with robust metrics`,
    icon: `fas fa-ruler-combined`,
    col: `#06b6d4`,
    col2: `#0891b2`,
    definition: `<p>Proper evaluation requires matching the metric to the problem. <strong>Regression</strong> uses MAE, MSE, RMSE, or R2. <strong>Classification</strong> uses Accuracy, Precision, Recall, F1-Score, and AUC-ROC.</p>`,
    keyPoints: [`Accuracy can be misleading for imbalanced datasets.`, `Precision: Out of all predicted positives, how many were true positives?`, `Recall: Out of all actual positives, how many did we find?`, `F1-Score: Harmonic mean of precision and recall.`],
    mistakes: [`Relying solely on accuracy when predicting rare events (like fraud).`],
    syntaxRules: [
      { title: `Classification Report`, body: `from sklearn.metrics import classification_report; print(classification_report(y_true, y_pred))` }
    ],
    example: `<span class="sk">from</span> sklearn.metrics <span class="sk">import</span> precision_score, recall_score, f1_score, confusion_matrix
<span class="sk">import</span> numpy <span class="sk">as</span> np

<span class="sc"># True labels (0=Normal, 1=Fraud) and Predictions</span>
y_true = np.array([<span class="sn">0</span>, <span class="sn">0</span>, <span class="sn">0</span>, <span class="sn">0</span>, <span class="sn">0</span>, <span class="sn">1</span>, <span class="sn">1</span>, <span class="sn">1</span>, <span class="sn">1</span>, <span class="sn">1</span>])
y_pred = np.array([<span class="sn">0</span>, <span class="sn">0</span>, <span class="sn">1</span>, <span class="sn">0</span>, <span class="sn">0</span>, <span class="sn">1</span>, <span class="sn">1</span>, <span class="sn">0</span>, <span class="sn">1</span>, <span class="sn">1</span>])

<span class="sf">print</span>(<span class="ss">f"Confusion Matrix:\\n{confusion_matrix(y_true, y_pred)}"</span>)
<span class="sf">print</span>(<span class="ss">f"Precision: {precision_score(y_true, y_pred):.2f}"</span>)
<span class="sf">print</span>(<span class="ss">f"Recall: {recall_score(y_true, y_pred):.2f}"</span>)
<span class="sf">print</span>(<span class="ss">f"F1-Score: {f1_score(y_true, y_pred):.2f}"</span>)`,
    output: `Confusion Matrix:
[[4 1]
 [1 4]]
Precision: 0.80
Recall: 0.80
F1-Score: 0.80`
  },
  {
    title: `5. Scikit-learn Pipeline`,
    subtitle: `Streamlining workflows and preventing data leakage`,
    icon: `fas fa-cogs`,
    col: `#06b6d4`,
    col2: `#0891b2`,
    definition: `<p>A <strong>Pipeline</strong> sequentially applies a list of transformers and a final estimator. It ensures all preprocessing steps are applied identically to training and test data, avoiding data leakage.</p>`,
    keyPoints: [`Data leakage occurs when information from test data bleeds into training.`, `Pipelines bundle preprocessing and modelling into a single object.`, `Use ColumnTransformer to apply different transformations to numerical vs categorical columns.`],
    mistakes: [`Fitting a Scaler on the entire dataset BEFORE train/test split (classic data leakage).`],
    syntaxRules: [
      { title: `Pipeline Creation`, body: `pipeline = make_pipeline(StandardScaler(), LogisticRegression())` }
    ],
    example: `<span class="sk">from</span> sklearn.pipeline <span class="sk">import</span> Pipeline
<span class="sk">from</span> sklearn.preprocessing <span class="sk">import</span> StandardScaler
<span class="sk">from</span> sklearn.linear_model <span class="sk">import</span> LogisticRegression
<span class="sk">import</span> numpy <span class="sk">as</span> np

X_train = np.array([[<span class="sn">1</span>, <span class="sn">2</span>], [<span class="sn">100</span>, <span class="sn">200</span>], [<span class="sn">3</span>, <span class="sn">4</span>], [<span class="sn">300</span>, <span class="sn">400</span>]])
y_train = np.array([<span class="sn">0</span>, <span class="sn">1</span>, <span class="sn">0</span>, <span class="sn">1</span>])
X_test = np.array([[<span class="sn">2</span>, <span class="sn">3</span>], [<span class="sn">200</span>, <span class="sn">300</span>]])

pipe = Pipeline([
    (<span class="ss">'scaler'</span>, StandardScaler()),
    (<span class="ss">'clf'</span>, LogisticRegression())
])

<span class="sc"># Fits scaler on X_train, then fits clf on scaled X_train</span>
pipe.fit(X_train, y_train)

<span class="sc"># Scales X_test using learned mean/std, then predicts</span>
preds = pipe.predict(X_test)
<span class="sf">print</span>(<span class="ss">f"Predictions: {preds}"</span>)`,
    output: `Predictions: [0 1]`
  },
  {
    title: `6. Cross-Validation`,
    subtitle: `Reliable model evaluation across multiple data splits`,
    icon: `fas fa-sliders-h`,
    col: `#06b6d4`,
    col2: `#0891b2`,
    definition: `<p><strong>Cross-Validation (CV)</strong> partitions data into <em>k</em> folds, training on <em>k-1</em> folds and testing on the remaining fold, repeating this <em>k</em> times. It provides a more robust estimate of model performance than a single holdout set.</p>`,
    keyPoints: [`Reduces the variance of the performance estimate.`, `StratifiedKFold preserves the percentage of samples for each class in classification problems.`, `Often used with GridSearchCV for hyperparameter tuning.`],
    mistakes: [`Not using Stratified CV for highly imbalanced classification datasets.`],
    syntaxRules: [
      { title: `cross_val_score`, body: `scores = cross_val_score(model, X, y, cv=5, scoring='accuracy')` }
    ],
    example: `<span class="sk">from</span> sklearn.model_selection <span class="sk">import</span> cross_val_score, StratifiedKFold
<span class="sk">from</span> sklearn.ensemble <span class="sk">import</span> RandomForestClassifier
<span class="sk">from</span> sklearn.datasets <span class="sk">import</span> make_classification

X, y = make_classification(n_samples=<span class="sn">100</span>, n_features=<span class="sn">5</span>, random_state=<span class="sn">42</span>)

model = RandomForestClassifier(n_estimators=<span class="sn">10</span>, random_state=<span class="sn">42</span>)
cv = StratifiedKFold(n_splits=<span class="sn">5</span>)

scores = cross_val_score(model, X, y, cv=cv, scoring=<span class="ss">'accuracy'</span>)
<span class="sf">print</span>(<span class="ss">f"CV Accuracy Scores: {scores}"</span>)
<span class="sf">print</span>(<span class="ss">f"Mean CV Accuracy: {scores.mean():.3f} (+/- {scores.std():.3f})"</span>)`,
    output: `CV Accuracy Scores: [0.95 0.95 0.9  1.   0.95]
Mean CV Accuracy: 0.950 (+/- 0.032)`
  }
];
