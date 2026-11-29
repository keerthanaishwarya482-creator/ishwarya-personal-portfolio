/*
# Contact messages RLS hardening

1. Security changes
- Replace the over-broad table-level INSERT grant with a column-restricted one
  so only name, email, subject and message can be written by visitors.
2. Notes
- Column-restricted grants follow the secure-data-access pattern: a table-level
  INSERT grant covers every column, so restricting the column list is required.
*/

REVOKE INSERT ON contact_messages FROM anon, authenticated;
GRANT INSERT (name, email, subject, message) ON contact_messages TO anon, authenticated;
