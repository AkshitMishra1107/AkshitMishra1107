importScripts('./vendor/sql-wasm.js');

const sqlite = self.initSqlJs({
  locateFile: file => new URL(`./vendor/${file}`, self.location.href).href,
});

const database = Promise.all([sqlite, import('./lab-data.mjs')])
  .then(([SQL, { createDemoDatabase, runQuery }]) => ({ db: createDemoDatabase(SQL), runQuery }));

database.then(() => self.postMessage({ ready: true }), () => {
  self.postMessage({ ready: false, error: 'The SQLite engine could not load. Refresh to try again.' });
});

self.addEventListener('message', async ({ data }) => {
  try {
    const { db, runQuery } = await database;
    self.postMessage({ result: runQuery(db, data.query) });
  } catch (error) {
    self.postMessage({ error: error.message });
  }
});
