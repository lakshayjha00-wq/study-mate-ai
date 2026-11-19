const input = document.querySelector(".chat-input input");
const sendBtn = document.querySelector(".send-btn");
const chatMessages = document.querySelector(".chat-messages");
const suggestionButtons = document.querySelectorAll(".suggestions button");


// Send Message Function
function sendMessage() {

    const message = input.value.trim();

    // Empty message nahi bhejna
    if (message === "") {
        return;
    }

    // User message create karna
    const userMessage = document.createElement("div");

    userMessage.classList.add("message", "user-message");

    userMessage.innerHTML = `
        <div class="message-content">
            <p>${message}</p>
        </div>

        <div class="avatar">👩‍🎓</div>
    `;

    chatMessages.appendChild(userMessage);

    // Input clear
    input.value = "";

    // AI response
    setTimeout(() => {

        const aiMessage = document.createElement("div");

        aiMessage.classList.add("message", "ai-message");

        aiMessage.innerHTML = `
            <div class="avatar">🤖</div>

            <div class="message-content">
                <p>
                    That's a great question! 🤓
                    I'm still being connected to my AI brain.
                    Soon I'll be able to give you a proper answer!
                </p>
            </div>
        `;

        chatMessages.appendChild(aiMessage);

        // Automatically scroll down
        chatMessages.scrollTop = chatMessages.scrollHeight;

    }, 700);
}


// Send button click
sendBtn.addEventListener("click", sendMessage);


// Enter key se message send
input.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        sendMessage();
    }

});


// Suggested Questions
suggestionButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        input.value = button.textContent;

        input.focus();

    });

});