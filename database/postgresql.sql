SELECT u.id, u.name, COALESCE(SUM(o.total), 0) AS completed_total
FROM users AS u
LEFT JOIN orders AS o
  ON o.user_id = u.id AND o.status = $1
GROUP BY u.id, u.name
ORDER BY completed_total DESC, u.id;
