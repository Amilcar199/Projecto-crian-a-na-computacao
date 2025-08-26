// Sistema de Testes da Tecno Excelência
class TestSystem {
    constructor() {
        this.currentQuestion = 0;
        this.answers = [];
        this.startTime = null;
        this.selectedCourse = null;
        this.questions = [];
        this.timer = null;
        
        this.initializeEventListeners();
    }

    // Inicializar event listeners
    initializeEventListeners() {
        // Navegação mobile
        const hamburger = document.querySelector('.hamburger');
        const navMenu = document.querySelector('.nav-menu');
        
        if (hamburger) {
            hamburger.addEventListener('click', () => {
                hamburger.classList.toggle('active');
                navMenu.classList.toggle('active');
            });
        }

        // Seleção de curso
        const courseOptions = document.querySelectorAll('.course-option');
        courseOptions.forEach(option => {
            option.addEventListener('click', () => {
                courseOptions.forEach(opt => opt.classList.remove('selected'));
                option.classList.add('selected');
                this.selectedCourse = option.dataset.course;
                document.getElementById('start-test').disabled = false;
            });
        });

        // Iniciar teste
        const startButton = document.getElementById('start-test');
        if (startButton) {
            startButton.addEventListener('click', () => this.startTest());
        }

        // Navegação de questões
        const prevButton = document.getElementById('prev-question');
        const nextButton = document.getElementById('next-question');
        
        if (prevButton) {
            prevButton.addEventListener('click', () => this.previousQuestion());
        }
        
        if (nextButton) {
            nextButton.addEventListener('click', () => this.nextQuestion());
        }

        // Seleção de opções
        document.addEventListener('click', (e) => {
            if (e.target.closest('.option')) {
                const option = e.target.closest('.option');
                this.selectOption(option.dataset.option);
            }
        });

        // Botões de resultado
        const reviewButton = document.getElementById('review-answers');
        const newTestButton = document.getElementById('new-test');
        const backToResultsButton = document.getElementById('back-to-results');
        
        if (reviewButton) {
            reviewButton.addEventListener('click', () => this.showReview());
        }
        
        if (newTestButton) {
            newTestButton.addEventListener('click', () => this.resetTest());
        }
        
        if (backToResultsButton) {
            backToResultsButton.addEventListener('click', () => this.showResults());
        }
    }

    // Carregar questões
    loadQuestions() {
        const questionsData = {
            programacao: [
                {
                    question: "O que significa HTML?",
                    options: {
                        A: "HyperText Markup Language",
                        B: "High Tech Modern Language",
                        C: "Home Tool Markup Language",
                        D: "Hyperlink and Text Markup Language"
                    },
                    correct: "A"
                },
                {
                    question: "Qual linguagem de programação é conhecida como 'linguagem da web'?",
                    options: {
                        A: "Python",
                        B: "Java",
                        C: "JavaScript",
                        D: "C++"
                    },
                    correct: "C"
                },
                {
                    question: "O que é um algoritmo?",
                    options: {
                        A: "Um programa de computador",
                        B: "Uma sequência de passos para resolver um problema",
                        C: "Uma linguagem de programação",
                        D: "Um tipo de hardware"
                    },
                    correct: "B"
                }
            ],
            eletronica: [
                {
                    question: "O que é um circuito elétrico?",
                    options: {
                        A: "Um tipo de bateria",
                        B: "Um caminho fechado para corrente elétrica",
                        C: "Um interruptor",
                        D: "Um fio elétrico"
                    },
                    correct: "B"
                },
                {
                    question: "Qual componente armazena energia elétrica?",
                    options: {
                        A: "Resistor",
                        B: "Capacitor",
                        C: "Diodo",
                        D: "Transistor"
                    },
                    correct: "B"
                },
                {
                    question: "O que significa LED?",
                    options: {
                        A: "Light Emitting Device",
                        B: "Light Emitting Diode",
                        C: "Low Energy Display",
                        D: "Light Electronic Display"
                    },
                    correct: "B"
                }
            ],
            geral: [
                {
                    question: "O que é tecnologia?",
                    options: {
                        A: "Apenas computadores",
                        B: "Aplicação de conhecimento científico",
                        C: "Apenas internet",
                        D: "Apenas smartphones"
                    },
                    correct: "B"
                },
                {
                    question: "Qual é a função principal de um computador?",
                    options: {
                        A: "Apenas jogar",
                        B: "Processar informações",
                        C: "Apenas navegar na internet",
                        D: "Apenas assistir vídeos"
                    },
                    correct: "B"
                },
                {
                    question: "O que é a internet?",
                    options: {
                        A: "Apenas redes sociais",
                        B: "Rede global de computadores",
                        C: "Apenas um site",
                        D: "Apenas email"
                    },
                    correct: "B"
                }
            ]
        };

        this.questions = questionsData[this.selectedCourse] || questionsData.geral;
    }

    // Iniciar teste
    startTest() {
        if (!this.selectedCourse) return;
        
        this.loadQuestions();
        this.currentQuestion = 0;
        this.answers = new Array(this.questions.length).fill(null);
        this.startTime = new Date();
        
        this.showScreen('test-screen');
        this.updateQuestion();
        this.startTimer();
    }

    // Mostrar tela específica
    showScreen(screenId) {
        document.querySelectorAll('.test-screen').forEach(screen => {
            screen.classList.remove('active');
        });
        document.getElementById(screenId).classList.add('active');
    }

    // Atualizar questão atual
    updateQuestion() {
        const question = this.questions[this.currentQuestion];
        if (!question) return;

        document.getElementById('question-text').textContent = question.question;
        document.getElementById('option-a').textContent = question.options.A;
        document.getElementById('option-b').textContent = question.options.B;
        document.getElementById('option-c').textContent = question.options.C;
        document.getElementById('option-d').textContent = question.options.D;

        // Limpar seleções anteriores
        document.querySelectorAll('.option').forEach(option => {
            option.classList.remove('selected');
        });

        // Marcar resposta anterior se existir
        if (this.answers[this.currentQuestion] !== null) {
            const selectedOption = document.querySelector(`[data-option="${this.answers[this.currentQuestion]}"]`);
            if (selectedOption) {
                selectedOption.classList.add('selected');
            }
        }

        // Atualizar progresso
        document.getElementById('current-question').textContent = this.currentQuestion + 1;
        document.getElementById('total-questions').textContent = this.questions.length;
        
        const progressPercent = ((this.currentQuestion + 1) / this.questions.length) * 100;
        document.querySelector('.progress-fill').style.width = progressPercent + '%';

        // Atualizar botões de navegação
        document.getElementById('prev-question').disabled = this.currentQuestion === 0;
        
        const nextButton = document.getElementById('next-question');
        if (this.currentQuestion === this.questions.length - 1) {
            nextButton.textContent = 'Finalizar';
            nextButton.innerHTML = '<i class="fas fa-check"></i> Finalizar';
        } else {
            nextButton.textContent = 'Próxima';
            nextButton.innerHTML = 'Próxima <i class="fas fa-arrow-right"></i>';
        }
    }

    // Selecionar opção
    selectOption(option) {
        this.answers[this.currentQuestion] = option;
        
        // Atualizar visual
        document.querySelectorAll('.option').forEach(opt => {
            opt.classList.remove('selected');
        });
        document.querySelector(`[data-option="${option}"]`).classList.add('selected');
    }

    // Próxima questão
    nextQuestion() {
        if (this.currentQuestion < this.questions.length - 1) {
            this.currentQuestion++;
            this.updateQuestion();
        } else {
            this.finishTest();
        }
    }

    // Questão anterior
    previousQuestion() {
        if (this.currentQuestion > 0) {
            this.currentQuestion--;
            this.updateQuestion();
        }
    }

    // Finalizar teste
    finishTest() {
        this.stopTimer();
        this.calculateResults();
        this.showResults();
    }

    // Iniciar timer
    startTimer() {
        this.timer = setInterval(() => {
            const now = new Date();
            const elapsed = now - this.startTime;
            const minutes = Math.floor(elapsed / 60000);
            const seconds = Math.floor((elapsed % 60000) / 1000);
            document.getElementById('timer').textContent = 
                `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        }, 1000);
    }

    // Parar timer
    stopTimer() {
        if (this.timer) {
            clearInterval(this.timer);
            this.timer = null;
        }
    }

    // Calcular resultados
    calculateResults() {
        let correct = 0;
        let answered = 0;

        this.answers.forEach((answer, index) => {
            if (answer !== null) {
                answered++;
                if (answer === this.questions[index].correct) {
                    correct++;
                }
            }
        });

        const score = Math.round((correct / this.questions.length) * 100);
        const timeElapsed = new Date() - this.startTime;
        const minutes = Math.floor(timeElapsed / 60000);
        const seconds = Math.floor((timeElapsed % 60000) / 1000);

        this.results = {
            correct,
            wrong: this.questions.length - correct,
            score,
            timeElapsed: `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`,
            answered,
            total: this.questions.length
        };
    }

    // Mostrar resultados
    showResults() {
        this.showScreen('results-screen');
        
        document.getElementById('correct-answers').textContent = this.results.correct;
        document.getElementById('wrong-answers').textContent = this.results.wrong;
        document.getElementById('score').textContent = this.results.score + '%';
        document.getElementById('time-taken').textContent = this.results.timeElapsed;

        // Avaliação de aptidão
        const level = this.getAptitudeLevel(this.results.score);
        document.getElementById('level-title').textContent = level.title;
        document.getElementById('level-description').textContent = level.description;

        // Recomendação de curso
        const recommendation = this.getCourseRecommendation(this.results.score, this.selectedCourse);
        document.getElementById('recommended-course').textContent = recommendation.course;
        document.getElementById('recommendation-reason').textContent = recommendation.reason;
    }

    // Obter nível de aptidão
    getAptitudeLevel(score) {
        if (score >= 90) {
            return {
                title: "Excelente",
                description: "Você demonstra excelente conhecimento na área! Continue desenvolvendo suas habilidades."
            };
        } else if (score >= 75) {
            return {
                title: "Muito Bom",
                description: "Você tem uma base sólida. Com prática, pode se tornar excelente!"
            };
        } else if (score >= 60) {
            return {
                title: "Bom",
                description: "Você tem potencial! Recomendamos continuar estudando e praticando."
            };
        } else if (score >= 40) {
            return {
                title: "Básico",
                description: "Você tem conhecimentos básicos. Nossos cursos podem ajudar muito!"
            };
        } else {
            return {
                title: "Iniciante",
                description: "Perfeito para começar! Nossos cursos são ideais para você."
            };
        }
    }

    // Obter recomendação de curso
    getCourseRecommendation(score, courseType) {
        if (courseType === 'programacao') {
            if (score >= 75) {
                return {
                    course: "Programação Avançada",
                    reason: "Com sua base sólida, você está pronto para desafios mais complexos!"
                };
            } else {
                return {
                    course: "Programação Básica",
                    reason: "Ideal para fortalecer seus fundamentos e desenvolver suas habilidades."
                };
            }
        } else if (courseType === 'eletronica') {
            if (score >= 75) {
                return {
                    course: "Eletrônica Avançada",
                    reason: "Seu conhecimento permite avançar para projetos mais complexos!"
                };
            } else {
                return {
                    course: "Eletrônica Básica",
                    reason: "Perfeito para construir uma base sólida em eletrônica."
                };
            }
        } else {
            return {
                course: "Projeto Criança na Computação",
                reason: "Nosso programa é ideal para desenvolver suas habilidades tecnológicas."
            };
        }
    }

    // Resetar teste
    resetTest() {
        this.showScreen('welcome-screen');
        this.selectedCourse = null;
        document.getElementById('start-test').disabled = true;
        document.querySelectorAll('.course-option').forEach(option => {
            option.classList.remove('selected');
        });
    }
}

// Inicializar sistema quando a página carregar
document.addEventListener('DOMContentLoaded', () => {
    new TestSystem();
}); 