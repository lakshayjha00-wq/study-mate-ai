const notesInput = document.getElementById("notesInput");

const summarizeBtn = document.getElementById("summarizeBtn");
const quizBtn = document.getElementById("quizBtn");

const summaryResult = document.getElementById("summaryResult");
const quizResult = document.getElementById("quizResult");


//  SUMMARY 

summarizeBtn.addEventListener("click", function () {

    const notes = notesInput.value.trim();

    if (notes === "") {
        summaryResult.innerHTML = `
            <div class="empty-state">
                <div>⚠️</div>
                <p>Please paste your study material first.</p>
            </div>
        `;

        return;
    }


    // Temporary frontend summary
    const words = notes.split(/\s+/);

    const shortSummary = words.slice(0, 40).join(" ");

    summaryResult.innerHTML = `
        <div class="summary-output">

            <h3>📌 Quick Summary</h3>

            <p>
                ${shortSummary}
                ${words.length > 40 ? "..." : ""}
            </p>

            <div class="summary-note">
                ✨ This is a frontend demo.
                Real AI summarization will be connected later.
            </div>

        </div>
    `;

});


//  QUIZ

quizBtn.addEventListener("click", function () {

    const notes = notesInput.value.trim();

    if (notes === "") {

        quizResult.innerHTML = `
            <div class="empty-state">
                <div>⚠️</div>
                <p>Please paste your study material first.</p>
            </div>
        `;

        return;
    }


    // Temporary demo quiz

    quizResult.innerHTML = `

        <div class="quiz-question">

            <h3>Question 1</h3>

            <p>
                What is the main topic discussed in your notes?
            </p>

            <button>Option A</button>
            <button>Option B</button>
            <button>Option C</button>
            <button>Option D</button>

        </div>


        <div class="quiz-question">

            <h3>Question 2</h3>

            <p>
                Which concept from your notes would you like
                to understand better?
            </p>

            <button>Concept A</button>
            <button>Concept B</button>
            <button>Concept C</button>
            <button>Concept D</button>

        </div>

    `;

});