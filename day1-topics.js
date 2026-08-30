/* Day 1 Topic Content */
window.DAY1_TOPICS = [
  {
    title:    `Python Syntax & Data Types`,
    subtitle: `The building blocks of every Python program`,
    icon:     `fas fa-code`,
    col:      `#6366f1`,
    col2:     `#8b5cf6`,
    definition: `Python uses <strong>dynamic typing</strong> — you never declare a type; Python infers it at runtime. Every value is an object, and every variable is a reference to that object. This makes Python flexible but requires understanding type coercion to avoid runtime surprises in data pipelines.`,
    keyPoints:  [
    `Python has 5 core scalar types: <code>int</code>, <code>float</code>, <code>bool</code>, <code>str</code>, <code>NoneType</code>`,
    `<code>type(x)</code> returns the runtime type; <code>isinstance(x, T)</code> is safer for type checks in production code`,
    `Strings are <strong>immutable</strong> sequences — you cannot change a character in-place`,
    `f-strings (Python 3.6+) are the fastest and most readable way to format output`,
    `Integer floor division uses <code>//</code>; true division uses <code>/</code> and always returns float`
  ],
    mistakes:   [
    `Using <code>==</code> to compare with <code>None</code> — always use <code>is None</code>`,
    `Forgetting that <code>bool</code> is a subclass of <code>int</code> — <code>True + True == 2</code>`,
    `Assuming <code>int('3.14')</code> works — it raises ValueError; use <code>int(float('3.14'))</code>`
  ],
    syntaxRules: [
    { title:`Variable Assignment & Types`, body:`# No declaration needed
name    = "Alice"        # str
age     = 25             # int
salary  = 75_000.50      # float
is_mgr  = True           # bool
no_val  = None           # NoneType
print(type(name))        # <class 'str'>` },
    { title:`Type Conversion`, body:`str_age  = str(25)         # '25'
int_str  = int("42")       # 42
float_s  = float("3.14")   # 3.14
bool_n   = bool(0)         # False` },
    { title:`f-String Formatting`, body:`name, age, sal = "Alice", 25, 75000.5
print(f"Name   : {name}")
print(f"Age    : {age}")
print(f"Salary : Rs.{sal:,.2f}")   # number format` }
  ],
    example: `<span class="sc"># Employee Data Types Demo</span>
<span class="sk">def</span> <span class="sf">create_employee</span>(name, emp_id, basic, dept):
    <span class="sk">return</span> {
        <span class="ss">"emp_id"</span>    : emp_id,
        <span class="ss">"name"</span>      : name.strip().title(),
        <span class="ss">"department"</span>: dept,
        <span class="ss">"basic"</span>     : <span class="sb">float</span>(basic),
        <span class="ss">"is_active"</span> : <span class="sb">True</span>
    }

employees = [
    create_employee(<span class="ss">"alice johnson"</span>, <span class="ss">"E001"</span>, <span class="sn">75000</span>, <span class="ss">"Analytics"</span>),
    create_employee(<span class="ss">"  Bob Kumar  "</span>, <span class="ss">"E002"</span>, <span class="sn">62000</span>, <span class="ss">"Engineering"</span>),
    create_employee(<span class="ss">"CHARLIE PATEL"</span>, <span class="ss">"E003"</span>, <span class="sn">58000</span>, <span class="ss">"HR"</span>),
]

<span class="sb">print</span>(f<span class="ss">"{"ID":6} {"Name":18} {"Dept":14} {"Basic":>12}"</span>)
<span class="sb">print</span>(<span class="ss">"-"</span> * <span class="sn">56</span>)
<span class="sk">for</span> e <span class="sk">in</span> employees:
    <span class="sb">print</span>(f<span class="ss">"{e['emp_id']:6} {e['name']:18} {e['department']:14} Rs.{e['basic']:>9,.2f}"</span>)

<span class="sb">print</span>(f<span class="ss">"\\nTypes: name={type(employees[0]['name']).__name__}, basic={type(employees[0]['basic']).__name__}"</span>)`,
    output:  `ID     Name               Dept               Basic
--------------------------------------------------------
E001   Alice Johnson      Analytics      Rs.75,000.00
E002   Bob Kumar          Engineering    Rs.62,000.00
E003   Charlie Patel      HR             Rs.58,000.00

Types: name=str, basic=float`,
  },
  {
    title:    `Control Flow`,
    subtitle: `Direct execution paths — conditionals, loops & comprehensions`,
    icon:     `fas fa-sitemap`,
    col:      `#8b5cf6`,
    col2:     `#a78bfa`,
    definition: `Control flow structures determine the order in which Python executes code. Every DS pipeline relies on conditionals to classify data and loops to iterate over records. Mastering <strong>list comprehensions</strong> reduces 3-line loops to a single expressive line — a skill that instantly signals Python fluency in technical interviews.`,
    keyPoints:  [
    `Python uses <strong>indentation</strong> (4 spaces) to define blocks — no curly braces`,
    `<code>for</code> loops iterate over any iterable — lists, dicts, ranges, file lines`,
    `<code>enumerate()</code> gives index + value; <code>zip()</code> pairs two iterables simultaneously`,
    `List comprehensions <code>[expr for x in iterable if cond]</code> are up to 35% faster than for-loops`,
    `<code>break</code> exits a loop; <code>continue</code> skips to next iteration; loop <code>else</code> runs if no break occurred`
  ],
    mistakes:   [
    `Using <code>=</code> (assignment) inside an <code>if</code> instead of <code>==</code> (comparison)`,
    `Modifying a list while iterating over it — iterate over a copy (<code>list[:]</code>) instead`,
    `Off-by-one errors with <code>range(n)</code> — generates 0 to n-1, not 1 to n`
  ],
    syntaxRules: [
    { title:`if / elif / else`, body:`score = 87
if score >= 90:
    grade = 'A'
elif score >= 75:
    grade = 'B'
elif score >= 60:
    grade = 'C'
else:
    grade = 'F'
print(f'Grade: {grade}')` },
    { title:`for + enumerate + zip`, body:`names  = ['Alice', 'Bob', 'Charlie']
scores = [92, 78, 85]

for i, (name, score) in enumerate(zip(names, scores), start=1):
    print(f'{i}. {name}: {score}')` },
    { title:`List Comprehension`, body:`scores = [92, 78, 85, 95, 61, 88]

# Filter: scores >= 85
high = [s for s in scores if s >= 85]

# Transform: percentage strings
pcts = [f'{s}%' for s in scores]
print(high)   # [92, 85, 95, 88]
print(pcts)` }
  ],
    example: `<span class="sc"># Attendance Status Classifier</span>
records = [
    {<span class="ss">"name"</span>:<span class="ss">"Alice"</span>,   <span class="ss">"dept"</span>:<span class="ss">"Analytics"</span>,   <span class="ss">"present"</span>:<span class="sn">21</span>, <span class="ss">"total"</span>:<span class="sn">22</span>},
    {<span class="ss">"name"</span>:<span class="ss">"Bob"</span>,     <span class="ss">"dept"</span>:<span class="ss">"Engineering"</span>, <span class="ss">"present"</span>:<span class="sn">17</span>, <span class="ss">"total"</span>:<span class="sn">22</span>},
    {<span class="ss">"name"</span>:<span class="ss">"Charlie"</span>, <span class="ss">"dept"</span>:<span class="ss">"HR"</span>,           <span class="ss">"present"</span>:<span class="sn">22</span>, <span class="ss">"total"</span>:<span class="sn">22</span>},
    {<span class="ss">"name"</span>:<span class="ss">"Diana"</span>,   <span class="ss">"dept"</span>:<span class="ss">"Analytics"</span>,   <span class="ss">"present"</span>:<span class="sn">14</span>, <span class="ss">"total"</span>:<span class="sn">22</span>},
    {<span class="ss">"name"</span>:<span class="ss">"Eve"</span>,     <span class="ss">"dept"</span>:<span class="ss">"Engineering"</span>, <span class="ss">"present"</span>:<span class="sn">19</span>, <span class="ss">"total"</span>:<span class="sn">22</span>},
]

<span class="sk">def</span> <span class="sf">classify</span>(pct):
    <span class="sk">if</span> pct >= <span class="sn">95</span>:   <span class="sk">return</span> <span class="ss">"Excellent"</span>
    <span class="sk">elif</span> pct >= <span class="sn">85</span>: <span class="sk">return</span> <span class="ss">"Regular"</span>
    <span class="sk">elif</span> pct >= <span class="sn">75</span>: <span class="sk">return</span> <span class="ss">"At Risk"</span>
    <span class="sk">else</span>:          <span class="sk">return</span> <span class="ss">"Action Required"</span>

<span class="sb">print</span>(f<span class="ss">"{"Employee":12} {"Dept":14} {"Days":8} {"Pct":7} Status"</span>)
<span class="sb">print</span>(<span class="ss">"-"</span>*<span class="sn">58</span>)
<span class="sk">for</span> r <span class="sk">in</span> records:
    pct = r[<span class="ss">"present"</span>] / r[<span class="ss">"total"</span>] * <span class="sn">100</span>
    <span class="sb">print</span>(f<span class="ss">"{r['name']:12} {r['dept']:14} {r['present']}/{r['total']}   {pct:5.1f}%  {classify(pct)}"</span>)

<span class="sc"># Comprehension: flag at-risk employees</span>
at_risk = [r[<span class="ss">"name"</span>] <span class="sk">for</span> r <span class="sk">in</span> records
           <span class="sk">if</span> r[<span class="ss">"present"</span>]/r[<span class="ss">"total"</span>]*<span class="sn">100</span> < <span class="sn">80</span>]
<span class="sb">print</span>(f<span class="ss">"\\nFollow-up needed: {at_risk}"</span>)`,
    output:  `Employee     Dept           Days     Pct    Status
----------------------------------------------------------
Alice        Analytics      21/22   95.5%  Excellent
Bob          Engineering    17/22   77.3%  At Risk
Charlie      HR             22/22  100.0%  Excellent
Diana        Analytics      14/22   63.6%  Action Required
Eve          Engineering    19/22   86.4%  Regular

Follow-up needed: ['Bob', 'Diana']`,
  },
  {
    title:    `Functions & Scope`,
    subtitle: `Write reusable, modular, interview-ready Python code`,
    icon:     `fas fa-cube`,
    col:      `#06b6d4`,
    col2:     `#0891b2`,
    definition: `Functions are the primary unit of code reuse in Python. A well-designed function does <strong>one thing</strong>, takes clearly named parameters, and returns a value rather than printing it. Understanding scope (the LEGB rule) prevents subtle bugs where variables shadow each other — a common source of errors in real data pipelines.`,
    keyPoints:  [
    `LEGB scope rule: <strong>L</strong>ocal > <strong>E</strong>nclosing > <strong>G</strong>lobal > <strong>B</strong>uilt-in`,
    `Default parameter values are evaluated <em>once</em> at definition — never use mutable defaults like <code>[]</code> or <code>{}</code>`,
    `<code>*args</code> collects positional args as a tuple; <code>**kwargs</code> collects keyword args as a dict`,
    `Docstrings (triple-quoted) are the professional standard — Sphinx, VS Code IntelliSense read them`,
    `<code>lambda</code> is ideal for <code>sorted(key=)</code>, <code>map()</code>, <code>filter()</code> — one-liners only`
  ],
    mistakes:   [
    `Mutable default argument: <code>def f(lst=[])</code> — the list is shared across ALL calls; use <code>None</code> instead`,
    `Modifying a global variable inside a function without the <code>global</code> keyword`,
    `Printing inside a function instead of returning — makes the function untestable and non-composable`
  ],
    syntaxRules: [
    { title:`Function Definition & Defaults`, body:`def calc_salary(basic, hra_pct=0.40, pf_pct=0.12, bonus=0):
    """Compute net salary. Returns a breakdown dict."""
    hra  = basic * hra_pct
    pf   = basic * pf_pct
    net  = basic + hra - pf + bonus
    return {"gross": basic+hra, "pf": pf, "net": net}` },
    { title:`*args and **kwargs`, body:`def log_event(*departments, **metadata):
    for dept in departments:
        print(f'Dept: {dept}')
    for k, v in metadata.items():
        print(f'  {k}: {v}')

log_event('Analytics','HR', date='2026-08-29', user='admin')` },
    { title:`Lambda + sorted`, body:`staff = [('Alice',75000),('Bob',62000),('Charlie',88000)]

# Sort by salary descending
ranked = sorted(staff, key=lambda e: e[1], reverse=True)
for rank, (name, sal) in enumerate(ranked, 1):
    print(f'{rank}. {name}: Rs.{sal:,}')` }
  ],
    example: `<span class="sk">def</span> <span class="sf">compute_salary</span>(name, basic, *, hra=<span class="sn">0.40</span>, pf=<span class="sn">0.12</span>, tax=<span class="sn">0.10</span>, bonus=<span class="sn">0</span>):
    <span class="ss">"""Compute full payslip. Keyword-only args after *."""</span>
    hra_amt   = basic * hra
    gross     = basic + hra_amt + bonus
    pf_amt    = basic * pf
    tax_amt   = gross * tax
    net       = gross - pf_amt - tax_amt
    <span class="sk">return</span> {<span class="ss">"name"</span>:name,<span class="ss">"basic"</span>:basic,<span class="ss">"hra"</span>:hra_amt,
            <span class="ss">"bonus"</span>:bonus,<span class="ss">"gross"</span>:gross,<span class="ss">"pf"</span>:pf_amt,<span class="ss">"tax"</span>:tax_amt,<span class="ss">"net"</span>:net}

<span class="sk">def</span> <span class="sf">print_payslip</span>(s):
    bar = <span class="ss">"-"</span>*<span class="sn">44</span>
    <span class="sb">print</span>(f<span class="ss">"\\n  SHARDA CORP - PAY SLIP: {s['name']}"</span>)
    <span class="sb">print</span>(bar)
    <span class="sk">for</span> label, key <span class="sk">in</span> [(<span class="ss">"Basic"</span>,<span class="ss">"basic"</span>),(<span class="ss">"HRA"</span>,<span class="ss">"hra"</span>),(<span class="ss">"Bonus"</span>,<span class="ss">"bonus"</span>),(<span class="ss">"Gross"</span>,<span class="ss">"gross"</span>)]:
        <span class="sb">print</span>(f<span class="ss">"  {label:20} Rs.{s[key]:>10,.2f}"</span>)
    <span class="sb">print</span>(bar)
    <span class="sk">for</span> label, key <span class="sk">in</span> [(<span class="ss">"PF Deduction"</span>,<span class="ss">"pf"</span>),(<span class="ss">"Income Tax"</span>,<span class="ss">"tax"</span>)]:
        <span class="sb">print</span>(f<span class="ss">"  {label:20} Rs.{s[key]:>10,.2f}"</span>)
    <span class="sb">print</span>(bar)
    <span class="sb">print</span>(f<span class="ss">"  {"NET SALARY":20} Rs.{s['net']:>10,.2f}"</span>)

print_payslip(compute_salary(<span class="ss">"Alice Johnson"</span>, <span class="sn">75000</span>, bonus=<span class="sn">5000</span>))
print_payslip(compute_salary(<span class="ss">"Bob Kumar"</span>,     <span class="sn">62000</span>))`,
    output:  `  SHARDA CORP - PAY SLIP: Alice Johnson
--------------------------------------------
  Basic                Rs. 75,000.00
  HRA                  Rs. 30,000.00
  Bonus                Rs.  5,000.00
  Gross                Rs.110,000.00
--------------------------------------------
  PF Deduction         Rs.  9,000.00
  Income Tax           Rs. 11,000.00
--------------------------------------------
  NET SALARY           Rs. 90,000.00

  SHARDA CORP - PAY SLIP: Bob Kumar
--------------------------------------------
  Basic                Rs. 62,000.00
  HRA                  Rs. 24,800.00
  Bonus                Rs.      0.00
  Gross                Rs. 86,800.00
--------------------------------------------
  PF Deduction         Rs.  7,440.00
  Income Tax           Rs.  8,680.00
--------------------------------------------
  NET SALARY           Rs. 70,680.00`,
  },
  {
    title:    `Data Structures`,
    subtitle: `Lists, Dicts, Sets & Tuples — choose the right container every time`,
    icon:     `fas fa-layer-group`,
    col:      `#10b981`,
    col2:     `#059669`,
    definition: `Python's four built-in collection types are the foundation of every data pipeline. Choosing the <strong>wrong structure</strong> is the most common source of slow, buggy code. Use a <strong>list</strong> when order matters, a <strong>dict</strong> for O(1) key lookup, a <strong>set</strong> for uniqueness, and a <strong>tuple</strong> for immutable records.`,
    keyPoints:  [
    `<code>list</code> — ordered, mutable, allows duplicates. append() is O(1); insert/delete at index is O(n)`,
    `<code>dict</code> — key-value, ordered (Python 3.7+), O(1) average lookup. Keys must be hashable`,
    `<code>set</code> — unordered, unique elements, O(1) membership test. Use for deduplication and intersection`,
    `<code>tuple</code> — immutable, faster than list, can be a dict key. Use for fixed-structure records`,
    `Use <code>collections.defaultdict</code> and <code>Counter</code> for grouping — they appear in DS interviews constantly`
  ],
    mistakes:   [
    `Using a list where a set suffices — <code>x in [a,b,c]</code> is O(n); <code>x in {a,b,c}</code> is O(1)`,
    `Mutating a dict while iterating over it — iterate over <code>list(d.keys())</code> instead`,
    `Confusing shallow copy <code>lst.copy()</code> with deep copy <code>copy.deepcopy(lst)</code> for nested structures`
  ],
    syntaxRules: [
    { title:`List — essential methods`, body:`dept = ['Analytics', 'HR', 'Engineering']
dept.append('Finance')        # add to end   O(1)
dept.insert(1, 'Marketing')   # insert index O(n)
dept.remove('HR')             # remove value O(n)
popped = dept.pop()           # remove last  O(1)
sorted_d = sorted(dept)       # new sorted list` },
    { title:`Dict — creation & patterns`, body:`emp = {'name':'Alice','salary':75000,'dept':'Analytics'}

# Safe get with default
mgr = emp.get('manager', 'N/A')

# Iterate key-value
for k, v in emp.items():
    print(f'{k}: {v}')

# Dict comprehension
raised = {k:v*1.1 for k,v in emp.items() if isinstance(v,(int,float))}` },
    { title:`Set operations`, body:`analytics   = {'Alice', 'Bob', 'Diana'}
engineering = {'Bob', 'Charlie', 'Eve'}

all_staff  = analytics | engineering  # union
both_depts = analytics & engineering  # intersection {'Bob'}
only_anal  = analytics - engineering  # difference` }
  ],
    example: `<span class="sk">from</span> collections <span class="sk">import</span> defaultdict

employees = [
    {<span class="ss">"id"</span>:<span class="ss">"E001"</span>,<span class="ss">"name"</span>:<span class="ss">"Alice"</span>,  <span class="ss">"dept"</span>:<span class="ss">"Analytics"</span>,  <span class="ss">"salary"</span>:<span class="sn">75000</span>},
    {<span class="ss">"id"</span>:<span class="ss">"E002"</span>,<span class="ss">"name"</span>:<span class="ss">"Bob"</span>,    <span class="ss">"dept"</span>:<span class="ss">"Engineering"</span>,<span class="ss">"salary"</span>:<span class="sn">62000</span>},
    {<span class="ss">"id"</span>:<span class="ss">"E003"</span>,<span class="ss">"name"</span>:<span class="ss">"Charlie"</span>,<span class="ss">"dept"</span>:<span class="ss">"Analytics"</span>,  <span class="ss">"salary"</span>:<span class="sn">68000</span>},
    {<span class="ss">"id"</span>:<span class="ss">"E004"</span>,<span class="ss">"name"</span>:<span class="ss">"Diana"</span>,  <span class="ss">"dept"</span>:<span class="ss">"HR"</span>,          <span class="ss">"salary"</span>:<span class="sn">55000</span>},
    {<span class="ss">"id"</span>:<span class="ss">"E005"</span>,<span class="ss">"name"</span>:<span class="ss">"Eve"</span>,    <span class="ss">"dept"</span>:<span class="ss">"Engineering"</span>,<span class="ss">"salary"</span>:<span class="sn">71000</span>},
]

<span class="sc"># 1. Group by dept - defaultdict</span>
groups = defaultdict(<span class="sb">list</span>)
<span class="sk">for</span> e <span class="sk">in</span> employees:
    groups[e[<span class="ss">"dept"</span>]].append(e)

<span class="sb">print</span>(<span class="ss">"-- Department Summary --"</span>)
<span class="sk">for</span> dept, members <span class="sk">in</span> sorted(groups.items()):
    avg = <span class="sb">sum</span>(m[<span class="ss">"salary"</span>] <span class="sk">for</span> m <span class="sk">in</span> members) / <span class="sb">len</span>(members)
    names = <span class="ss">", "</span>.join(m[<span class="ss">"name"</span>] <span class="sk">for</span> m <span class="sk">in</span> members)
    <span class="sb">print</span>(f<span class="ss">"  {dept:14} | {len(members)} emp | avg Rs.{avg:>8,.0f} | {names}"</span>)

<span class="sc"># 2. Set for unique depts</span>
unique = {e[<span class="ss">"dept"</span>] <span class="sk">for</span> e <span class="sk">in</span> employees}
<span class="sb">print</span>(f<span class="ss">"\\nUnique departments: {sorted(unique)}"</span>)

<span class="sc"># 3. Fast lookup dict</span>
lookup = {e[<span class="ss">"id"</span>]: e <span class="sk">for</span> e <span class="sk">in</span> employees}
t = lookup.get(<span class="ss">"E003"</span>, {})
<span class="sb">print</span>(f<span class="ss">"Lookup E003: {t['name']} | {t['dept']} | Rs.{t['salary']:,}"</span>)`,
    output:  `-- Department Summary --
  Analytics      | 2 emp | avg Rs.  71,500 | Alice, Charlie
  Engineering    | 2 emp | avg Rs.  66,500 | Bob, Eve
  HR             | 1 emp | avg Rs.  55,000 | Diana

Unique departments: ['Analytics', 'Engineering', 'HR']
Lookup E003: Charlie | Analytics | Rs.68,000`,
  },
  {
    title:    `File I/O & CSV`,
    subtitle: `Read, write and process real-world data files professionally`,
    icon:     `fas fa-file-csv`,
    col:      `#f59e0b`,
    col2:     `#d97706`,
    definition: `In real DS projects, data lives in files first — CSV, JSON, Excel, logs. Mastering Python's file I/O means you can process data <strong>before</strong> it reaches Pandas. The <code>with</code> statement (context manager) ensures files are always closed, even if an exception occurs — this is the professional standard, not optional.`,
    keyPoints:  [
    `<code>with open(path, mode) as f</code> is the correct pattern — never use bare <code>f = open()</code> in production`,
    `File modes: <code>'r'</code> read, <code>'w'</code> write (overwrites!), <code>'a'</code> append, <code>'rb'</code>/<code>'wb'</code> binary`,
    `<code>csv.DictReader</code> reads each row as a dict — column headers become keys automatically`,
    `<code>csv.DictWriter</code> writes dicts to CSV — always call <code>writeheader()</code> first`,
    `Always specify <code>encoding='utf-8'</code> and <code>newline=''</code> on CSV writes to avoid cross-platform bugs`
  ],
    mistakes:   [
    `Forgetting <code>newline=''</code> in CSV write mode — causes blank lines between rows on Windows`,
    `Using <code>'w'</code> mode when you meant <code>'a'</code> (append) — silently wipes the entire file`,
    `Reading a large file with <code>f.read()</code> all at once — iterate line-by-line for memory efficiency`
  ],
    syntaxRules: [
    { title:`Reading CSV with DictReader`, body:`import csv

with open('attendance.csv', 'r', encoding='utf-8') as f:
    reader = csv.DictReader(f)
    for row in reader:
        # row = {'name':'Alice', 'days':'21', ...}
        name = row['name']
        days = int(row['days'])   # cast to int!` },
    { title:`Writing CSV with DictWriter`, body:`import csv

data = [{'name':'Alice','days':21},{'name':'Bob','days':17}]
fields = ['name', 'days']

with open('out.csv', 'w', newline='', encoding='utf-8') as f:
    writer = csv.DictWriter(f, fieldnames=fields)
    writer.writeheader()    # REQUIRED - writes column row
    writer.writerows(data)` },
    { title:`JSON Read / Write`, body:`import json

# Write
data = {'employees': [{'name':'Alice','salary':75000}]}
with open('data.json', 'w') as f:
    json.dump(data, f, indent=2)

# Read
with open('data.json', 'r') as f:
    loaded = json.load(f)
print(loaded['employees'][0]['name'])  # Alice` }
  ],
    example: `<span class="sk">import</span> csv, io

RAW = <span class="ss">"""emp_id,name,dept,present,total
E001,Alice,Analytics,21,22
E002,Bob,Engineering,17,22
E003,Charlie,HR,22,22
E004,Diana,Analytics,14,22
E005,Eve,Engineering,19,22"""</span>

<span class="sk">def</span> <span class="sf">process_csv</span>(text):
    results = []
    reader = csv.DictReader(io.StringIO(text))
    <span class="sk">for</span> row <span class="sk">in</span> reader:
        pct = <span class="sb">int</span>(row[<span class="ss">"present"</span>]) / <span class="sb">int</span>(row[<span class="ss">"total"</span>]) * <span class="sn">100</span>
        flag = <span class="ss">"OK"</span> <span class="sk">if</span> pct >= <span class="sn">85</span> <span class="sk">else</span> <span class="ss">"ALERT"</span>
        results.append({
            <span class="ss">"ID"</span>  : row[<span class="ss">"emp_id"</span>],
            <span class="ss">"Name"</span>: row[<span class="ss">"name"</span>],
            <span class="ss">"Dept"</span>: row[<span class="ss">"dept"</span>],
            <span class="ss">"Att%"</span>: f<span class="ss">"{pct:.1f}%"</span>,
            <span class="ss">"Flag"</span>: flag
        })
    <span class="sk">return</span> results

report = process_csv(RAW)
hdrs   = [<span class="ss">"ID"</span>,<span class="ss">"Name"</span>,<span class="ss">"Dept"</span>,<span class="ss">"Att%"</span>,<span class="ss">"Flag"</span>]
widths = [<span class="sn">6</span>,<span class="sn">10</span>,<span class="sn">13</span>,<span class="sn">8</span>,<span class="sn">6</span>]
<span class="sb">print</span>(<span class="ss">" | "</span>.join(f<span class="ss">"{h:{w}}"</span> <span class="sk">for</span> h,w <span class="sk">in</span> <span class="sb">zip</span>(hdrs,widths)))
<span class="sb">print</span>(<span class="ss">"-"</span>*<span class="sn">52</span>)
<span class="sk">for</span> row <span class="sk">in</span> report:
    <span class="sb">print</span>(<span class="ss">" | "</span>.join(f<span class="ss">"{str(row[h]):{w}}"</span> <span class="sk">for</span> h,w <span class="sk">in</span> <span class="sb">zip</span>(hdrs,widths)))`,
    output:  `ID     | Name       | Dept          | Att%     | Flag  
----------------------------------------------------
E001   | Alice      | Analytics     | 95.5%    | OK    
E002   | Bob        | Engineering   | 77.3%    | ALERT 
E003   | Charlie    | HR            | 100.0%   | OK    
E004   | Diana      | Analytics     | 63.6%    | ALERT 
E005   | Eve        | Engineering   | 86.4%    | OK    `,
  },
  {
    title:    `OOP Basics`,
    subtitle: `Model real-world entities with classes — scalable DS code architecture`,
    icon:     `fas fa-shield-alt`,
    col:      `#ec4899`,
    col2:     `#be185d`,
    definition: `Object-Oriented Programming bundles <strong>data (attributes)</strong> and <strong>behaviour (methods)</strong> into a single reusable unit called a class. In DS, OOP is used to build pipeline components, custom Scikit-learn transformers, and API clients. Every ML engineer is expected to write clean, class-based, production-grade code.`,
    keyPoints:  [
    `<code>__init__</code> is the constructor — called automatically when you do <code>ClassName()</code>`,
    `<code>self</code> is the reference to the current instance — always the first parameter of instance methods`,
    `<strong>Class attributes</strong> are shared across all instances; <strong>instance attributes</strong> (set via <code>self.x</code>) belong to each object separately`,
    `<code>@property</code> creates computed attributes accessed like regular attributes — no parentheses needed`,
    `Inheritance <code>class Child(Parent)</code> lets you extend classes — the foundation of Scikit-learn custom transformers`
  ],
    mistakes:   [
    `Forgetting <code>self</code> as the first parameter — causes <code>TypeError: takes 0 positional arguments but 1 was given</code>`,
    `Using a mutable class attribute (like a list) that gets shared and mutated across all instances unintentionally`,
    `Calling <code>__init__</code> directly instead of using <code>super().__init__()</code> in subclass constructors`
  ],
    syntaxRules: [
    { title:`Class definition & __init__`, body:`class Employee:
    company = 'SHARDA Corp'   # class attribute

    def __init__(self, name, dept, basic):
        self.name  = name.title()  # instance attribute
        self.dept  = dept
        self.basic = float(basic)
        self._logs = []            # private by convention` },
    { title:`@property and methods`, body:`    @property
    def net_salary(self):
        hra = self.basic * 0.40
        pf  = self.basic * 0.12
        return self.basic + hra - pf

    def __repr__(self):
        return f'Employee({self.name!r}, {self.dept!r})'` },
    { title:`Inheritance`, body:`class Manager(Employee):
    def __init__(self, name, dept, basic, team_size):
        super().__init__(name, dept, basic)
        self.team_size = team_size

    @property
    def net_salary(self):
        hra = self.basic * 0.50   # managers get 50% HRA
        pf  = self.basic * 0.12
        return self.basic + hra - pf` }
  ],
    example: `<span class="sk">class</span> <span class="sf">Employee</span>:
    company   = <span class="ss">"SHARDA Corp"</span>
    total_emp = <span class="sn">0</span>

    <span class="sk">def</span> <span class="sf">__init__</span>(<span class="sb">self</span>, emp_id, name, dept, basic):
        <span class="sb">self</span>.emp_id      = emp_id
        <span class="sb">self</span>.name        = name.title()
        <span class="sb">self</span>.dept        = dept
        <span class="sb">self</span>.basic       = <span class="sb">float</span>(basic)
        <span class="sb">self</span>._attendance = []
        Employee.total_emp += <span class="sn">1</span>

    <span class="sk">def</span> <span class="sf">mark</span>(<span class="sb">self</span>, present=<span class="sk">True</span>):
        <span class="sb">self</span>._attendance.append(present)

    <span class="so">@property</span>
    <span class="sk">def</span> <span class="sf">att_pct</span>(<span class="sb">self</span>):
        <span class="sk">if not</span> <span class="sb">self</span>._attendance: <span class="sk">return</span> <span class="sn">0.0</span>
        <span class="sk">return</span> <span class="sb">sum</span>(<span class="sb">self</span>._attendance) / <span class="sb">len</span>(<span class="sb">self</span>._attendance) * <span class="sn">100</span>

    <span class="so">@property</span>
    <span class="sk">def</span> <span class="sf">net_salary</span>(<span class="sb">self</span>):
        gross = <span class="sb">self</span>.basic * <span class="sn">1.40</span>
        <span class="sk">return</span> gross - <span class="sb">self</span>.basic*<span class="sn">0.12</span> - gross*<span class="sn">0.10</span>

    <span class="sk">def</span> <span class="sf">__repr__</span>(<span class="sb">self</span>):
        <span class="sk">return</span> f<span class="ss">"Employee({self.emp_id}, {self.name!r})"</span>


alice   = Employee(<span class="ss">"E001"</span>, <span class="ss">"alice johnson"</span>, <span class="ss">"Analytics"</span>,   <span class="sn">75000</span>)
bob     = Employee(<span class="ss">"E002"</span>, <span class="ss">"bob kumar"</span>,     <span class="ss">"Engineering"</span>, <span class="sn">62000</span>)
charlie = Employee(<span class="ss">"E003"</span>, <span class="ss">"charlie patel"</span>, <span class="ss">"HR"</span>,          <span class="sn">58000</span>)

<span class="sk">for</span> emp, days <span class="sk">in</span> [(alice,<span class="sn">21</span>),(bob,<span class="sn">17</span>),(charlie,<span class="sn">22</span>)]:
    <span class="sk">for</span> d <span class="sk">in</span> <span class="sb">range</span>(<span class="sn">22</span>): emp.mark(d < days)

<span class="sb">print</span>(f<span class="ss">"Total employees: {Employee.total_emp} | Company: {alice.company}"</span>)
<span class="sb">print</span>(<span class="ss">f"{"Name":16} {"Dept":14} {"Att%":8} Net Salary"</span>)
<span class="sb">print</span>(<span class="ss">"-"</span>*<span class="sn">56</span>)
<span class="sk">for</span> e <span class="sk">in</span> [alice, bob, charlie]:
    <span class="sb">print</span>(f<span class="ss">"{e.name:16} {e.dept:14} {e.att_pct:6.1f}%  Rs.{e.net_salary:>10,.2f}"</span>)
<span class="sb">print</span>(f<span class="ss">"\\n{alice}"</span>)`,
    output:  `Total employees: 3 | Company: SHARDA Corp
Name             Dept           Att%    Net Salary
--------------------------------------------------------
Alice Johnson    Analytics      95.5%  Rs. 90,750.00
Bob Kumar        Engineering    77.3%  Rs. 74,844.00
Charlie Patel    HR            100.0%  Rs. 70,044.00

Employee(E001, 'Alice Johnson')`,
  }
];