SELECT * FROM users;
SELECT * FROM admins;

-- Selects specific columns from the users table.
SELECT
    password,
    role,
    status,
    need_password_change
FROM
    users
WHERE
    email = 'test1-admin@gmail.com';