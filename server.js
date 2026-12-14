const express = require("express");
const app = express();

app.use(express.json());
app.use(express.static(__dirname));

const answers = [];

app.post("/survey", (req, res) => {
    const { gift } = req.body;

    if (!gift) {
        return res.status(400).json({
            message: "Выбери подарок"
        });
    }

    answers.push({
        gift: gift,
        date: new Date().toLocaleString()
    });

    console.log("Новый ответ:", gift);

    res.json({
        message: "Ответ успешно принят!"
    });
});

app.get("/results", (req, res) => {
    res.json(answers);
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Сервер запущен на порту ${PORT}`);
});
