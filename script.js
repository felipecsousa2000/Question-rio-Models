function normalizar(texto) {
    return texto.replace(/\s+/g, '').toLowerCase();
}

function verificar(respostaAluno, respostaCorreta, idFeedback) {
    const correto = normalizar(respostaAluno) === normalizar(respostaCorreta);
    const feedback = document.getElementById(idFeedback);

    if (correto) {
        feedback.innerHTML = "✔ Correto";
        feedback.style.color = "green";
        return 1;
    } else {
        feedback.innerHTML = "✘ Incorreto";
        feedback.style.color = "red";
        return 0;
    }
}

function corrigir() {

    let pontos = 0;

    pontos += verificar(document.getElementById("q1").value,
        "from mercado import db", "f1");

    pontos += verificar(document.getElementById("q2").value,
        "class User(db.Model):", "f2");

    pontos += verificar(document.getElementById("q3").value,
        "id = db.Column(db.Integer, primary_key=True)", "f3");

    pontos += verificar(document.getElementById("q4").value,
        "usuario = db.Column(db.String(length=30), nullable=False, unique=True)", "f4");

    pontos += verificar(document.getElementById("q5").value,
        "valor = db.Column(db.Integer, nullable=False, default=5000)", "f5");

    pontos += verificar(document.getElementById("q6").value,
        "itens = db.relationship('Item', backref='dono_user', lazy=True)", "f6");

    pontos += verificar(document.getElementById("q7").value,
        "class Item(db.Model):", "f7");

    pontos += verificar(document.getElementById("q8").value,
        "dono = db.Column(db.Integer, db.ForeignKey('user.id'))", "f8");

    pontos += verificar(document.getElementById("q9").value,
        "cod_barras = db.Column(db.String(length=12), unique=True, nullable=False)", "f9");

    pontos += verificar(document.getElementById("q10").value,
`def __repr__(self):
return f"item {self.nome}"`, "f10");

    const resultado = document.getElementById("resultado");

    resultado.innerHTML = "<h3>Você acertou " + pontos + " de 10 questões.</h3>";

    if (pontos >= 9) {
        resultado.style.color = "green";
    } else if (pontos >= 6) {
        resultado.style.color = "orange";
    } else {
        resultado.style.color = "red";
    }
}