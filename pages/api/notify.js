// pages/api/notify.js
import ejs from "ejs";

const template = "<p>New bug reported: <%= title %></p>";

export default function handler(req, res) {
  const html = ejs.render(template, { title: String(req.query.title || "") });
  res.status(200).send(html);
}
