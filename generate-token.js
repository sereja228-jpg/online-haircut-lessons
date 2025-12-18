import jwt from "jsonwebtoken";

// тот же секрет, что в .env
const secret = "super_secret_for_demo";

// создаём токен
const token = jwt.sign(
  { userId: 1, role: "student" }, // payload
  secret,                         // секрет
  { expiresIn: "12h" }            // срок действия
);

console.log("Ваш JWT токен:");
console.log(token);
