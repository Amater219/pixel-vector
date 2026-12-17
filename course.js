document.querySelectorAll(".quiz-form").forEach((form) => {
    form.addEventListener("submit", (event) => {
        event.preventDefault();

        const questions = [...form.querySelectorAll(".quiz-question")];
        let score = 0;

        questions.forEach((question) => {
            const selected = question.querySelector("input:checked");
            const correct = selected?.value === question.dataset.answer;
            const feedback = question.querySelector(".question-feedback");

            question.classList.toggle("is-correct", correct);
            question.classList.toggle("is-incorrect", !correct);
            feedback.textContent = `${correct ? "Correct." : "Not quite."} ${question.dataset.explanation}`;

            if (correct) score += 1;
        });

        const result = form.querySelector(".quiz-result");
        result.textContent = `Your score: ${score} out of ${questions.length}. ${score === questions.length ? "Excellent work!" : "Review the notes and try again."}`;
    });
});
