# starlogger
General purpose logging app and knowledge capture

## Run

```bash
npm install
npm start
```

Server defaults to `127.0.0.1:8777`.

## Database

This app uses the `mysql` driver and expects a MariaDB/MySQL table:

```sql
CREATE TABLE log (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  txt TEXT NOT NULL,
  utc DATETIME NOT NULL,
  local DATETIME NOT NULL
);
```

Connection environment variables:

- `DB_HOST` (default `127.0.0.1`)
- `DB_PORT` (default `3306`)
- `DB_USER`
- `DB_PASSWORD`
- `DB_NAME`
