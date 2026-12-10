CREATE TABLE IF NOT EXISTS products (
  id varchar(40) PRIMARY KEY,
  price_cents integer NOT NULL CHECK (price_cents BETWEEN 0 AND 100000000),
  stock integer NOT NULL CHECK (stock >= 0)
);

CREATE TABLE IF NOT EXISTS orders (
  id uuid PRIMARY KEY,
  user_id text NOT NULL,
  items jsonb NOT NULL,
  total numeric(14, 2) NOT NULL CHECK (total >= 0)
);

INSERT INTO products (id, price_cents, stock) VALUES
  ('P1', 120000, 3), ('P2', 50000, 5)
ON CONFLICT (id) DO NOTHING;
