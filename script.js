$(function () {
            const words = {
                easy: [
                    { english: "sun", ukrainian: ["сонце"] },
                    { english: "house", ukrainian: ["будинок", "дім"] },
                    { english: "cat", ukrainian: ["кіт", "котик"] },
                    { english: "dog", ukrainian: ["собака", "пес"] },
                    { english: "book", ukrainian: ["книга"] },
                    { english: "apple", ukrainian: ["яблуко"] },
                    { english: "water", ukrainian: ["вода"] },
                    { english: "school", ukrainian: ["школа"] },
                    { english: "friend", ukrainian: ["друг", "приятель"] },
                    { english: "milk", ukrainian: ["молоко"] },
                    { english: "bread", ukrainian: ["хліб"] },
                    { english: "family", ukrainian: ["родина", "сім'я", "сімя"] }
                ],
                medium: [
                    { english: "weather", ukrainian: ["погода"] },
                    { english: "journey", ukrainian: ["подорож"] },
                    { english: "library", ukrainian: ["бібліотека"] },
                    { english: "bridge", ukrainian: ["міст"] },
                    { english: "garden", ukrainian: ["сад", "город"] },
                    { english: "mountain", ukrainian: ["гора"] },
                    { english: "language", ukrainian: ["мова", "мову"] },
                    { english: "experience", ukrainian: ["досвід"] },
                    { english: "conversation", ukrainian: ["розмова", "розмову"] },
                    { english: "environment", ukrainian: ["довкілля", "навколишнє середовище"] },
                    { english: "patient", ukrainian: ["терплячий", "пацієнт"] },
                    { english: "decision", ukrainian: ["рішення"] }
                ],
                hard: [
                    { english: "resilience", ukrainian: ["стійкість", "витривалість"] },
                    { english: "accomplishment", ukrainian: ["досягнення"] },
                    { english: "consciousness", ukrainian: ["свідомість"] },
                    { english: "sophisticated", ukrainian: ["вишуканий", "складний"] },
                    { english: "inevitable", ukrainian: ["неминучий"] },
                    { english: "perseverance", ukrainian: ["наполегливість"] },
                    { english: "unprecedented", ukrainian: ["безпрецедентний"] },
                    { english: "substantial", ukrainian: ["суттєвий", "значний"] },
                    { english: "misconception", ukrainian: ["хибне уявлення", "неправильне уявлення"] },
                    { english: "vulnerability", ukrainian: ["уразливість"] },
                    { english: "ambiguity", ukrainian: ["неоднозначність"] },
                    { english: "meticulous", ukrainian: ["ретельний", "педантичний"] }
                ]
            };
            let currentLevel = "easy";
            let quizWords = [];
            let currentIndex = 0;
            let correctCount = 0;
            let wrongCount = 0;
            let answered = false;
            function shuffle(array) {
                return [...array].sort(() => Math.random() - 0.5);
            }
            function normalize(text) {
                return text.trim().toLowerCase()
                    .replace(/[’']/g, "'")
                    .replace(/\s+/g, " ");
            }
            function startQuiz(level) {
                currentLevel = level;
                quizWords = shuffle(words[level]).slice(0, 10);
                currentIndex = 0;
                correctCount = 0;
                wrongCount = 0;
                answered = false;
                $("#correctCount").text(correctCount);
                $("#wrongCount").text(wrongCount);
                $("#resultModal").removeClass("open");
                showWord();
            }
            function showWord() {
                answered = false;
                const levelNames = {
                    easy: "Легкий",
                    medium: "Середній",
                    hard: "Важкий"
                };
                $("#wordText").text(quizWords[currentIndex].english);
                $("#stepText").text(`Крок ${currentIndex + 1} з ${quizWords.length}`);
                $("#levelText").text(`${levelNames[currentLevel]} рівень`);
                $("#progressBar").css("width", `${((currentIndex + 1) / quizWords.length) * 100}%`);
                $("#answerInput").val("").removeClass("invalid").trigger("blur");
                $("#message").text("").removeClass("success error");
                $("#wordCard").removeClass("correct wrong");
                $("#answerInput").trigger("focus");
            }
            function checkAnswer() {
                if (answered) {
                    nextWord();
                    return;
                }
                const answer = normalize($("#answerInput").val());
                if (!answer) {
                    $("#answerInput").addClass("invalid").trigger("focus");
                    $("#message").text("Введіть переклад перед перевіркою").removeClass("success").addClass("error");
                    return;
                }
                const correctAnswers = quizWords[currentIndex].ukrainian.map(normalize);
                answered = true;
                if (correctAnswers.includes(answer)) {
                    correctCount++;
                    $("#correctCount").text(correctCount);
                    $("#wordCard").addClass("correct");
                    $("#message").text("Правильно! Натисніть картку або кнопку для продовження").removeClass("error").addClass("success");
                } else {
                    wrongCount++;
                    $("#wrongCount").text(wrongCount);
                    $("#wordCard").addClass("wrong");
                    $("#message").text(`Неправильно. Правильна відповідь: ${quizWords[currentIndex].ukrainian[0]}`).removeClass("success").addClass("error");
                }
                $(".check-button").text(currentIndex === quizWords.length - 1 ? "Завершити" : "Далі");
            }
            function nextWord() {
                if (currentIndex < quizWords.length - 1) {
                    currentIndex++;
                    $(".check-button").text("Перевірити");
                    showWord();
                } else {
                    showResult();
                }
            }
            function showResult() {
                const percent = Math.round((correctCount / quizWords.length) * 100);
                let level;
                if (percent >= 90) {
                    level = "Високий рівень";
                } else if (percent >= 60) {
                    level = "Середній рівень";
                } else {
                    level = "Початковий рівень";
                }

                $("#modalText").html(
                    `Правильних відповідей: <span class="modal-result">${correctCount} з ${quizWords.length}</span><br>` +
                    `Рівень знань: <span class="modal-result">${level}</span>`
                );
                $("#resultModal").addClass("open");
            }
            $("#answerForm").on("submit", function (event) {
                event.preventDefault();
                checkAnswer();
            });
            $("#wordCard").on("click", function () {
                if (answered) {
                    nextWord();
                } else {
                    checkAnswer();
                }
            });
            $("#wordCard").on("keydown", function (event) {
                if (event.key === "Enter" || event.key === " ") {
                    event.prevent();
                    $(this).trigger("click");
                }
            });
            $("#answerInput").on("input", function () {
                $(this).removeClass("invalid");
            });
            $(".difficulty button").on("click", function () {
                $(".difficulty button").removeClass("active");
                $(this).addClass("active");
                startQuiz($(this).data("level"));
            });
            $("#restartButton").on("click", function () {
                startQuiz(currentLevel);
            });
            $(document).on("keydown", function (event) {
                if (event.key === "Escape") {
                    $("#resultModal").removeClass("open");
                }
            });
            startQuiz("easy");
        });
