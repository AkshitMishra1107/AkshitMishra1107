export const snapshot = '2026-10-09';

export const examples = {
  stale: {
    explanation: `Find funds whose most recent reported NAV is at least two calendar days older than the ${snapshot} demo snapshot.`,
    query: `SELECT f.fund_name,
       MAX(n.as_of) AS last_reported_nav,
       CAST(julianday('${snapshot}') - julianday(MAX(n.as_of)) AS INTEGER) AS age_days
FROM funds AS f
JOIN nav_history AS n USING (fund_id)
WHERE n.nav IS NOT NULL
GROUP BY f.fund_id, f.fund_name
HAVING age_days >= 2
ORDER BY age_days DESC, f.fund_name;`,
  },
  categories: {
    explanation: 'Compare the number of funds and the average percentage change by category for funds with NAVs on both dates.',
    query: `SELECT f.category,
       COUNT(*) AS funds_with_both_dates,
       ROUND(AVG(100 * (current.nav / prior.nav - 1)), 2) AS mean_change_pct
FROM funds AS f
JOIN nav_history AS current USING (fund_id)
JOIN nav_history AS prior USING (fund_id)
WHERE current.as_of = '${snapshot}'
  AND prior.as_of = '2026-10-08'
  AND current.nav > 0 AND prior.nav > 0
GROUP BY f.category
ORDER BY f.category;`,
  },
  checks: {
    explanation: 'Group the three failed quality checks by rule and severity. Each row counts recorded incidents in the demo fixture.',
    query: `SELECT rule, severity, COUNT(*) AS failed_checks
FROM quality_checks
WHERE outcome = 'fail'
GROUP BY rule, severity
ORDER BY failed_checks DESC, rule;`,
  },
};

export function createDemoDatabase(SQL) {
  const db = new SQL.Database();
  db.run(`
    PRAGMA foreign_keys = ON;
    CREATE TABLE funds (
      fund_id INTEGER PRIMARY KEY,
      fund_name TEXT NOT NULL,
      category TEXT NOT NULL
    );
    CREATE TABLE nav_history (
      fund_id INTEGER NOT NULL REFERENCES funds(fund_id),
      as_of TEXT NOT NULL,
      nav REAL,
      PRIMARY KEY (fund_id, as_of)
    );
    CREATE TABLE quality_checks (
      fund_id INTEGER NOT NULL REFERENCES funds(fund_id),
      checked_on TEXT NOT NULL,
      rule TEXT NOT NULL,
      severity TEXT NOT NULL,
      outcome TEXT NOT NULL,
      PRIMARY KEY (fund_id, checked_on, rule)
    );
    INSERT INTO funds VALUES
      (1, 'Aster Equity Fund', 'Equity'), (2, 'Cedar Equity Fund', 'Equity'),
      (3, 'Juniper Bond Fund', 'Debt'), (4, 'Linden Bond Fund', 'Debt'),
      (5, 'Maple Balanced Fund', 'Hybrid'), (6, 'Willow Balanced Fund', 'Hybrid');
    INSERT INTO nav_history VALUES
      (1, '2026-10-06', 108.12), (1, '2026-10-07', 108.49),
      (1, '2026-10-08', 109.05), (1, '2026-10-09', 109.41),
      (2, '2026-10-06', 83.64), (2, '2026-10-07', 84.10),
      (2, '2026-10-08', 83.99), (2, '2026-10-09', 84.37),
      (3, '2026-10-06', 24.83), (3, '2026-10-07', 24.84),
      (3, '2026-10-08', 24.85), (3, '2026-10-09', 24.87),
      (4, '2026-10-06', 45.26), (4, '2026-10-07', 45.28),
      (5, '2026-10-06', 65.67), (5, '2026-10-07', 65.23),
      (5, '2026-10-08', 66.09), (5, '2026-10-09', 66.31),
      (6, '2026-10-06', 36.11), (6, '2026-10-07', 36.12),
      (6, '2026-10-08', 36.18), (6, '2026-10-09', NULL);
    INSERT INTO quality_checks VALUES
      (1, '2026-10-09', 'NAV_PRESENT', 'error', 'pass'),
      (2, '2026-10-09', 'NAV_POSITIVE', 'error', 'pass'),
      (3, '2026-10-09', 'NAV_PRESENT', 'error', 'pass'),
      (4, '2026-10-09', 'NAV_FRESHNESS', 'warning', 'fail'),
      (4, '2026-10-09', 'EXPECTED_CAPTURE', 'warning', 'fail'),
      (5, '2026-10-09', 'NAV_POSITIVE', 'error', 'pass'),
      (6, '2026-10-09', 'NAV_PRESENT', 'error', 'fail');
    PRAGMA query_only = ON;
  `);
  return db;
}

const resultLimit = 100;

export function runQuery(db, input) {
  if (typeof input !== 'string' || input.length > 4000) {
    throw new Error('Enter a query of up to 4,000 characters.');
  }
  const sql = input.replace(/^(?:\s+|--[^\n]*(?:\n|$)|\/\*[\s\S]*?\*\/)+/, '');
  if (!/^(SELECT|WITH)\b/i.test(sql)) {
    throw new Error('Enter a read-only SELECT or WITH query.');
  }
  // sql.js prepares the first statement. Check that the remaining input is whitespace or comments.
  const statements = db.iterateStatements(sql);
  const first = statements.next();
  if (first.done) throw new Error('Enter a SQL query.');
  const statement = first.value;
  const rows = [];
  let columns;
  let limited;
  try {
    columns = statement.getColumnNames();
    while (rows.length < resultLimit && statement.step()) rows.push(statement.get());
    limited = rows.length === resultLimit && statement.step();
  } finally {
    statement.free();
  }
  const second = statements.next();
  if (!second.done) {
    second.value.free();
    throw new Error('Run one SQL statement at a time.');
  }
  return { columns, rows, limited };
}
