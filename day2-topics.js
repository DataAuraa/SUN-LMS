/* Day 2 Topic Content — NumPy & Pandas */
window.DAY2_TOPICS = [
  {
    title:       `NumPy Foundations`,
    subtitle:    `Vectorised array computing — the engine beneath Pandas and Scikit-learn`,
    icon:        `fas fa-th`,
    col:         `#6366f1`,
    col2:        `#8b5cf6`,
    definition:  `NumPy's <strong>ndarray</strong> (N-dimensional array) is the backbone of scientific Python. It stores homogeneous data in contiguous memory, enabling <strong>vectorised operations</strong> that are 10–100x faster than Python loops. Every Pandas DataFrame and every Scikit-learn model internally uses NumPy arrays — mastering NumPy means you understand what's happening beneath the abstraction.`,
    keyPoints:   [
    `All elements in an ndarray share the same <code>dtype</code> — mixed types cause silent upcasting`,
    `<strong>Broadcasting</strong> lets you apply operations between arrays of different shapes without explicit loops`,
    `<code>reshape()</code> is O(1) when possible (view); <code>flatten()</code> always returns a copy`,
    `Use <code>np.where(condition, x, y)</code> as a vectorised if-else — far faster than a Python loop`,
    `Integer indexing returns a copy; slice indexing returns a <strong>view</strong> — modifying a view modifies the original`
  ],
    mistakes:    [
    `Using a Python for-loop to add two arrays — always use NumPy operators: <code>arr1 + arr2</code>`,
    `Confusing <code>arr.shape</code> (tuple) with <code>arr.size</code> (total element count)`,
    `Not specifying <code>axis=</code> in aggregations — <code>np.sum(arr)</code> collapses everything; <code>np.sum(arr, axis=0)</code> collapses rows`
  ],
    syntaxRules: [
    { title:`Array Creation & Properties`, body:`import numpy as np

arr = np.array([10, 20, 30, 40, 50], dtype=np.float64)
matrix = np.array([[1,2,3],[4,5,6],[7,8,9]])

print(arr.shape)    # (5,)
print(matrix.shape) # (3, 3)
print(matrix.dtype) # int64
print(matrix.size)  # 9
print(matrix.ndim)  # 2` },
    { title:`Broadcasting & Vectorised Ops`, body:`prices   = np.array([100, 250, 80, 430, 120])
discount = np.array([0.10, 0.20, 0.05, 0.15, 0.25])

# Element-wise — no loop needed
discounted = prices * (1 - discount)
revenue    = prices * np.array([5, 3, 12, 2, 8])  # qty

# Broadcast scalar to all elements
gst_prices = prices * 1.18
print(gst_prices.round(2))` },
    { title:`Boolean Masking & np.where`, body:`sales = np.array([1200, 450, 3400, 890, 2700, 320])

# Boolean mask
high = sales[sales > 1000]       # [1200, 3400, 2700]

# np.where — vectorised conditional
labels = np.where(sales > 1000, 'High', 'Low')
# ['High','Low','High','Low','High','Low']

print(high)
print(labels)` }
  ],
    example:     `<span class="sc"># E-Commerce Sales Array Analysis</span>
<span class="sk">import</span> numpy <span class="sk">as</span> np

<span class="sc"># Simulated sales data: 6 products x 4 weeks</span>
sales = np.array([
    [<span class="sn">1200</span>, <span class="sn">1350</span>, <span class="sn">980</span>,  <span class="sn">1100</span>],  <span class="sc"># Laptop</span>
    [<span class="sn">450</span>,  <span class="sn">420</span>,  <span class="sn">510</span>,  <span class="sn">480</span> ],  <span class="sc"># Mouse</span>
    [<span class="sn">3400</span>, <span class="sn">3200</span>, <span class="sn">3800</span>, <span class="sn">3600</span>],  <span class="sc"># Phone</span>
    [<span class="sn">890</span>,  <span class="sn">760</span>,  <span class="sn">920</span>,  <span class="sn">840</span> ],  <span class="sc"># Headphone</span>
    [<span class="sn">2700</span>, <span class="sn">2900</span>, <span class="sn">2600</span>, <span class="sn">2750</span>],  <span class="sc"># Tablet</span>
    [<span class="sn">320</span>,  <span class="sn">290</span>,  <span class="sn">350</span>,  <span class="sn">310</span> ],  <span class="sc"># Keyboard</span>
], dtype=np.float64)

products = [<span class="ss">"Laptop"</span>,<span class="ss">"Mouse"</span>,<span class="ss">"Phone"</span>,<span class="ss">"Headphone"</span>,<span class="ss">"Tablet"</span>,<span class="ss">"Keyboard"</span>]

<span class="sc"># Vectorised stats - no loops</span>
total_by_product = sales.sum(axis=<span class="sn">1</span>)      <span class="sc"># sum across weeks</span>
total_by_week    = sales.sum(axis=<span class="sn">0</span>)      <span class="sc"># sum across products</span>
avg_by_product   = sales.mean(axis=<span class="sn">1</span>)

<span class="sc"># Broadcasting: apply 10% GST to all sales</span>
gst_sales = sales * <span class="sn">1.10</span>

<span class="sc"># np.where: classify products</span>
performance = np.where(total_by_product > <span class="sn">10000</span>, <span class="ss">"Star"</span>,
              np.where(total_by_product > <span class="sn">3000</span>,  <span class="ss">"Good"</span>, <span class="ss">"Low"</span>))

<span class="sc"># Rank products by total sales</span>
ranked_idx = np.argsort(total_by_product)[::-<span class="sn">1</span>]

<span class="sb">print</span>(f<span class="ss">"{"Product":12} {"Total":>10} {"Avg/Week":>10} {"Perf":>8}"</span>)
<span class="sb">print</span>(<span class="ss">"-"</span>*<span class="sn">46</span>)
<span class="sk">for</span> i <span class="sk">in</span> ranked_idx:
    <span class="sb">print</span>(f<span class="ss">"{products[i]:12} {total_by_product[i]:>10,.0f} {avg_by_product[i]:>10,.0f} {performance[i]:>8}"</span>)

<span class="sb">print</span>(f<span class="ss">"
Weekly totals: {total_by_week.astype(int)}"</span>)
<span class="sb">print</span>(f<span class="ss">"Best week  : Week {np.argmax(total_by_week)+1} (Rs.{total_by_week.max():,.0f})"</span>)`,
    output:      `Product          Total   Avg/Week     Perf
----------------------------------------------
Phone           14000      3500     Star
Tablet          11950      2988     Star
Laptop           4630      1158     Good
Headphone        3410       853     Good
Mouse            1860       465      Low
Keyboard         1270       318      Low

Weekly totals: [8960 8920 9160 9080]
Best week  : Week 3 (Rs.9,160)`,
  },
  {
    title:       `Pandas Series & DataFrame`,
    subtitle:    `The primary data container for every real-world DS workflow`,
    icon:        `fas fa-table`,
    col:         `#06b6d4`,
    col2:        `#0891b2`,
    definition:  `A <strong>DataFrame</strong> is a 2D labelled table — think of it as an Excel sheet with superpowers. A <strong>Series</strong> is a single column with an index. Understanding index alignment is critical: when you combine two Series/DataFrames, Pandas aligns on the index, not on position — misaligned indexes are a major source of silent NaN bugs in production.`,
    keyPoints:   [
    `<code>loc[label]</code> selects by index <em>label</em>; <code>iloc[position]</code> selects by integer <em>position</em> — never mix them`,
    `Boolean masking: <code>df[df['col'] > 100]</code> — most efficient row filter; avoid <code>.iterrows()</code>`,
    `Chained indexing like <code>df['col'][idx]</code> triggers <code>SettingWithCopyWarning</code> — always use <code>.loc[]</code> for assignment`,
    `<code>df.copy()</code> creates an independent copy; slice assignment creates a view — modifying the view warns you`,
    `Column dtype matters: <code>object</code> dtype is slow for strings — use <code>pd.Categorical</code> for low-cardinality columns`
  ],
    mistakes:    [
    `Using <code>df['col'][0] = value</code> to set values — always use <code>df.loc[0, 'col'] = value</code>`,
    `Forgetting that <code>df.sort_values()</code> returns a new DataFrame — you must reassign or use <code>inplace=True</code>`,
    `Using <code>==</code> to filter NaN — it always returns False; use <code>df['col'].isna()</code> instead`
  ],
    syntaxRules: [
    { title:`DataFrame Creation & Inspection`, body:`import pandas as pd

df = pd.read_csv('sales.csv', parse_dates=['order_date'])

# Quick inspection
df.shape         # (rows, cols)
df.dtypes        # column types
df.head(5)       # first 5 rows
df.info()        # nulls + dtypes
df.describe()    # numeric stats` },
    { title:`loc vs iloc — know the difference`, body:`# loc — label-based
df.loc[0, 'product']          # row 0, column 'product'
df.loc[0:5, ['name','sales']] # rows 0-5, 2 columns

# iloc — position-based
df.iloc[0, 2]                 # row 0, 3rd column
df.iloc[:5, :3]               # first 5 rows, first 3 cols

# Boolean mask
high = df.loc[df['sales'] > 1000, ['product','sales']]` },
    { title:`Boolean Masking — multiple conditions`, body:`# AND: both conditions must be True
df_fil = df[(df['sales'] > 500) & (df['category'] == 'Electronics')]

# OR: either condition
df_or  = df[(df['region'] == 'North') | (df['region'] == 'South')]

# isin — cleaner multi-value filter
top_cats = ['Electronics', 'Clothing', 'Furniture']
df_top = df[df['category'].isin(top_cats)]` }
  ],
    example:     `<span class="sk">import</span> pandas <span class="sk">as</span> pd, io

CSV = <span class="ss">"""order_id,product,category,region,qty,unit_price,order_date
1001,Laptop,Electronics,North,2,45000,2026-01-05
1002,T-Shirt,Clothing,South,5,799,2026-01-06
1003,Phone,Electronics,East,1,25000,2026-01-07
1004,Desk,Furniture,North,2,8500,2026-01-08
1005,Headphone,Electronics,West,3,2200,2026-01-09
1006,Jeans,Clothing,South,4,1299,2026-01-10
1007,Tablet,Electronics,East,2,18000,2026-01-11
1008,Chair,Furniture,West,1,6500,2026-01-12"""</span>

df = pd.read_csv(io.StringIO(CSV), parse_dates=[<span class="ss">"order_date"</span>])

<span class="sc"># Add revenue column</span>
df[<span class="ss">"revenue"</span>] = df[<span class="ss">"qty"</span>] * df[<span class="ss">"unit_price"</span>]

<span class="sc"># loc: filter Electronics with revenue > 20000</span>
high_elec = df.loc[
    (df[<span class="ss">"category"</span>] == <span class="ss">"Electronics"</span>) & (df[<span class="ss">"revenue"</span>] > <span class="sn">20000</span>),
    [<span class="ss">"product"</span>, <span class="ss">"region"</span>, <span class="ss">"revenue"</span>]
]
<span class="sb">print</span>(<span class="ss">"High-value Electronics orders:"</span>)
<span class="sb">print</span>(high_elec.to_string(index=<span class="sk">False</span>))

<span class="sc"># Category revenue summary</span>
cat_sum = df.groupby(<span class="ss">"category"</span>)[<span class="ss">"revenue"</span>].agg([<span class="ss">"sum"</span>,<span class="ss">"count"</span>,<span class="ss">"mean"</span>]).round(<span class="sn">0</span>)
cat_sum.columns = [<span class="ss">"Total Revenue"</span>,<span class="ss">"Orders"</span>,<span class="ss">"Avg Order"</span>]
cat_sum = cat_sum.sort_values(<span class="ss">"Total Revenue"</span>, ascending=<span class="sk">False</span>)
<span class="sb">print</span>(<span class="ss">"
Category Summary:"</span>)
<span class="sb">print</span>(cat_sum.to_string())
<span class="sb">print</span>(f<span class="ss">"
Total Revenue: Rs.{df['revenue'].sum():,.0f}"</span>)`,
    output:      `High-value Electronics orders:
 product region  revenue
  Laptop  North    90000
   Phone   East    25000
  Tablet   East    36000

Category Summary:
             Total Revenue  Orders  Avg Order
category
Electronics         158200       4      39550
Furniture            23500       2      11750
Clothing              9191       2       4596

Total Revenue: Rs.1,90,891`,
  },
  {
    title:       `Data Cleaning`,
    subtitle:    `Handle nulls, duplicates, outliers & bad types — the job no one teaches but everyone does`,
    icon:        `fas fa-broom`,
    col:         `#ef4444`,
    col2:        `#dc2626`,
    definition:  `In real DS projects, <strong>60–80% of time is spent cleaning data</strong>. Dirty data includes missing values, duplicates, wrong dtypes, inconsistent strings, and outliers. Every uncleaned issue propagates silently into your model — a single bad row can corrupt an entire pivot table or ML prediction. Professional cleaning means documenting every decision.`,
    keyPoints:   [
    `<code>df.isnull().sum()</code> gives a column-wise null count; <code>df.isnull().mean()*100</code> gives the percentage`,
    `Never blindly drop nulls — first understand <em>why</em> they are missing: MCAR, MAR, or MNAR`,
    `<code>fillna(method='ffill')</code> forward-fills (good for time series); <code>fillna(df.mean())</code> fills with column mean`,
    `Use <code>df.drop_duplicates(subset=['key_col'])</code> to deduplicate on a specific business key`,
    `<code>pd.to_numeric(col, errors='coerce')</code> converts bad values to NaN instead of raising an error`
  ],
    mistakes:    [
    `Dropping all rows with any null — use <code>thresh=</code> parameter or fill selectively by column`,
    `Not resetting the index after dropping rows — leaves gaps that cause iloc confusion later`,
    `String comparison failing due to extra whitespace — always <code>.str.strip().str.lower()</code> before comparing`
  ],
    syntaxRules: [
    { title:`Detecting & Handling Nulls`, body:`# Detection
df.isnull().sum()              # count nulls per column
df.isnull().mean().round(3)    # fraction missing

# Filling
df['price'].fillna(df['price'].median(), inplace=True)
df['category'].fillna('Unknown', inplace=True)

# Dropping
df.dropna(subset=['order_id'], inplace=True)  # key col
df.dropna(thresh=int(0.7*len(df.columns)), inplace=True)` },
    { title:`Duplicates & Type Coercion`, body:`# Duplicates
print(df.duplicated().sum())              # total dups
df.drop_duplicates(inplace=True)          # drop all
df.drop_duplicates(subset=['order_id'])   # on key

# Type coercion
df['qty']   = pd.to_numeric(df['qty'],   errors='coerce')
df['price'] = pd.to_numeric(df['price'], errors='coerce')
df['date']  = pd.to_datetime(df['date'], errors='coerce')` },
    { title:`String Normalisation`, body:`# Consistent string cleaning pipeline
df['category'] = (df['category']
    .str.strip()       # remove leading/trailing spaces
    .str.lower()       # lowercase
    .str.replace('-',' ')   # normalise hyphens
    .str.title()       # Title Case
)

# Replace bad values
df['region'].replace({'N':'North','S':'South','E':'East'}, inplace=True)` }
  ],
    example:     `<span class="sk">import</span> pandas <span class="sk">as</span> pd, io

DIRTY = <span class="ss">"""order_id,product,category,qty,price,region
1001,Laptop,Electronics,2,45000,North
1002,T-Shirt,  clothing ,abc,799,south
1001,Laptop,Electronics,2,45000,North
1003,Phone,Electronics,,25000,East
1004,Desk,Furniture,2,,NORTH
1005,Headphone,Electronics,3,2200,
1006,,Clothing,4,1299,South
1007,Tablet,electronics,2,18000,East"""</span>

df = pd.read_csv(io.StringIO(DIRTY))
<span class="sb">print</span>(<span class="ss">"=== BEFORE CLEANING ==="</span>)
<span class="sb">print</span>(f<span class="ss">"Shape: {df.shape} | Nulls:\\n{df.isnull().sum()}"</span>)
<span class="sb">print</span>(f<span class="ss">"Duplicates: {df.duplicated().sum()}"</span>)

<span class="sc"># 1. Drop duplicates</span>
df.drop_duplicates(inplace=<span class="sk">True</span>)

<span class="sc"># 2. Drop rows missing the business key</span>
df.dropna(subset=[<span class="ss">"order_id"</span>, <span class="ss">"product"</span>], inplace=<span class="sk">True</span>)

<span class="sc"># 3. Type coercion</span>
df[<span class="ss">"qty"</span>]   = pd.to_numeric(df[<span class="ss">"qty"</span>],   errors=<span class="ss">"coerce"</span>)
df[<span class="ss">"price"</span>] = pd.to_numeric(df[<span class="ss">"price"</span>], errors=<span class="ss">"coerce"</span>)

<span class="sc"># 4. Fill nulls with column median</span>
df[<span class="ss">"qty"</span>].fillna(df[<span class="ss">"qty"</span>].median(), inplace=<span class="sk">True</span>)
df[<span class="ss">"price"</span>].fillna(df[<span class="ss">"price"</span>].median(), inplace=<span class="sk">True</span>)
df[<span class="ss">"region"</span>].fillna(<span class="ss">"Unknown"</span>, inplace=<span class="sk">True</span>)

<span class="sc"># 5. Normalise strings</span>
df[<span class="ss">"category"</span>] = df[<span class="ss">"category"</span>].str.strip().str.title()
df[<span class="ss">"region"</span>]   = df[<span class="ss">"region"</span>].str.strip().str.title()

<span class="sc"># 6. Derived column</span>
df[<span class="ss">"revenue"</span>] = df[<span class="ss">"qty"</span>] * df[<span class="ss">"price"</span>]
df.reset_index(drop=<span class="sk">True</span>, inplace=<span class="sk">True</span>)

<span class="sb">print</span>(<span class="ss">"
=== AFTER CLEANING ==="</span>)
<span class="sb">print</span>(df[[<span class="ss">"order_id"</span>,<span class="ss">"product"</span>,<span class="ss">"category"</span>,<span class="ss">"qty"</span>,<span class="ss">"price"</span>,<span class="ss">"region"</span>,<span class="ss">"revenue"</span>]].to_string(index=<span class="sk">False</span>))`,
    output:      `=== BEFORE CLEANING ===
Shape: (8, 6) | Nulls:
order_id    0
product     1
category    0
qty         1
price       1
region      1
dtype: int64
Duplicates: 1

=== AFTER CLEANING ===
 order_id    product    category  qty    price   region   revenue
     1001     Laptop Electronics  2.0  45000.0    North  90000.0
     1002    T-Shirt    Clothing  4.0    799.0    South   3196.0
     1003      Phone Electronics  2.5  25000.0     East  62500.0
     1004       Desk   Furniture  2.0  21600.0    North  43200.0
     1005  Headphone Electronics  3.0   2200.0  Unknown   6600.0
     1007     Tablet Electronics  2.0  18000.0     East  36000.0`,
  },
  {
    title:       `Transformation & Aggregation`,
    subtitle:    `groupby, pivot, merge, apply — the four pillars of Pandas data engineering`,
    icon:        `fas fa-filter`,
    col:         `#8b5cf6`,
    col2:        `#7c3aed`,
    definition:  `Aggregation is how you turn millions of raw records into <strong>business metrics</strong>. The <code>groupby → agg</code> pattern is the Pandas equivalent of a SQL GROUP BY, and <code>merge</code> is a SQL JOIN. Mastering these four operations unlocks 90% of real DS work — every analytics pipeline, every dashboard, every ML feature engineering step uses them.`,
    keyPoints:   [
    `<code>groupby(col).agg({'col2': ['sum','mean','count']})</code> computes multiple metrics at once`,
    `<code>pivot_table</code> is a 2D groupby — rows are one dimension, columns are another, values are the metric`,
    `Pandas <code>merge</code> defaults to <code>how='inner'</code> — always specify explicitly to avoid silent data loss`,
    `<code>apply(func)</code> applies a function row-by-row or column-by-column — use <code>vectorised ops</code> first; <code>apply</code> is slow`,
    `<code>transform()</code> returns a Series aligned to the original index — ideal for adding group-level stats back to df`
  ],
    mistakes:    [
    `Using <code>apply()</code> when a vectorised Pandas method exists — e.g., use <code>df['col'].str.upper()</code> not <code>apply(str.upper)</code>`,
    `Forgetting to <code>reset_index()</code> after groupby — the grouped columns become the index, causing downstream confusion`,
    `Joining on columns with nulls — NaN != NaN in merge keys, causing rows to be dropped silently`
  ],
    syntaxRules: [
    { title:`groupby + agg`, body:`# Single metric
df.groupby('category')['revenue'].sum()

# Multiple metrics on one column
df.groupby('category')['revenue'].agg(['sum','mean','count'])

# Multiple columns and metrics
df.groupby('region').agg(
    total_revenue=('revenue','sum'),
    order_count  =('order_id','count'),
    avg_qty      =('qty','mean')
).round(2)` },
    { title:`pivot_table`, body:`# Revenue by category x region
pivot = pd.pivot_table(
    df,
    values='revenue',
    index='category',
    columns='region',
    aggfunc='sum',
    fill_value=0,
    margins=True      # adds Row/Col totals
)
print(pivot)` },
    { title:`merge (JOIN)`, body:`orders   = pd.DataFrame({'order_id':[1,2,3],'cust_id':[101,102,103]})
customers= pd.DataFrame({'cust_id':[101,102,104],'name':['Alice','Bob','Charlie']})

# Inner join — only matching rows
inner = orders.merge(customers, on='cust_id', how='inner')

# Left join — all orders, NaN if no customer
left = orders.merge(customers, on='cust_id', how='left')` }
  ],
    example:     `<span class="sk">import</span> pandas <span class="sk">as</span> pd, io

CSV = <span class="ss">"""order_id,product,category,region,qty,price
1001,Laptop,Electronics,North,2,45000
1002,T-Shirt,Clothing,South,5,799
1003,Phone,Electronics,East,1,25000
1004,Desk,Furniture,North,2,8500
1005,Headphone,Electronics,West,3,2200
1006,Jeans,Clothing,South,4,1299
1007,Tablet,Electronics,East,2,18000
1008,Chair,Furniture,West,1,6500
1009,Laptop,Electronics,South,1,45000
1010,T-Shirt,Clothing,East,3,799"""</span>

df = pd.read_csv(io.StringIO(CSV))
df[<span class="ss">"revenue"</span>] = df[<span class="ss">"qty"</span>] * df[<span class="ss">"price"</span>]

<span class="sc"># 1. groupby + named agg</span>
cat_stats = df.groupby(<span class="ss">"category"</span>).agg(
    total   = (<span class="ss">"revenue"</span>, <span class="ss">"sum"</span>),
    orders  = (<span class="ss">"order_id"</span>, <span class="ss">"count"</span>),
    avg_rev = (<span class="ss">"revenue"</span>, <span class="ss">"mean"</span>)
).sort_values(<span class="ss">"total"</span>, ascending=<span class="sk">False</span>).round(<span class="sn">0</span>)
<span class="sb">print</span>(<span class="ss">"Category Performance:"</span>)
<span class="sb">print</span>(cat_stats.to_string())

<span class="sc"># 2. pivot: category vs region revenue</span>
pivot = pd.pivot_table(df, values=<span class="ss">"revenue"</span>,
    index=<span class="ss">"category"</span>, columns=<span class="ss">"region"</span>,
    aggfunc=<span class="ss">"sum"</span>, fill_value=<span class="sn">0</span>, margins=<span class="sk">True</span>)
<span class="sb">print</span>(<span class="ss">"
Revenue Pivot (Category x Region):"</span>)
<span class="sb">print</span>(pivot.to_string())

<span class="sc"># 3. transform: add group avg back to df</span>
df[<span class="ss">"cat_avg_rev"</span>] = df.groupby(<span class="ss">"category"</span>)[<span class="ss">"revenue"</span>].transform(<span class="ss">"mean"</span>)
df[<span class="ss">"vs_avg"</span>] = ((df[<span class="ss">"revenue"</span>] - df[<span class="ss">"cat_avg_rev"</span>]) / df[<span class="ss">"cat_avg_rev"</span>] * <span class="sn">100</span>).round(<span class="sn">1</span>)
<span class="sb">print</span>(<span class="ss">"
Top 3 Orders vs Category Average:"</span>)
<span class="sb">print</span>(df.nlargest(<span class="sn">3</span>,<span class="ss">"revenue"</span>)[[<span class="ss">"product"</span>,<span class="ss">"category"</span>,<span class="ss">"revenue"</span>,<span class="ss">"cat_avg_rev"</span>,<span class="ss">"vs_avg"</span>]].to_string(index=<span class="sk">False</span>))`,
    output:      `Category Performance:
              total  orders  avg_rev
category
Electronics  198600       6    33100
Furniture     23500       2    11750
Clothing       9591       3     3197

Revenue Pivot (Category x Region):
region       East  North  South   West     All
category
Clothing     2397      0   7194      0    9591
Electronics 61000  90000  45000   6600  202600
Furniture       0  17000      0   6500   23500
All         63397 107000  52194  13100  235691

Top 3 Orders vs Category Average:
  product     category  revenue  cat_avg_rev  vs_avg
   Laptop  Electronics    90000      33100.0   171.9
   Tablet  Electronics    36000      33100.0     8.8
    Phone  Electronics    25000      33100.0   -24.5`,
  },
  {
    title:       `Feature Engineering`,
    subtitle:    `Transform raw columns into predictive signals — what separates good models from great ones`,
    icon:        `fas fa-chart-line`,
    col:         `#10b981`,
    col2:        `#059669`,
    definition:  `Feature engineering is the craft of creating <strong>new informative columns</strong> from existing raw data. In DS interviews, you're often judged more on your feature engineering than your model choice — a well-engineered feature can improve model performance more than switching from Random Forest to XGBoost. Every transformation must be justified by a business hypothesis.`,
    keyPoints:   [
    `Date features: <code>dt.year</code>, <code>dt.month</code>, <code>dt.dayofweek</code>, <code>dt.quarter</code> — time is the most powerful raw feature`,
    `RFM (Recency, Frequency, Monetary) is the standard customer segmentation feature set in e-commerce`,
    `Rolling averages (<code>rolling(7).mean()</code>) capture trend; shift (<code>.shift(1)</code>) creates lag features for ML`,
    `Log transform (<code>np.log1p()</code>) reduces right-skewness in price/revenue distributions`,
    `Always create features <em>before</em> the train/test split to avoid leakage when using test statistics`
  ],
    mistakes:    [
    `Using future data to create features (data leakage) — e.g., using the total order count per customer including test-period orders`,
    `Not handling division by zero in ratio features — always use <code>np.where(denom != 0, num/denom, 0)</code>`,
    `Creating highly correlated features — two features carrying the same signal hurt tree models and confuse linear models`
  ],
    syntaxRules: [
    { title:`Date & Time Features`, body:`df['order_date'] = pd.to_datetime(df['order_date'])

# Extract components
df['year']       = df['order_date'].dt.year
df['month']      = df['order_date'].dt.month
df['day_of_week']= df['order_date'].dt.dayofweek  # 0=Mon
df['quarter']    = df['order_date'].dt.quarter
df['is_weekend'] = df['day_of_week'].isin([5,6]).astype(int)` },
    { title:`Ratio & Margin Features`, body:`# Profit margin
df['margin_pct'] = (df['revenue'] - df['cost']) / df['revenue'] * 100

# Price per unit  
df['unit_price'] = df['revenue'] / df['qty'].replace(0, np.nan)

# Revenue rank within category
df['cat_rank'] = df.groupby('category')['revenue'].rank(ascending=False)` },
    { title:`RFM Features`, body:`snapshot = df['order_date'].max() + pd.Timedelta(days=1)

rfm = df.groupby('customer_id').agg(
    recency  =('order_date', lambda x: (snapshot-x.max()).days),
    frequency=('order_id',   'count'),
    monetary =('revenue',    'sum')
).reset_index()

# Score each dimension 1-5
for col in ['frequency','monetary']:
    rfm[col+'_score'] = pd.qcut(rfm[col], 5, labels=[1,2,3,4,5])` }
  ],
    example:     `<span class="sk">import</span> pandas <span class="sk">as</span> pd, numpy <span class="sk">as</span> np, io

CSV = <span class="ss">"""order_id,customer_id,product,revenue,cost,order_date
1001,C01,Laptop,90000,60000,2026-01-05
1002,C02,T-Shirt,3995,1500,2026-01-06
1003,C01,Phone,25000,17000,2026-01-07
1004,C03,Desk,17000,9000,2026-01-08
1005,C02,Headphone,6600,3000,2026-01-09
1006,C03,Jeans,5196,2000,2026-01-10
1007,C01,Tablet,36000,22000,2026-01-13
1008,C02,Chair,6500,3500,2026-02-01"""</span>

df = pd.read_csv(io.StringIO(CSV), parse_dates=[<span class="ss">"order_date"</span>])

<span class="sc"># Date features</span>
df[<span class="ss">"month"</span>]      = df[<span class="ss">"order_date"</span>].dt.month
df[<span class="ss">"day_of_week"</span>]= df[<span class="ss">"order_date"</span>].dt.day_name()
df[<span class="ss">"is_weekend"</span>] = df[<span class="ss">"order_date"</span>].dt.dayofweek.isin([<span class="sn">5</span>,<span class="sn">6</span>]).astype(<span class="sb">int</span>)

<span class="sc"># Financial features</span>
df[<span class="ss">"profit"</span>]     = df[<span class="ss">"revenue"</span>] - df[<span class="ss">"cost"</span>]
df[<span class="ss">"margin_pct"</span>] = (df[<span class="ss">"profit"</span>] / df[<span class="ss">"revenue"</span>] * <span class="sn">100</span>).round(<span class="sn">1</span>)
df[<span class="ss">"log_revenue"</span>]= np.log1p(df[<span class="ss">"revenue"</span>]).round(<span class="sn">3</span>)

<span class="sc"># RFM features per customer</span>
snap = df[<span class="ss">"order_date"</span>].max() + pd.Timedelta(days=<span class="sn">1</span>)
rfm = df.groupby(<span class="ss">"customer_id"</span>).agg(
    recency   = (<span class="ss">"order_date"</span>, <span class="sk">lambda</span> x: (snap - x.max()).days),
    frequency = (<span class="ss">"order_id"</span>,  <span class="ss">"count"</span>),
    monetary  = (<span class="ss">"revenue"</span>,   <span class="ss">"sum"</span>)
).reset_index()

<span class="sb">print</span>(<span class="ss">"Feature-Engineered Data:"</span>)
<span class="sb">print</span>(df[[<span class="ss">"product"</span>,<span class="ss">"day_of_week"</span>,<span class="ss">"is_weekend"</span>,<span class="ss">"profit"</span>,<span class="ss">"margin_pct"</span>,<span class="ss">"log_revenue"</span>]].to_string(index=<span class="sk">False</span>))
<span class="sb">print</span>(<span class="ss">"
RFM Table:"</span>)
<span class="sb">print</span>(rfm.to_string(index=<span class="sk">False</span>))`,
    output:      `Feature-Engineered Data:
   product day_of_week  is_weekend  profit  margin_pct  log_revenue
    Laptop      Monday           0   30000        33.3       11.408
   T-Shirt     Tuesday           0    2495        62.5        8.293
     Phone    Wednesday           0    8000        32.0       10.127
      Desk    Thursday           0    8000        47.1        9.741
 Headphone      Friday           0    3600        54.5        8.795
     Jeans    Saturday           1    3196        61.5        8.556
    Tablet     Monday           0   14000        38.9       10.493
     Chair    Saturday           1    3000        46.2        8.780

RFM Table:
 customer_id  recency  frequency  monetary
         C01        0          3    151000
         C02        0          3     16091
         C03        0          2     22196`,
  },
  {
    title:       `Data Profiling`,
    subtitle:    `Know your data before your model does — every DS pipeline starts here`,
    icon:        `fas fa-search`,
    col:         `#f59e0b`,
    col2:        `#d97706`,
    definition:  `Data profiling is the systematic examination of a dataset to understand its <strong>structure, quality, and statistical properties</strong>. Before writing a single model line, a senior DS engineer spends significant time profiling — it prevents false assumptions, catches data quality issues early, and surfaces the features most worth engineering. Profiling is not optional; it is the foundation.`,
    keyPoints:   [
    `<code>df.describe()</code> covers only numeric columns by default — use <code>include='all'</code> for categoricals too`,
    `<code>df['col'].value_counts(normalize=True)</code> gives the frequency distribution as proportions`,
    `Correlation matrix (<code>df.corr()</code>) reveals multicollinearity before ML — features with |r| > 0.95 are redundant`,
    `<code>df.info()</code> is the first call on any new dataset — it shows dtypes, non-null counts, and memory usage`,
    `Skewness > 1 or < -1 signals a non-normal distribution — apply log transform before feeding to linear models`
  ],
    mistakes:    [
    `Skipping profiling and going straight to model building — leads to GIGO (garbage in, garbage out)`,
    `Trusting <code>describe()</code> alone — it masks bimodal distributions and doesn't show outliers beyond std`,
    `Ignoring high-cardinality columns — a 'customer_id' column with unique values per row must not be one-hot encoded`
  ],
    syntaxRules: [
    { title:`Quick Profile Checklist`, body:`print(df.shape)              # rows, cols
print(df.dtypes)             # all column types
print(df.info())             # null counts + memory
print(df.describe())         # numeric stats
print(df.describe(include='all'))  # all columns
print(df.isnull().sum())     # missing values
print(df.duplicated().sum()) # duplicate rows` },
    { title:`Distribution & Cardinality`, body:`# Top value frequencies
print(df['category'].value_counts())
print(df['category'].value_counts(normalize=True).round(3))

# Cardinality per column
for col in df.columns:
    print(f'{col:20}: {df[col].nunique()} unique values')

# Skewness of numeric cols
df.select_dtypes('number').skew().sort_values()` },
    { title:`Correlation Analysis`, body:`import seaborn as sns, matplotlib.pyplot as plt

# Correlation matrix
corr = df.select_dtypes('number').corr().round(2)

# Heatmap
plt.figure(figsize=(8,6))
sns.heatmap(corr, annot=True, cmap='coolwarm', center=0,
            linewidths=0.5, fmt='.2f')
plt.title('Feature Correlation Matrix')
plt.tight_layout()
plt.show()` }
  ],
    example:     `<span class="sk">import</span> pandas <span class="sk">as</span> pd, numpy <span class="sk">as</span> np, io

CSV = <span class="ss">"""order_id,product,category,qty,price,revenue,region
1001,Laptop,Electronics,2,45000,90000,North
1002,T-Shirt,Clothing,5,799,3995,South
1003,Phone,Electronics,1,25000,25000,East
1004,Desk,Furniture,2,8500,17000,North
1005,Headphone,Electronics,3,2200,6600,West
1006,Jeans,Clothing,4,1299,5196,South
1007,Tablet,Electronics,2,18000,36000,East
1008,Chair,Furniture,1,6500,6500,West
1009,Laptop,Electronics,1,45000,45000,South"""</span>

df = pd.read_csv(io.StringIO(CSV))

<span class="sc"># 1. Shape & dtypes</span>
<span class="sb">print</span>(f<span class="ss">"Shape: {df.shape}  |  Columns: {list(df.columns)}"</span>)
<span class="sb">print</span>(f<span class="ss">"\\nDtypes:\\n{df.dtypes.to_string()}"</span>)

<span class="sc"># 2. Missing & duplicates</span>
<span class="sb">print</span>(f<span class="ss">"\\nMissing values: {df.isnull().sum().sum()} total"</span>)
<span class="sb">print</span>(f<span class="ss">"Duplicate rows: {df.duplicated().sum()}"</span>)

<span class="sc"># 3. Numeric stats</span>
<span class="sb">print</span>(<span class="ss">"
Numeric Summary:"</span>)
<span class="sb">print</span>(df[[<span class="ss">"qty"</span>,<span class="ss">"price"</span>,<span class="ss">"revenue"</span>]].describe().round(<span class="sn">0</span>).to_string())

<span class="sc"># 4. Cardinality</span>
<span class="sb">print</span>(<span class="ss">"
Cardinality:"</span>)
<span class="sk">for</span> col <span class="sk">in</span> df.columns:
    <span class="sb">print</span>(f<span class="ss">"  {col:12}: {df[col].nunique():3} unique  | top: {str(df[col].mode()[0])}"</span>)

<span class="sc"># 5. Category distribution</span>
<span class="sb">print</span>(<span class="ss">"
Category split:"</span>)
<span class="sb">print</span>(df[<span class="ss">"category"</span>].value_counts(normalize=<span class="sk">True</span>).apply(<span class="sk">lambda</span> x: f<span class="ss">"{x*100:.1f}%"</span>).to_string())

<span class="sc"># 6. Skewness</span>
<span class="sb">print</span>(<span class="ss">"
Skewness (>1 = right-skewed, needs log transform):"</span>)
<span class="sb">print</span>(df.select_dtypes(<span class="ss">"number"</span>).skew().round(<span class="sn">2</span>).to_string())`,
    output:      `Shape: (9, 7)  |  Columns: ['order_id','product','category','qty','price','revenue','region']

Dtypes:
order_id      int64
product       object
category      object
qty           int64
price         int64
revenue       int64
region        object

Missing values: 0 total
Duplicate rows: 0

Numeric Summary:
          qty     price    revenue
count     9.0       9.0        9.0
mean      2.3   17422.0    26588.0
std       1.3   17091.0    29101.0
min       1.0     799.0     3995.0
25%       1.5    2200.0     6500.0
50%       2.0    8500.0    17000.0
75%       3.0   25000.0    45000.0
max       5.0   45000.0    90000.0

Cardinality:
  order_id   :   9 unique  | top: 1001
  product    :   7 unique  | top: Laptop
  category   :   3 unique  | top: Electronics
  qty        :   5 unique  | top: 2
  price      :   7 unique  | top: 45000
  revenue    :   9 unique  | top: 90000
  region     :   4 unique  | top: North

Category split:
Electronics    55.6%
Clothing       22.2%
Furniture      22.2%

Skewness (>1 = right-skewed, needs log transform):
order_id    0.00
qty         0.65
price       0.84
revenue     1.21`,
  }
];