CREATE TABLE IF NOT EXISTS "user" (
  id VARCHAR(50) PRIMARY KEY,
  nama VARCHAR(100),
  email VARCHAR(100),
  telp VARCHAR(20)
);

CREATE TABLE IF NOT EXISTS company (
  id VARCHAR(50) PRIMARY KEY,
  user_id VARCHAR(50) REFERENCES "user"(id),
  company_code VARCHAR(10),
  company_name VARCHAR(100)
);

INSERT INTO "user" (id, nama, email, telp) VALUES
  ('12qwer', 'Imron', NULL, '081234567890'),
  ('321rewq', 'Juli', 'Sammy@mail.com', '0987654321')
  ON CONFLICT (id) DO NOTHING;

INSERT INTO company (id, user_id, company_code, company_name) VALUES
  ('trew098', '12qwer', 'SPI', NULL),
  ('poiuyt1234', '321rewq', 'PIC', 'Samudera')
  ON CONFLICT (id) DO NOTHING;
