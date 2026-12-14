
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

app.listen(3000, () => {
    console.log("Сервер запущен: http://localhost:3000");
});
