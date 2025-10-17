class QuizGame {
    constructor() {
        this.currentCategory = 'general';
        this.currentQuestionIndex = 0;
        this.score = 0;
        this.timeLeft = 30;
        this.timer = null;
        
        this.initializeGame();
    }

    initializeGame() {
        this.setupEventListeners();
        this.showScreen('start-screen');
    }

    setupEventListeners() {
        // Botones de categoría
        document.querySelectorAll('.category-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('selected'));
                e.target.classList.add('selected');
                this.currentCategory = e.target.dataset.category;
            });
        });

        // Botón comenzar
        document.getElementById('start-btn').addEventListener('click', () => {
            this.startGame();
        });

        // Botones de opciones
        document.querySelectorAll('.option-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.checkAnswer(parseInt(e.target.dataset.index));
            });
        });

        // Botón jugar again
        document.getElementById('play-again-btn').addEventListener('click', () => {
            this.showScreen('start-screen');
        });
    }

    startGame() {
        this.score = 0;
        this.currentQuestionIndex = 0;
        this.updateScore();
        this.showScreen('game-screen');
        this.loadQuestion();
        this.startTimer();
    }

    loadQuestion() {
        const questions = questionsDatabase[this.currentCategory];
        if (!questions || this.currentQuestionIndex >= questions.length) {
            this.endGame();
            return;
        }

        const currentQ = questions[this.currentQuestionIndex];
        
        document.getElementById('question-text').textContent = currentQ.question;
        document.getElementById('current-question').textContent = this.currentQuestionIndex + 1;
        
        const options = document.querySelectorAll('.option-btn');
        options.forEach((btn, index) => {
            btn.textContent = currentQ.options[index];
            btn.className = 'option-btn';
            btn.disabled = false;
        });

        document.getElementById('feedback').className = 'feedback';
    }

    checkAnswer(selectedIndex) {
        const questions = questionsDatabase[this.currentCategory];
        const options = document.querySelectorAll('.option-btn');
        
         const questions = window.questionsDatabase[this.currentCategory];
       // Deshabilitar todos los botones
        options.forEach(btn => btn.disabled = true);
        
        // Mostrar respuesta correcta/incorrecta
        options.forEach((btn, index) => {
            if (index === currentQ.correct) {
                btn.classList.add('correct');
            } else if (index === selectedIndex && index !== currentQ.correct) {
                btn.classList.add('wrong');
            }
        });

        // Verificar respuesta
        const feedback = document.getElementById('feedback');
        if (selectedIndex === currentQ.correct) {
            this.score += 10;
            this.updateScore();
            feedback.textContent = `✅ Correcto! ${currentQ.explanation}`;
            feedback.className = 'feedback correct show';
        } else {
            feedback.textContent = `❌ Incorrecto. ${currentQ.explanation}`;
            feedback.className = 'feedback wrong show';
        }

        // Siguiente pregunta después de 2 segundos
        setTimeout(() => {
            this.currentQuestionIndex++;
            this.loadQuestion();
            this.resetTimer();
        }, 2000);
    }

    startTimer() {
        this.timeLeft = 30;
        this.updateTimer();
        
        this.timer = setInterval(() => {
            this.timeLeft--;
            this.updateTimer();
            
            if (this.timeLeft <= 0) {
                this.timeUp();
            }
        }, 1000);
    }

    resetTimer() {
        clearInterval(this.timer);
        this.startTimer();
    }

    updateTimer() {
        document.getElementById('time-left').textContent = this.timeLeft;
        
        // Cambiar color cuando el tiempo se acaba
        const timerElement = document.querySelector('.timer');
        if (this.timeLeft <= 10) {
            timerElement.style.color = '#e74c3c';
            timerElement.style.animation = 'pulse 0.5s infinite';
        } else {
            timerElement.style.color = '#333';
            timerElement.style.animation = 'none';
        }
    }

    timeUp() {
        clearInterval(this.timer);
        const feedback = document.getElementById('feedback');
        feedback.textContent = '⏰ ¡Tiempo agotado!';
        feedback.className = 'feedback wrong show';
        
        setTimeout(() => {
            this.currentQuestionIndex++;
            this.loadQuestion();
            this.resetTimer();
        }, 1500);
    }

    updateScore() {
        document.getElementById('current-score').textContent = this.score;
    }

    endGame() {
        clearInterval(this.timer);
        this.showScreen('results-screen');
        
        document.getElementById('final-score').textContent = this.score;
        
        // Mensaje según puntuación
        const message = document.getElementById('score-message');
        if (this.score >= 40) {
            message.textContent = '🎉 ¡Excelente! Eres un genio del conocimiento.';
            message.style.color = '#2ecc71';
        } else if (this.score >= 30) {
            message.textContent = '👍 ¡Buen trabajo! Sigue practicando.';
            message.style.color = '#f39c12';
        } else {
            message.textContent = '💪 ¡Sigue intentándolo! La práctica hace al maestro.';
            message.style.color = '#e74c3c';
        }
        
        this.updateLeaderboard();
    }

    updateLeaderboard() {
        // Obtener leaderboard del localStorage
        let leaderboard = JSON.parse(localStorage.getItem('quizLeaderboard')) || [];
        
        // Agregar nueva puntuación
        leaderboard.push({
            score: this.score,
            category: this.currentCategory,
            date: new Date().toLocaleDateString()
        });
        
        // Ordenar y limitar a 5 mejores
        leaderboard.sort((a, b) => b.score - a.score);
        leaderboard = leaderboard.slice(0, 5);
        
        // Guardar
        localStorage.setItem('quizLeaderboard', JSON.stringify(leaderboard));
        
        // Mostrar
        const highScoresList = document.getElementById('high-scores');
        highScoresList.innerHTML = '';
        
        leaderboard.forEach((item, index) => {
            const li = document.createElement('li');
            li.textContent = `${index + 1}. ${item.score} puntos - ${item.category} (${item.date})`;
            highScoresList.appendChild(li);
        });
    }

    showScreen(screenId) {
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        document.getElementById(screenId).classList.add('active');
    }
}

// Inicializar el juego cuando se carga la página
document.addEventListener('DOMContentLoaded', () => {
    new QuizGame();
});