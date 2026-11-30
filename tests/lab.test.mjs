import assert from 'node:assert/strict';
import test from 'node:test';
import initSqlJs from 'sql.js';
import { createDemoDatabase, examples, runQuery } from '../site/lab-data.mjs';

const SQL = await initSqlJs();

test('sample queries return stale funds, category comparisons and failures', () => {
  const db = createDemoDatabase(SQL);
  try {
    assert.deepEqual(runQuery(db, examples.stale.query).rows, [['Linden Bond Fund', '2026-10-07', 2]]);
    assert.deepEqual(runQuery(db, examples.categories.query).rows.map(row => row.slice(0, 2)), [
      ['Debt', 1], ['Equity', 2], ['Hybrid', 1],
    ]);
    assert.equal(runQuery(db, examples.checks.query).rows.reduce((total, row) => total + row[2], 0), 3);
  } finally {
    db.close();
  }
});

test('edited and empty queries return real SQLite results', () => {
  const db = createDemoDatabase(SQL);
  try {
    assert.deepEqual(runQuery(db, '-- edited\nSELECT COUNT(*) AS total FROM funds;').rows, [[6]]);
    assert.deepEqual(runQuery(db, `SELECT ';' AS note; -- a semicolon in a string`).rows, [[';']]);
    assert.deepEqual(runQuery(db, 'SELECT fund_name FROM funds WHERE 1 = 0'), {
      columns: ['fund_name'], rows: [], limited: false,
    });
  } finally {
    db.close();
  }
});

test('SQL errors are reported, writes rejected and large responses bounded', () => {
  const db = createDemoDatabase(SQL);
  try {
    assert.throws(() => runQuery(db, 'SELECT * FROM missing'), /no such table/);
    assert.throws(() => runQuery(db, 'DELETE FROM funds'), /SELECT or WITH/);
    assert.throws(() => runQuery(db, 'WITH x AS (SELECT 1) DELETE FROM funds'), /read.?only/i);
    assert.throws(() => runQuery(db, 'SELECT 1; SELECT 2;'), /one SQL statement/);
    assert.equal(runQuery(db, 'SELECT COUNT(*) FROM funds').rows[0][0], 6);
    const query = 'WITH RECURSIVE t(n) AS (VALUES(1) UNION ALL SELECT n + 1 FROM t WHERE n < 120) SELECT n FROM t';
    const result = runQuery(db, query);
    assert.equal(result.rows.length, 100);
    assert.equal(result.limited, true);
  } finally {
    db.close();
  }
});
