const express = require("express");
const app = express();
app.use(express.json());

const port = process.env.PORT || 3000;
const env = process.env.ENVIRONMENT || "local";

let polls = [
  { id: 1, question: "Tea or Coffee?", votes: { tea: 0, coffee: 0 } }
];

app.get("/", (req, res) => res.send(`Polling App running in ${env} environment`));
app.get("/polls", (req, res) => res.json(polls));
app.post("/polls/:id/vote", (req, res) => {
  const poll = polls.find(p => p.id == req.params.id);
  if (!poll) return res.status(404).json({ error: "Poll not found" });
  const choice = req.body.choice;
  if (!poll.votes.hasOwnProperty(choice)) return res.status(400).json({ error: "Invalid choice" });
  poll.votes[choice]++;
  res.json(poll);
});

app.listen(port, () => console.log(`Polling app (${env}) running on port ${port}`));
