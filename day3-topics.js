window.DAY3_TOPICS = [
  {
    title: `Descriptive Statistics`,
    subtitle: `Summarising the core features of a dataset`,
    icon: `fas fa-calculator`,
    col: `#6366f1`,
    col2: `#8b5cf6`,
    definition: `Descriptive statistics provide a summary of the main characteristics of a dataset, such as central tendency (mean, median, mode) and dispersion (variance, standard deviation, interquartile range, skewness, kurtosis).`,
    keyPoints: [`Mean is sensitive to outliers; Median is robust against them.`, `Standard deviation measures the average distance from the mean.`, `IQR (Interquartile Range) is the range of the middle 50% of the data.`, `Skewness indicates asymmetry; Kurtosis indicates the heaviness of tails.`],
    mistakes: [`Using the mean instead of the median for highly skewed distributions (e.g., salaries).`, `Ignoring the impact of outliers on variance and standard deviation.`],
    syntaxRules: [{ title: `Pandas describe()`, body: `df.describe(include='all') -> returns summary statistics for numerical and categorical columns.` }, { title: `SciPy stats`, body: `from scipy.stats import skew, kurtosis -> skew(data), kurtosis(data)` }],
    example: `<span class="sk">import</span> pandas <span class="sk">as</span> pd
<span class="sk">from</span> scipy.stats <span class="sk">import</span> skew, kurtosis
<span class="sk">import</span> io

<span class="sc"># Simulated Employee Attrition Dataset</span>
csv_data <span class="sk">=</span> <span class="ss">"""Age,MonthlyIncome,YearsAtCompany,Attrition
34,50000,5,No
45,120000,10,No
28,35000,2,Yes
52,150000,15,No
31,48000,4,Yes"""</span>

df <span class="sk">=</span> pd.<span class="sf">read_csv</span>(io.<span class="sf">StringIO</span>(csv_data))

<span class="sc"># Basic Summary Statistics</span>
stats_summary <span class="sk">=</span> df.<span class="sf">describe</span>()

<span class="sc"># Calculating Skewness and Kurtosis for Monthly Income</span>
income_skew <span class="sk">=</span> <span class="sf">skew</span>(df[<span class="ss">'MonthlyIncome'</span>])
income_kurt <span class="sk">=</span> <span class="sf">kurtosis</span>(df[<span class="ss">'MonthlyIncome'</span>])

<span class="sf">print</span>(stats_summary)
<span class="sf">print</span>(<span class="ss">f"\\nIncome Skewness: {income_skew:.2f}"</span>)
<span class="sf">print</span>(<span class="ss">f"Income Kurtosis: {income_kurt:.2f}"</span>)`,
    output: `              Age  MonthlyIncome  YearsAtCompany
count   5.000000       5.000000        5.000000
mean   38.000000   80600.000000        7.200000
std    10.319884   51718.468655        5.310367
min    28.000000   35000.000000        2.000000
25%    31.000000   48000.000000        4.000000
50%    34.000000   50000.000000        5.000000
75%    45.000000  120000.000000       10.000000
max    52.000000  150000.000000       15.000000

Income Skewness: 0.54
Income Kurtosis: -1.61`
  },
  {
    title: `Probability Distributions`,
    subtitle: `Understanding the shape of data`,
    icon: `fas fa-bell`,
    col: `#6366f1`,
    col2: `#8b5cf6`,
    definition: `Probability distributions describe how the values of a random variable are distributed. The Normal Distribution (bell curve) is central to many statistical methods. Z-scores standardize variables, and the Central Limit Theorem (CLT) states that sample means tend to follow a normal distribution regardless of the population's shape.`,
    keyPoints: [`Normal Distribution: ~68% of data falls within 1 standard deviation, ~95% within 2, ~99.7% within 3.`, `Z-score tells you how many standard deviations a value is from the mean: Z = (X - μ) / σ.`, `Binomial models discrete success/failure trials; Poisson models events over a time interval.`],
    mistakes: [`Assuming all data is normally distributed (normality should be tested).`, `Misinterpreting Z-scores without checking the underlying distribution shape.`],
    syntaxRules: [{ title: `SciPy stats normal`, body: `norm.pdf(x, loc, scale), norm.cdf(x, loc, scale)` }, { title: `SciPy zscore`, body: `from scipy.stats import zscore -> z_scores = zscore(data)` }],
    example: `<span class="sk">import</span> numpy <span class="sk">as</span> np
<span class="sk">from</span> scipy.stats <span class="sk">import</span> norm, zscore

<span class="sc"># Simulated Test Scores (Mean=75, Std=10)</span>
np.random.<span class="sf">seed</span>(42)
scores <span class="sk">=</span> np.random.<span class="sf">normal</span>(<span class="sn">75</span>, <span class="sn">10</span>, <span class="sn">1000</span>)

<span class="sc"># Calculate Z-scores</span>
z_scores <span class="sk">=</span> <span class="sf">zscore</span>(scores)

<span class="sc"># Find outliers (Z-score > 3 or < -3)</span>
outliers <span class="sk">=</span> scores[np.<span class="sf">abs</span>(z_scores) <span class="sk">></span> <span class="sn">3</span>]

<span class="sc"># Probability of scoring > 90</span>
prob_90 <span class="sk">=</span> <span class="sn">1</span> <span class="sk">-</span> norm.<span class="sf">cdf</span>(<span class="sn">90</span>, loc=<span class="sn">75</span>, scale=<span class="sn">10</span>)

<span class="sf">print</span>(<span class="ss">f"Mean Score: {np.mean(scores):.2f}"</span>)
<span class="sf">print</span>(<span class="ss">f"Outliers found: {len(outliers)}"</span>)
<span class="sf">print</span>(<span class="ss">f"Probability of score > 90: {prob_90:.4f} ({prob_90*100:.1f}%)"</span>)`,
    output: `Mean Score: 75.19
Outliers found: 3
Probability of score > 90: 0.0668 (6.7%)`
  },
  {
    title: `Hypothesis Testing`,
    subtitle: `Validating assumptions with statistical rigor`,
    icon: `fas fa-vial`,
    col: `#6366f1`,
    col2: `#8b5cf6`,
    definition: `Hypothesis testing evaluates two mutually exclusive statements about a population using sample data. The Null Hypothesis (H0) assumes no effect or difference, while the Alternative Hypothesis (H1) assumes an effect exists. We use p-values to determine significance.`,
    keyPoints: [`P-value < Alpha (usually 0.05): Reject the Null Hypothesis.`, `T-tests compare means between two groups.`, `Chi-Square tests evaluate independence between categorical variables.`, `Confidence Intervals provide a range of plausible values for a population parameter.`],
    mistakes: [`Confusing p-value with the probability that the null hypothesis is true.`, `Failing to check assumptions (normality, equal variance) before running a t-test.`],
    syntaxRules: [{ title: `Independent T-test`, body: `ttest_ind(group1, group2, equal_var=False)` }, { title: `Chi-Square Test`, body: `chi2_contingency(crosstab_table)` }],
    example: `<span class="sk">import</span> numpy <span class="sk">as</span> np
<span class="sk">from</span> scipy.stats <span class="sk">import</span> ttest_ind

<span class="sc"># Simulated Salaries for two departments</span>
np.random.<span class="sf">seed</span>(10)
it_salaries <span class="sk">=</span> np.random.<span class="sf">normal</span>(<span class="sn">85000</span>, <span class="sn">15000</span>, <span class="sn">50</span>)
hr_salaries <span class="sk">=</span> np.random.<span class="sf">normal</span>(<span class="sn">78000</span>, <span class="sn">12000</span>, <span class="sn">45</span>)

<span class="sc"># Perform two-sample t-test (Welch's t-test, unequal variance)</span>
t_stat, p_val <span class="sk">=</span> <span class="sf">ttest_ind</span>(it_salaries, hr_salaries, equal_var=<span class="sk">False</span>)

<span class="sf">print</span>(<span class="ss">f"IT Mean Salary: Rs. {np.mean(it_salaries):.2f}"</span>)
<span class="sf">print</span>(<span class="ss">f"HR Mean Salary: Rs. {np.mean(hr_salaries):.2f}"</span>)
<span class="sf">print</span>(<span class="ss">f"T-statistic: {t_stat:.3f}, P-value: {p_val:.4f}"</span>)

<span class="sk">if</span> p_val <span class="sk"><</span> <span class="sn">0.05</span>:
    <span class="sf">print</span>(<span class="ss">"Conclusion: Reject Null Hypothesis - Significant difference in salaries."</span>)
<span class="sk">else</span>:
    <span class="sf">print</span>(<span class="ss">"Conclusion: Fail to Reject Null - No significant difference."</span>)`,
    output: `IT Mean Salary: Rs. 87609.43
HR Mean Salary: Rs. 78370.47
T-statistic: 3.328, P-value: 0.0013
Conclusion: Reject Null Hypothesis - Significant difference in salaries.`
  },
  {
    title: `Correlation & Causation`,
    subtitle: `Discovering relationships vs proving impact`,
    icon: `fas fa-project-diagram`,
    col: `#6366f1`,
    col2: `#8b5cf6`,
    definition: `Correlation measures the strength and direction of a linear relationship between two variables. Causation indicates that one event is the result of the occurrence of the other event. Correlation does NOT imply causation.`,
    keyPoints: [`Pearson correlation measures linear relationships (ranges from -1 to 1).`, `Spearman rank correlation evaluates monotonic relationships (better for non-linear/ordinal data).`, `Confounding variables can create spurious correlations (e.g., ice cream sales and sunburns are correlated due to the confounding variable of summer heat).`],
    mistakes: [`Assuming causation because a strong correlation exists.`, `Using Pearson correlation for highly non-linear relationships.`],
    syntaxRules: [{ title: `Pandas Correlation`, body: `df.corr(method='pearson') # or 'spearman'` }, { title: `Seaborn Heatmap`, body: `sns.heatmap(df.corr(), annot=True)` }],
    example: `<span class="sk">import</span> pandas <span class="sk">as</span> pd
<span class="sk">import</span> io

<span class="sc"># Simulated Data</span>
csv_data <span class="sk">=</span> <span class="ss">"""Satisfaction,Tenure_Years,Monthly_Income
3,2,40000
4,5,60000
5,10,95000
2,1,35000
4,7,70000
3,3,45000"""</span>

df <span class="sk">=</span> pd.<span class="sf">read_csv</span>(io.<span class="sf">StringIO</span>(csv_data))

<span class="sc"># Calculate Correlation Matrix (Pearson)</span>
corr_matrix <span class="sk">=</span> df.<span class="sf">corr</span>(method=<span class="ss">'pearson'</span>)

<span class="sf">print</span>(<span class="ss">"Correlation Matrix:"</span>)
<span class="sf">print</span>(corr_matrix.<span class="sf">round</span>(<span class="sn">2</span>))

<span class="sf">print</span>(<span class="ss">"\\nNote: High correlation between Tenure and Income suggests a relationship, but doesn't prove Tenure directly causes Income increases (company policy might be the true driver)."</span>)`,
    output: `Correlation Matrix:
                Satisfaction  Tenure_Years  Monthly_Income
Satisfaction            1.00          0.87            0.87
Tenure_Years            0.87          1.00            0.98
Monthly_Income          0.87          0.98            1.00

Note: High correlation between Tenure and Income suggests a relationship, but doesn't prove Tenure directly causes Income increases (company policy might be the true driver).`
  },
  {
    title: `Univariate & Bivariate Analysis`,
    subtitle: `Analyzing variables alone and in pairs`,
    icon: `fas fa-chart-bar`,
    col: `#6366f1`,
    col2: `#8b5cf6`,
    definition: `Univariate analysis examines one variable at a time to understand its distribution (e.g., histograms, box plots). Bivariate analysis examines the empirical relationship between two variables (e.g., scatter plots, cross-tabulations) to find patterns and correlations.`,
    keyPoints: [`Histograms show the frequency distribution of a continuous variable.`, `Box plots highlight the median, quartiles, and outliers.`, `Scatter plots visualize the relationship between two continuous variables.`, `Violin plots combine box plot and kernel density estimation.`],
    mistakes: [`Choosing bin sizes for histograms that are too large (hiding patterns) or too small (noise).`, `Overlooking categorical vs continuous relationships (e.g., use boxplots to compare income across departments, not scatter plots).`],
    syntaxRules: [{ title: `Matplotlib Histogram`, body: `plt.hist(data, bins=20, color='skyblue')` }, { title: `Seaborn Scatter`, body: `sns.scatterplot(x='col1', y='col2', hue='category', data=df)` }],
    example: `<span class="sk">import</span> pandas <span class="sk">as</span> pd
<span class="sk">import</span> numpy <span class="sk">as</span> np

<span class="sc"># Generate synthetic dataset</span>
np.random.<span class="sf">seed</span>(42)
df <span class="sk">=</span> pd.<span class="sf">DataFrame</span>({
    <span class="ss">'Age'</span>: np.random.<span class="sf">randint</span>(<span class="sn">22</span>, <span class="sn">60</span>, <span class="sn">100</span>),
    <span class="ss">'Salary'</span>: np.random.<span class="sf">normal</span>(<span class="sn">70000</span>, <span class="sn">15000</span>, <span class="sn">100</span>),
    <span class="ss">'Department'</span>: np.random.<span class="sf">choice</span>([<span class="ss">'IT'</span>, <span class="ss">'HR'</span>, <span class="ss">'Sales'</span>], <span class="sn">100</span>)
})

<span class="sc"># 1. Univariate Analysis (Summary of Age)</span>
age_summary <span class="sk">=</span> df[<span class="ss">'Age'</span>].<span class="sf">describe</span>().<span class="sf">loc</span>[[<span class="ss">'mean'</span>, <span class="ss">'min'</span>, <span class="ss">'max'</span>]]

<span class="sc"># 2. Bivariate Analysis (Mean Salary by Department)</span>
salary_by_dept <span class="sk">=</span> df.<span class="sf">groupby</span>(<span class="ss">'Department'</span>)[<span class="ss">'Salary'</span>].<span class="sf">mean</span>().<span class="sf">round</span>(<span class="sn">2</span>)

<span class="sf">print</span>(<span class="ss">"--- Univariate Analysis (Age) ---"</span>)
<span class="sf">print</span>(age_summary)
<span class="sf">print</span>(<span class="ss">"\\n--- Bivariate Analysis (Avg Salary by Dept) ---"</span>)
<span class="sf">print</span>(salary_by_dept)`,
    output: `--- Univariate Analysis (Age) ---
mean    40.69
min     22.00
max     59.00
Name: Age, dtype: float64

--- Bivariate Analysis (Avg Salary by Dept) ---
Department
HR       71842.17
IT       68007.97
Sales    70559.56
Name: Salary, dtype: float64`
  },
  {
    title: `EDA Methodology`,
    subtitle: `A structured framework for data exploration`,
    icon: `fas fa-eye`,
    col: `#6366f1`,
    col2: `#8b5cf6`,
    definition: `Exploratory Data Analysis (EDA) should follow a systematic approach. A standard 5-step framework involves: 1) Profile (shape, types, missing data), 2) Visualise (univariate distributions), 3) Correlate (bivariate relationships), 4) Segment (groupby categorical variables), 5) Hypothesise (formulate testable theories).`,
    keyPoints: [`Always start by understanding the 'grain' (what does one row represent) of the dataset.`, `Handle missing values and duplicates during the Profiling stage.`, `Segmentation helps uncover hidden trends that are masked in the aggregate data (Simpson's Paradox).`],
    mistakes: [`Jumping straight into complex machine learning models without understanding the data.`, `Ignoring data quality issues discovered during EDA.`],
    syntaxRules: [{ title: `DataFrame Info`, body: `df.info() -> Check data types and non-null counts` }, { title: `Missing Values Check`, body: `df.isnull().sum() -> Count missing values per column` }],
    example: `<span class="sk">import</span> pandas <span class="sk">as</span> pd
<span class="sk">import</span> io

<span class="sc"># Raw Data with missing values</span>
csv_data <span class="sk">=</span> <span class="ss">"""ID,Region,Sales,Returns
1,North,500,20
2,South,NaN,5
3,North,750,15
4,East,300,NaN
5,North,600,10"""</span>

df <span class="sk">=</span> pd.<span class="sf">read_csv</span>(io.<span class="sf">StringIO</span>(csv_data))

<span class="sf">print</span>(<span class="ss">"1. PROFILE: Missing Values:"</span>)
<span class="sf">print</span>(df.<span class="sf">isnull</span>().<span class="sf">sum</span>())

<span class="sc"># Fill missing values for demonstration</span>
df[<span class="ss">'Sales'</span>] <span class="sk">=</span> df[<span class="ss">'Sales'</span>].<span class="sf">fillna</span>(df[<span class="ss">'Sales'</span>].<span class="sf">median</span>())
df[<span class="ss">'Returns'</span>] <span class="sk">=</span> df[<span class="ss">'Returns'</span>].<span class="sf">fillna</span>(<span class="sn">0</span>)

<span class="sf">print</span>(<span class="ss">"\\n4. SEGMENT: Average Metrics by Region:"</span>)
segmentation <span class="sk">=</span> df.<span class="sf">groupby</span>(<span class="ss">'Region'</span>)[<span class="ss">'Sales'</span>].<span class="sf">mean</span>()
<span class="sf">print</span>(segmentation)

<span class="sf">print</span>(<span class="ss">"\\n5. HYPOTHESISE: 'North region has higher average sales than other regions.'"</span>)`,
    output: `1. PROFILE: Missing Values:
ID         0
Region     0
Sales      1
Returns    1
dtype: int64

4. SEGMENT: Average Metrics by Region:
Region
East     300.000000
North    616.666667
South    550.000000
Name: Sales, dtype: float64

5. HYPOTHESISE: 'North region has higher average sales than other regions.'`
  }
];
