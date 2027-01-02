TRUNCATE expenses, payment_methods, categories RESTART IDENTITY;

INSERT INTO categories (name) VALUES
  ('Food'),
  ('Transport'),
  ('Education'),
  ('Entertainment'),
  ('Health');

INSERT INTO payment_methods (name) VALUES
  ('Cash'),
  ('Card'),
  ('Bank transfer');

INSERT INTO expenses (title, amount, date, category_id, payment_method_id) VALUES
  ('Lunch', 2500, '2026-12-24', 1, 2),
  ('Bus ticket', 120, '2026-12-25', 2, 1),
  ('Notebook', 800, '2026-12-26', 3, 2),
  ('Groceries', 5400, '2026-12-27', 1, 2),
  ('Cinema ticket', 2800, '2026-12-28', 4, 2),
  ('Vitamins', 3900, '2026-12-29', 5, 1),
  ('Online course', 15000, '2026-12-30', 3, 3);
