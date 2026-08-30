window.DAY4_TOPICS = [
  {
    title: `Visualisation Principles`,
    subtitle: `Choosing the right chart and minimizing clutter`,
    icon: `fas fa-palette`,
    col: `#6366f1`,
    col2: `#8b5cf6`,
    definition: `Effective data visualisation relies on choosing the appropriate chart type for the question (comparison, composition, distribution, relationship) and applying design principles like minimizing data-ink ratio and utilizing Gestalt principles (proximity, similarity) to guide the viewer's eye.`,
    keyPoints: [`Comparison: Bar charts (categorical), Line charts (time series).`, `Composition: Stacked bar charts, Waterfall charts (avoid pie charts for many categories).`, `Data-ink ratio: Maximize ink used to represent data; remove gridlines, borders, and 3D effects.`, `Use color strategically to highlight insights, not just to make it colorful.`],
    mistakes: [`Using pie charts with more than 3-4 slices, making it hard to compare angles.`, `Not starting bar chart y-axes at zero, which distorts the perception of scale.`],
    syntaxRules: [{ title: `Chart Selection`, body: `Time -> Line Chart; Categories -> Bar Chart; Distribution -> Histogram; Relationship -> Scatter.` }],
    example: `<span class="sc"># Conceptual Example: Choosing the right chart logic</span>
<span class="sk">def</span> <span class="sf">recommend_chart</span>(data_type, objective):
    <span class="sk">if</span> objective <span class="sk">==</span> <span class="ss">'trend_over_time'</span>:
        <span class="sk">return</span> <span class="ss">'Line Chart'</span>
    <span class="sk">elif</span> objective <span class="sk">==</span> <span class="ss">'categorical_comparison'</span>:
        <span class="sk">return</span> <span class="ss">'Bar Chart (Horizontal if labels are long)'</span>
    <span class="sk">elif</span> objective <span class="sk">==</span> <span class="ss">'distribution'</span>:
        <span class="sk">return</span> <span class="ss">'Histogram or Box Plot'</span>
    <span class="sk">elif</span> objective <span class="sk">==</span> <span class="ss">'correlation'</span>:
        <span class="sk">return</span> <span class="ss">'Scatter Plot'</span>
    <span class="sk">else</span>:
        <span class="sk">return</span> <span class="ss">'Table'</span>

<span class="sf">print</span>(<span class="ss">f"Scenario: Comparing sales across 15 regions."</span>)
<span class="sf">print</span>(<span class="ss">f"Recommendation: {recommend_chart('categorical', 'categorical_comparison')}"</span>)

<span class="sf">print</span>(<span class="ss">f"\\nScenario: Showing daily active users over a year."</span>)
<span class="sf">print</span>(<span class="ss">f"Recommendation: {recommend_chart('time_series', 'trend_over_time')}"</span>)`,
    output: `Scenario: Comparing sales across 15 regions.
Recommendation: Bar Chart (Horizontal if labels are long)

Scenario: Showing daily active users over a year.
Recommendation: Line Chart`
  },
  {
    title: `Matplotlib Deep Dive`,
    subtitle: `The foundational Python plotting library`,
    icon: `fas fa-chart-area`,
    col: `#6366f1`,
    col2: `#8b5cf6`,
    definition: `Matplotlib operates on a Figure and Axes architecture. The Figure is the overall window or page, while Axes are the actual plots (subplots) contained within. The Object-Oriented (OO) API is preferred for complex dashboards over the Pyplot state-based API.`,
    keyPoints: [`Always use \`fig, ax = plt.subplots()\` for the object-oriented approach.`, `\`ax.plot()\` for lines, \`ax.bar()\` for bars, \`ax.scatter()\` for points.`, `Customize with \`ax.set_title()\`, \`ax.set_xlabel()\`, \`ax.grid()\`.`, `Use \`plt.tight_layout()\` to prevent overlapping subplots.`],
    mistakes: [`Mixing \`plt.\` (state-based) commands with \`ax.\` (object-oriented) commands confusingly.`, `Forgetting to save the figure before calling \`plt.show()\` (which clears the canvas).`],
    syntaxRules: [{ title: `OO Initialization`, body: `fig, ax = plt.subplots(nrows=1, ncols=2, figsize=(10, 5))` }, { title: `Customization`, body: `ax.set(title='Title', xlabel='X', ylabel='Y')` }],
    example: `<span class="sk">import</span> matplotlib.pyplot <span class="sk">as</span> plt
<span class="sk">import</span> numpy <span class="sk">as</span> np

<span class="sc"># Data</span>
months <span class="sk">=</span> [<span class="ss">'Jan'</span>, <span class="ss">'Feb'</span>, <span class="ss">'Mar'</span>, <span class="ss">'Apr'</span>]
sales <span class="sk">=</span> [<span class="sn">250</span>, <span class="sn">300</span>, <span class="sn">280</span>, <span class="sn">400</span>]
profit <span class="sk">=</span> [<span class="sn">50</span>, <span class="sn">80</span>, <span class="sn">60</span>, <span class="sn">120</span>]

<span class="sf">print</span>(<span class="ss">"Code to generate multi-panel plot:"</span>)
<span class="sf">print</span>(<span class="ss">"""fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(12, 4))

# Plot 1: Sales Trend
ax1.plot(months, sales, marker='o', color='blue')
ax1.set_title('Monthly Sales Trend')
ax1.set_ylabel('Sales (\$)')

# Plot 2: Profit Comparison
ax2.bar(months, profit, color='green')
ax2.set_title('Monthly Profit')
ax2.set_ylabel('Profit (\$)')

plt.tight_layout()
# plt.show()"""</span>)`,
    output: `Code to generate multi-panel plot:
fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(12, 4))

# Plot 1: Sales Trend
ax1.plot(months, sales, marker='o', color='blue')
ax1.set_title('Monthly Sales Trend')
ax1.set_ylabel('Sales (\$)')

# Plot 2: Profit Comparison
ax2.bar(months, profit, color='green')
ax2.set_title('Monthly Profit')
ax2.set_ylabel('Profit (\$)')

plt.tight_layout()
# plt.show()`
  },
  {
    title: `Seaborn Statistical Plots`,
    subtitle: `Beautiful plots with less code`,
    icon: `fas fa-wave-square`,
    col: `#6366f1`,
    col2: `#8b5cf6`,
    definition: `Seaborn is built on top of Matplotlib and integrates closely with Pandas DataFrames. It automatically handles aggregations, mapping color semantics (hues), and creates statistically informative visualizations with very little code.`,
    keyPoints: [`\`sns.histplot()\` or \`kdeplot\` for univariate distributions.`, `\`sns.boxplot()\` and \`violinplot\` for categorical vs continuous comparisons.`, `\`sns.heatmap()\` is excellent for visualizing correlation matrices.`, `\`sns.pairplot()\` creates a grid of scatter plots for all numerical variables.`],
    mistakes: [`Using pairplot on a dataset with hundreds of columns (it will crash or take forever).`, `Not understanding that Seaborn functions return Matplotlib Axes, which can be further customized.`],
    syntaxRules: [{ title: `Boxplot with Hue`, body: `sns.boxplot(x='Day', y='Total_Bill', hue='Smoker', data=df)` }, { title: `Theme setting`, body: `sns.set_theme(style='whitegrid')` }],
    example: `<span class="sk">import</span> pandas <span class="sk">as</span> pd
<span class="sk">import</span> numpy <span class="sk">as</span> np
<span class="sk">import</span> seaborn <span class="sk">as</span> sns

<span class="sc"># Setup dummy dataframe</span>
np.random.<span class="sf">seed</span>(1)
df <span class="sk">=</span> pd.<span class="sf">DataFrame</span>({
    <span class="ss">'Temperature'</span>: np.random.<span class="sf">normal</span>(<span class="sn">25</span>, <span class="sn">5</span>, <span class="sn">100</span>),
    <span class="ss">'Ice_Cream_Sales'</span>: np.random.<span class="sf">normal</span>(<span class="sn">200</span>, <span class="sn">50</span>, <span class="sn">100</span>),
    <span class="ss">'Weekend'</span>: np.random.<span class="sf">choice</span>([<span class="ss">'Yes'</span>, <span class="ss">'No'</span>], <span class="sn">100</span>)
})
<span class="sc"># Induce correlation</span>
df[<span class="ss">'Ice_Cream_Sales'</span>] <span class="sk">+=</span> df[<span class="ss">'Temperature'</span>] <span class="sk">*</span> <span class="sn">10</span>

<span class="sf">print</span>(<span class="ss">"Seaborn EDA Commands:"</span>)
<span class="sf">print</span>(<span class="ss">"""# 1. Distribution of Sales
sns.histplot(data=df, x='Ice_Cream_Sales', kde=True)

# 2. Sales by Weekend (Categorical vs Continuous)
sns.boxplot(data=df, x='Weekend', y='Ice_Cream_Sales')

# 3. Relationship: Temp vs Sales, colored by Weekend
sns.scatterplot(data=df, x='Temperature', y='Ice_Cream_Sales', hue='Weekend')
"""</span>)
<span class="sf">print</span>(<span class="ss">f"Correlation between Temp and Sales: {df['Temperature'].corr(df['Ice_Cream_Sales']):.2f}"</span>)`,
    output: `Seaborn EDA Commands:
# 1. Distribution of Sales
sns.histplot(data=df, x='Ice_Cream_Sales', kde=True)

# 2. Sales by Weekend (Categorical vs Continuous)
sns.boxplot(data=df, x='Weekend', y='Ice_Cream_Sales')

# 3. Relationship: Temp vs Sales, colored by Weekend
sns.scatterplot(data=df, x='Temperature', y='Ice_Cream_Sales', hue='Weekend')

Correlation between Temp and Sales: 0.70`
  },
  {
    title: `Power BI Desktop`,
    subtitle: `Connecting, transforming, and modeling data`,
    icon: `fas fa-tachometer-alt`,
    col: `#6366f1`,
    col2: `#8b5cf6`,
    definition: `Power BI Desktop is an end-to-end analytics tool. The workflow consists of three main views: Report View (for building visualizations), Data View (for inspecting tabular data), and Model View (for defining relationships between tables forming a Star Schema). Data transformation is handled in Power Query Editor using the M language.`,
    keyPoints: [`Power Query (M language) is for ETL: Cleaning, reshaping, and merging data BEFORE it enters the model.`, `Star Schema design (Fact table surrounded by Dimension tables) optimizes performance.`, `Calculated Columns compute row-by-row during refresh (takes up memory).`, `Measures evaluate dynamically based on report context (slicers/filters) using DAX.`],
    mistakes: [`Creating bi-directional relationships everywhere, leading to ambiguous filter contexts.`, `Using Calculated Columns instead of Measures for aggregations.`],
    syntaxRules: [{ title: `M Code (Power Query)`, body: `Table.AddColumn(Source, "Year", each Date.Year([OrderDate]))` }, { title: `Relationship`, body: `DimDate[Date] (1) <---> (*) FactSales[OrderDate]` }],
    example: `<span class="sc"># Conceptual Power BI Workflow</span>
<span class="sf">print</span>(<span class="ss">"Power BI Workflow Steps:"</span>)
<span class="sf">print</span>(<span class="ss">"1. Get Data: Connect to SQL Server, Excel, or Web API."</span>)
<span class="sf">print</span>(<span class="ss">"2. Power Query: Cleanse data (Remove nulls, promote headers, unpivot columns). Output is 'M' code."</span>)
<span class="sf">print</span>(<span class="ss">"3. Data Modeling: Create a Star Schema."</span>)
<span class="sf">print</span>(<span class="ss">"   - Fact Table: 'Sales' (Contains foreign keys and numeric metrics)"</span>)
<span class="sf">print</span>(<span class="ss">"   - Dimension Tables: 'Customers', 'Products', 'Calendar Date'"</span>)
<span class="sf">print</span>(<span class="ss">"   - Relationship: 1-to-many from Dimensions to Fact table."</span>)
<span class="sf">print</span>(<span class="ss">"4. DAX: Create Measures (e.g., Total Sales = SUM(Sales[Amount]))"</span>)
<span class="sf">print</span>(<span class="ss">"5. Report: Drag and drop visuals, add slicers, publish to Service."</span>)`,
    output: `Power BI Workflow Steps:
1. Get Data: Connect to SQL Server, Excel, or Web API.
2. Power Query: Cleanse data (Remove nulls, promote headers, unpivot columns). Output is 'M' code.
3. Data Modeling: Create a Star Schema.
   - Fact Table: 'Sales' (Contains foreign keys and numeric metrics)
   - Dimension Tables: 'Customers', 'Products', 'Calendar Date'
   - Relationship: 1-to-many from Dimensions to Fact table.
4. DAX: Create Measures (e.g., Total Sales = SUM(Sales[Amount]))
5. Report: Drag and drop visuals, add slicers, publish to Service.`
  },
  {
    title: `DAX Fundamentals`,
    subtitle: `Data Analysis Expressions for dynamic metrics`,
    icon: `fas fa-function`,
    col: `#6366f1`,
    col2: `#8b5cf6`,
    definition: `DAX is the formula language for Power BI. It operates on tables and columns, not cells. The most crucial concept is 'Evaluation Context', specifically 'Filter Context', which determines the subset of data a formula calculates against at any given moment.`,
    keyPoints: [`\`CALCULATE()\` is the most powerful DAX function; it evaluates an expression in a modified filter context.`, `\`FILTER()\` iterates over a table and returns a subset of rows.`, `\`ALL()\` ignores active filters (useful for calculating percentages of total).`, `\`DIVIDE(numerator, denominator, alternate_result)\` safely handles division by zero.`],
    mistakes: [`Forgetting that \`SUM()\` only takes a column name, whereas \`SUMX()\` takes a table and an expression to evaluate row-by-row.`, `Not maintaining a proper Calendar (Date) dimension table for Time Intelligence functions.`],
    syntaxRules: [{ title: `Basic Measure`, body: `Total Revenue = SUM(Sales[Revenue])` }, { title: `CALCULATE`, body: `Online Revenue = CALCULATE([Total Revenue], Sales[Channel] = "Online")` }],
    example: `<span class="sc"># DAX Measure Examples</span>
<span class="sf">print</span>(<span class="ss">"5 Essential DAX Patterns:"</span>)
<span class="sf">print</span>(<span class="ss">"\\n1. Simple Aggregation:"</span>)
<span class="sf">print</span>(<span class="ss">"Total Sales = SUM('Sales'[Amount])"</span>)

<span class="sf">print</span>(<span class="ss">"\\n2. Modified Filter Context:"</span>)
<span class="sf">print</span>(<span class="ss">"High Value Sales = CALCULATE([Total Sales], 'Sales'[Amount] > 1000)"</span>)

<span class="sf">print</span>(<span class="ss">"\\n3. Ratio/Percentage to Total:"</span>)
<span class="sf">print</span>(<span class="ss">"% of Grand Total = DIVIDE([Total Sales], CALCULATE([Total Sales], ALL('Sales')))"</span>)

<span class="sf">print</span>(<span class="ss">"\\n4. Time Intelligence (Year-to-Date):"</span>)
<span class="sf">print</span>(<span class="ss">"YTD Sales = TOTALYTD([Total Sales], 'Calendar'[Date])"</span>)

<span class="sf">print</span>(<span class="ss">"\\n5. Iterator Function (Row-by-row math then aggregate):"</span>)
<span class="sf">print</span>(<span class="ss">"Total Profit = SUMX('Sales', 'Sales'[Qty] * ('Sales'[Unit Price] - 'Sales'[Unit Cost]))"</span>)`,
    output: `5 Essential DAX Patterns:

1. Simple Aggregation:
Total Sales = SUM('Sales'[Amount])

2. Modified Filter Context:
High Value Sales = CALCULATE([Total Sales], 'Sales'[Amount] > 1000)

3. Ratio/Percentage to Total:
% of Grand Total = DIVIDE([Total Sales], CALCULATE([Total Sales], ALL('Sales')))

4. Time Intelligence (Year-to-Date):
YTD Sales = TOTALYTD([Total Sales], 'Calendar'[Date])

5. Iterator Function (Row-by-row math then aggregate):
Total Profit = SUMX('Sales', 'Sales'[Qty] * ('Sales'[Unit Price] - 'Sales'[Unit Cost]))`
  },
  {
    title: `Dashboard UX Design`,
    subtitle: `Building intuitive and actionable interfaces`,
    icon: `fas fa-sliders-h`,
    col: `#6366f1`,
    col2: `#8b5cf6`,
    definition: `A good dashboard is an application, not just a collection of charts. UX design in Power BI involves structuring the layout logically (F-pattern or Z-pattern), providing clear interactivity (slicers, cross-filtering), and designing for the specific audience (e.g., high-level KPIs for C-suite vs granular tables for analysts).`,
    keyPoints: [`Use a grid layout; place top-level KPIs (cards) at the top or top-left.`, `Limit visuals to 4-6 per page to avoid cognitive overload.`, `Use Drill-throughs to keep the main page clean while allowing users to access granular details.`, `Bookmarks can be used to create interactive tabbed navigation or hide/show filter panes.`],
    mistakes: [`Using inconsistent colors (e.g., making 'Sales' blue on one chart and red on another).`, `Cluttering the page with too many slicers instead of using a collapsible filter pane.`],
    syntaxRules: [{ title: `C-Suite Principle`, body: `Overview first, zoom and filter, then details on demand (Shneiderman's Mantra).` }],
    example: `<span class="sc"># Dashboard Design Checklist</span>
<span class="sf">print</span>(<span class="ss">"UX Design Review Checklist:"</span>)
<span class="sf">print</span>(<span class="ss">"[x] Top-Left Corner: Highest priority KPI or logo."</span>)
<span class="sf">print</span>(<span class="ss">"[x] Background & Contrast: Light background with dark text (or dark mode with high-contrast accents)."</span>)
<span class="sf">print</span>(<span class="ss">"[x] Slicers: Grouped logically, ideally in a dedicated pane or top bar."</span>)
<span class="sf">print</span>(<span class="ss">"[x] Interactions: Edit interactions to prevent unnecessary cross-filtering that breaks visuals."</span>)
<span class="sf">print</span>(<span class="ss">"[x] Tooltips: Add custom report page tooltips to provide secondary context without taking up canvas space."</span>)
<span class="sf">print</span>(<span class="ss">"[x] Mobile Layout: Optimize portrait view for mobile consumers via the Mobile Layout builder."</span>)`,
    output: `UX Design Review Checklist:
[x] Top-Left Corner: Highest priority KPI or logo.
[x] Background & Contrast: Light background with dark text (or dark mode with high-contrast accents).
[x] Slicers: Grouped logically, ideally in a dedicated pane or top bar.
[x] Interactions: Edit interactions to prevent unnecessary cross-filtering that breaks visuals.
[x] Tooltips: Add custom report page tooltips to provide secondary context without taking up canvas space.
[x] Mobile Layout: Optimize portrait view for mobile consumers via the Mobile Layout builder.`
  }
];
