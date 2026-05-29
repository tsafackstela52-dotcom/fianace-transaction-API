const express = require("express");
const app = express();

app.use(express.json());
let transactions = [
  { id: 1, title: "Salaire", amount: 2500, type: "income" },
  { id: 2, title: "Courses", amount: 120, type: "expense" },
];

app.get("/transactions", (req, res) => {
  const { type } = req.query;

  if (type) {
    if (type !== "income" && type !== "expense") {
      return res
        .status(400)
        .json({ error: "Le type de filtre doit être 'income' ou 'expense'." });
    }
    const filteredTransactions = transactions.filter((t) => t.type === type);
    return res.status(200).json(filteredTransactions);
  }

  res.status(200).json(transactions);
});

app.get("/transactions/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const transaction = transactions.find((t) => t.id === id);

  if (!transaction) {
    return res.status(404).json({ error: "Transaction non trouvée." });
  }

  res.status(200).json(transaction);
});

app.post("/transactions", (req, res) => {
  const { title, amount, type } = req.body;

  if (!title || !amount || !type) {
    return res.status(400).json({
      error: "Le titre, le montant (amount) et le type sont obligatoires.",
    });
  }

  if (type !== "income" && type !== "expense") {
    return res
      .status(400)
      .json({ error: "Le type doit être 'income' ou 'expense'." });
  }

  const newTransaction = {
    id:
      transactions.length > 0
        ? transactions[transactions.length - 1].id + 1
        : 1,
    title,
    amount: Number(amount),
    type,
  };

  transactions.push(newTransaction);
  res.status(201).json(newTransaction);
});

app.delete("/transactions/:id", (req, res) => {
  const id = parseInt(req.params.id); //
  const index = transactions.findIndex((t) => t.id === id);

  if (index === -1) {
    return res
      .status(404)
      .json({ error: "Transaction impossible à supprimer : ID introuvable." });
  }

  const deletedTransaction = transactions.splice(index, 1);
  res.status(200).json({
    message: "Transaction supprimée avec succès.",
    data: deletedTransaction[0],
  });
});

app.use((req, res) => {
  res.status(404).json({ error: "Désolé, cette route n'existe pas." });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
