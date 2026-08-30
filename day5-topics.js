window.DAY5_TOPICS = [
  {
    title: `SELECT Mastery`,
    subtitle: `Extracting and filtering data efficiently`,
    icon: `fas fa-search`,
    col: `#6366f1`,
    col2: `#8b5cf6`,
    definition: `The SELECT statement is the foundation of SQL. It retrieves data from one or more tables. Mastery involves understanding the logical order of operations (FROM -> WHERE -> SELECT -> ORDER BY) and effectively using filtering, string manipulation, and handling NULL values.`,
    keyPoints: [`Use DISTINCT to remove duplicate rows from the result set.`, `WHERE filters rows BEFORE aggregation occurs.`, `ORDER BY sorts results (ASC by default, use DESC for descending).`, `COALESCE() or IFNULL() handles missing (NULL) values safely.`],
    mistakes: [`Using SELECT * in production code, which fetches unnecessary columns and degrades performance.`, `Using '=' to check for NULLs (use IS NULL instead).`],
    syntaxRules: [{ title: `Basic SELECT`, body: `SELECT col1, col2 FROM table WHERE condition ORDER BY col1 DESC LIMIT 10;` }, { title: `Handling NULLs`, body: `SELECT COALESCE(discount, 0) FROM orders;` }],
    example: `<span class="sc">-- SQL Queries demonstrating SELECT mastery</span>
<span class="sf">print</span>(<span class="ss">"""-- 1. Basic retrieval and filtering
SELECT account_id, balance
FROM accounts
WHERE account_type = 'Checking' AND status = 'Active';

-- 2. String matching with LIKE
SELECT first_name, last_name
FROM customers
WHERE last_name LIKE 'Smi%'; -- Starts with Smi

-- 3. Handling NULLs and sorting
SELECT 
    transaction_id, 
    amount,
    COALESCE(merchant_name, 'Unknown Vendor') AS merchant
FROM transactions
WHERE transaction_date >= '2023-01-01'
ORDER BY amount DESC
LIMIT 5;"""</span>)`,
    output: `-- 1. Basic retrieval and filtering
SELECT account_id, balance
FROM accounts
WHERE account_type = 'Checking' AND status = 'Active';

-- 2. String matching with LIKE
SELECT first_name, last_name
FROM customers
WHERE last_name LIKE 'Smi%'; -- Starts with Smi

-- 3. Handling NULLs and sorting
SELECT 
    transaction_id, 
    amount,
    COALESCE(merchant_name, 'Unknown Vendor') AS merchant
FROM transactions
WHERE transaction_date >= '2023-01-01'
ORDER BY amount DESC
LIMIT 5;`
  },
  {
    title: `Aggregation & Grouping`,
    subtitle: `Summarising data across categories`,
    icon: `fas fa-object-group`,
    col: `#6366f1`,
    col2: `#8b5cf6`,
    definition: `Aggregate functions (COUNT, SUM, AVG, MIN, MAX) perform a calculation on a set of values and return a single value. GROUP BY groups rows that have the same values in specified columns into summary rows. HAVING filters groups AFTER aggregation.`,
    keyPoints: [`COUNT(*) counts all rows; COUNT(column_name) counts only non-null values.`, `Every non-aggregated column in the SELECT clause MUST appear in the GROUP BY clause.`, `WHERE filters rows before grouping; HAVING filters groups after grouping.`],
    mistakes: [`Trying to use an alias defined in the SELECT clause inside the WHERE or HAVING clause (SQL standard doesn't allow this, though some dialects do).`, `Using aggregate functions inside the WHERE clause.`],
    syntaxRules: [{ title: `GROUP BY Pattern`, body: `SELECT category, SUM(sales) FROM table GROUP BY category HAVING SUM(sales) > 1000;` }],
    example: `<span class="sc">-- SQL Queries demonstrating Aggregation</span>
<span class="sf">print</span>(<span class="ss">"""-- Find total and average transaction amounts per customer
SELECT 
    customer_id,
    COUNT(transaction_id) AS total_transactions,
    SUM(amount) AS total_spent,
    ROUND(AVG(amount), 2) AS avg_transaction_size
FROM transactions
WHERE status = 'Completed'  -- Filter ROWS first
GROUP BY customer_id
HAVING SUM(amount) > 5000   -- Filter GROUPS after aggregation
ORDER BY total_spent DESC;"""</span>)`,
    output: `-- Find total and average transaction amounts per customer
SELECT 
    customer_id,
    COUNT(transaction_id) AS total_transactions,
    SUM(amount) AS total_spent,
    ROUND(AVG(amount), 2) AS avg_transaction_size
FROM transactions
WHERE status = 'Completed'  -- Filter ROWS first
GROUP BY customer_id
HAVING SUM(amount) > 5000   -- Filter GROUPS after aggregation
ORDER BY total_spent DESC;`
  },
  {
    title: `JOINs All Types`,
    subtitle: `Combining data from multiple tables`,
    icon: `fas fa-link`,
    col: `#6366f1`,
    col2: `#8b5cf6`,
    definition: `JOIN clauses combine rows from two or more tables based on a related column between them. Understanding the difference between INNER, LEFT, RIGHT, FULL OUTER, and SELF joins is critical for relational database querying.`,
    keyPoints: [`INNER JOIN: Returns records that have matching values in both tables.`, `LEFT JOIN: Returns all records from the left table, and matched records from the right table. Unmatched rows get NULLs.`, `SELF JOIN: Joining a table to itself (useful for hierarchical data like Employee-Manager relationships).`],
    mistakes: [`Causing a 'Cartesian Product' (cross join) by forgetting the ON clause, resulting in massive, slow queries.`, `Using a LEFT JOIN but placing a condition on the right table in the WHERE clause instead of the ON clause, effectively turning it into an INNER JOIN.`],
    syntaxRules: [{ title: `INNER JOIN`, body: `SELECT A.id, B.val FROM A INNER JOIN B ON A.id = B.a_id;` }, { title: `LEFT JOIN`, body: `SELECT A.id, B.val FROM A LEFT JOIN B ON A.id = B.a_id;` }],
    example: `<span class="sc">-- SQL Queries demonstrating JOINs</span>
<span class="sf">print</span>(<span class="ss">"""-- 1. INNER JOIN: Only customers who made orders
SELECT c.customer_name, o.order_date, p.product_name
FROM customers c
INNER JOIN orders o ON c.customer_id = o.customer_id
INNER JOIN products p ON o.product_id = p.product_id;

-- 2. LEFT JOIN: All customers, even those without orders
SELECT c.customer_name, COUNT(o.order_id) as order_count
FROM customers c
LEFT JOIN orders o ON c.customer_id = o.customer_id
GROUP BY c.customer_name;

-- 3. SELF JOIN: Find an employee's manager
SELECT e1.employee_name AS Employee, e2.employee_name AS Manager
FROM employees e1
LEFT JOIN employees e2 ON e1.manager_id = e2.employee_id;"""</span>)`,
    output: `-- 1. INNER JOIN: Only customers who made orders
SELECT c.customer_name, o.order_date, p.product_name
FROM customers c
INNER JOIN orders o ON c.customer_id = o.customer_id
INNER JOIN products p ON o.product_id = p.product_id;

-- 2. LEFT JOIN: All customers, even those without orders
SELECT c.customer_name, COUNT(o.order_id) as order_count
FROM customers c
LEFT JOIN orders o ON c.customer_id = o.customer_id
GROUP BY c.customer_name;

-- 3. SELF JOIN: Find an employee's manager
SELECT e1.employee_name AS Employee, e2.employee_name AS Manager
FROM employees e1
LEFT JOIN employees e2 ON e1.manager_id = e2.employee_id;`
  },
  {
    title: `Subqueries & CTEs`,
    subtitle: `Modular and readable complex queries`,
    icon: `fas fa-layer-group`,
    col: `#6366f1`,
    col2: `#8b5cf6`,
    definition: `A Subquery is a query nested inside another query. A Common Table Expression (CTE) using the WITH clause provides a way to write named subqueries that are easier to read and can be referenced multiple times in the main query.`,
    keyPoints: [`Non-correlated subquery: Can run independently of the outer query.`, `Correlated subquery: References columns from the outer query, executing once per row (can be slow).`, `CTEs drastically improve readability over nested subqueries.`, `Recursive CTEs are used to traverse hierarchical data (like org charts or bill of materials).`],
    mistakes: [`Nesting multiple levels of subqueries instead of using CTEs, leading to 'spaghetti code'.`, `Using IN with a large subquery result instead of EXISTS (EXISTS is often optimized better by the engine).`],
    syntaxRules: [{ title: `CTE Pattern`, body: `WITH cte_name AS (SELECT ... FROM table) SELECT * FROM cte_name;` }, { title: `EXISTS Clause`, body: `SELECT * FROM A WHERE EXISTS (SELECT 1 FROM B WHERE B.a_id = A.id);` }],
    example: `<span class="sc">-- SQL Queries demonstrating CTEs and Subqueries</span>
<span class="sf">print</span>(<span class="ss">"""-- Using a CTE to find top customers per region
WITH CustomerTotals AS (
    SELECT 
        customer_id,
        region,
        SUM(amount) AS total_sales
    FROM sales
    WHERE YEAR(sale_date) = 2023
    GROUP BY customer_id, region
),
RegionAverages AS (
    SELECT 
        region,
        AVG(total_sales) AS avg_region_sales
    FROM CustomerTotals
    GROUP BY region
)
-- Main query joining the two CTEs
SELECT 
    ct.customer_id,
    ct.region,
    ct.total_sales,
    ra.avg_region_sales
FROM CustomerTotals ct
INNER JOIN RegionAverages ra ON ct.region = ra.region
WHERE ct.total_sales > ra.avg_region_sales;"""</span>)`,
    output: `-- Using a CTE to find top customers per region
WITH CustomerTotals AS (
    SELECT 
        customer_id,
        region,
        SUM(amount) AS total_sales
    FROM sales
    WHERE YEAR(sale_date) = 2023
    GROUP BY customer_id, region
),
RegionAverages AS (
    SELECT 
        region,
        AVG(total_sales) AS avg_region_sales
    FROM CustomerTotals
    GROUP BY region
)
-- Main query joining the two CTEs
SELECT 
    ct.customer_id,
    ct.region,
    ct.total_sales,
    ra.avg_region_sales
FROM CustomerTotals ct
INNER JOIN RegionAverages ra ON ct.region = ra.region
WHERE ct.total_sales > ra.avg_region_sales;`
  },
  {
    title: `Window Functions`,
    subtitle: `Advanced analytics across related rows`,
    icon: `fas fa-sort-amount-up`,
    col: `#6366f1`,
    col2: `#8b5cf6`,
    definition: `Window functions perform calculations across a set of table rows that are somehow related to the current row, similar to an aggregate function. However, unlike regular aggregates, window functions do not cause rows to become grouped into a single output row.`,
    keyPoints: [`\`OVER (PARTITION BY col1 ORDER BY col2)\` defines the 'window' of rows.`, `Ranking: \`ROW_NUMBER()\` (unique), \`RANK()\` (skips ties), \`DENSE_RANK()\` (doesn't skip ties).`, `Value functions: \`LAG()\` (previous row value), \`LEAD()\` (next row value) for month-over-month comparisons.`, `Aggregation: \`SUM(col) OVER(...)\` creates running totals.`],
    mistakes: [`Attempting to use Window Functions inside the WHERE clause (they are evaluated AFTER the WHERE clause; use a CTE to filter on window function results).`],
    syntaxRules: [{ title: `Row Number`, body: `ROW_NUMBER() OVER (PARTITION BY dept ORDER BY salary DESC)` }, { title: `Lag`, body: `LAG(revenue, 1) OVER (ORDER BY date_col)` }],
    example: `<span class="sc">-- SQL Queries demonstrating Window Functions</span>
<span class="sf">print</span>(<span class="ss">"""-- 1. Ranking employees by salary within their department
SELECT 
    employee_name,
    department,
    salary,
    DENSE_RANK() OVER (PARTITION BY department ORDER BY salary DESC) as salary_rank
FROM employees;

-- 2. Calculating Month-over-Month Growth using LAG
WITH MonthlySales AS (
    SELECT 
        DATE_TRUNC('month', order_date) AS month,
        SUM(sales_amount) AS total_sales
    FROM orders
    GROUP BY 1
)
SELECT 
    month,
    total_sales,
    LAG(total_sales, 1) OVER (ORDER BY month) AS prev_month_sales,
    ROUND((total_sales - LAG(total_sales, 1) OVER (ORDER BY month)) / 
          LAG(total_sales, 1) OVER (ORDER BY month) * 100, 2) AS mom_growth_pct
FROM MonthlySales;"""</span>)`,
    output: `-- 1. Ranking employees by salary within their department
SELECT 
    employee_name,
    department,
    salary,
    DENSE_RANK() OVER (PARTITION BY department ORDER BY salary DESC) as salary_rank
FROM employees;

-- 2. Calculating Month-over-Month Growth using LAG
WITH MonthlySales AS (
    SELECT 
        DATE_TRUNC('month', order_date) AS month,
        SUM(sales_amount) AS total_sales
    FROM orders
    GROUP BY 1
)
SELECT 
    month,
    total_sales,
    LAG(total_sales, 1) OVER (ORDER BY month) AS prev_month_sales,
    ROUND((total_sales - LAG(total_sales, 1) OVER (ORDER BY month)) / 
          LAG(total_sales, 1) OVER (ORDER BY month) * 100, 2) AS mom_growth_pct
FROM MonthlySales;`
  },
  {
    title: `Query Optimisation`,
    subtitle: `Writing fast, efficient, and scalable code`,
    icon: `fas fa-tachometer-alt`,
    col: `#6366f1`,
    col2: `#8b5cf6`,
    definition: `Query optimization ensures the database engine executes commands efficiently. It involves understanding execution plans (using EXPLAIN), utilizing indexes properly, and rewriting queries to avoid bottlenecks like full table scans or the N+1 query problem.`,
    keyPoints: [`Use \`EXPLAIN\` or \`EXPLAIN ANALYZE\` to read the execution plan.`, `Indexes speed up data retrieval (WHERE, JOIN, ORDER BY) but slow down inserts/updates.`, `Avoid functions on indexed columns in the WHERE clause (Sargability). \`WHERE YEAR(date) = 2023\` ignores indexes; use \`WHERE date >= '2023-01-01'\` instead.`, `Covering indexes include all columns needed by the query, eliminating table lookups.`],
    mistakes: [`Creating too many indexes, which degrades write performance.`, `Using \`LIKE '%term%'\` (leading wildcard) which prevents index usage.`],
    syntaxRules: [{ title: `EXPLAIN plan`, body: `EXPLAIN SELECT * FROM orders WHERE status = 'Pending';` }, { title: `Create Index`, body: `CREATE INDEX idx_customer_email ON customers(email);` }],
    example: `<span class="sc">-- SQL Queries demonstrating Optimisation concepts</span>
<span class="sf">print</span>(<span class="ss">"""-- BEFORE OPTIMIZATION (Non-sargable, full table scan)
SELECT order_id, order_date
FROM orders
WHERE YEAR(order_date) = 2023 
  AND MONTH(order_date) = 5
  AND UPPER(status) = 'SHIPPED';

-- AFTER OPTIMIZATION (Sargable, utilizes indexes)
SELECT order_id, order_date
FROM orders
WHERE order_date >= '2023-05-01' AND order_date < '2023-06-01'
  AND status = 'Shipped'; -- Assuming case-insensitive collation or clean data

/*
Why is this better?
1. YEAR() and MONTH() functions applied to a column prevent the DB engine from using an index on order_date.
2. Rewriting as a range (>= and <) allows the engine to utilize a B-Tree index effectively.
3. UPPER() also breaks index usage on the status column.
*/"""</span>)`,
    output: `-- BEFORE OPTIMIZATION (Non-sargable, full table scan)
SELECT order_id, order_date
FROM orders
WHERE YEAR(order_date) = 2023 
  AND MONTH(order_date) = 5
  AND UPPER(status) = 'SHIPPED';

-- AFTER OPTIMIZATION (Sargable, utilizes indexes)
SELECT order_id, order_date
FROM orders
WHERE order_date >= '2023-05-01' AND order_date < '2023-06-01'
  AND status = 'Shipped'; -- Assuming case-insensitive collation or clean data

/*
Why is this better?
1. YEAR() and MONTH() functions applied to a column prevent the DB engine from using an index on order_date.
2. Rewriting as a range (>= and <) allows the engine to utilize a B-Tree index effectively.
3. UPPER() also breaks index usage on the status column.
*/`
  }
];
