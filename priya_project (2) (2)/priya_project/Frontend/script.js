let SESSION_ID = null;

// Add AI Message
function addBotMessage(text) {
    const chatBody = document.getElementById("chat-body");

    const botRow = document.createElement("div");
    botRow.className = "message-row bot";

    botRow.innerHTML = `
    <div>
        <div class="message-bubble bot">${text}</div>
        <div class="message-meta">AI · just now</div>
    </div>
    `;

    chatBody.appendChild(botRow);
    chatBody.scrollTop = chatBody.scrollHeight;
}

// Add User Message
function addUserMessage(text) {

    const chatBody = document.getElementById("chat-body");

    const userRow = document.createElement("div");
    userRow.className = "message-row user";

    userRow.innerHTML = `
    <div>
        <div class="message-bubble user">${text}</div>
        <div class="message-meta">You · just now</div>
    </div>
    `;

    chatBody.appendChild(userRow);
    chatBody.scrollTop = chatBody.scrollHeight;
}


// Start Interview

async function startInterview() {

    try {

        const response = await fetch("http://localhost:3000/api/start-interview", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({

                role: "Frontend Developer",
                experience: "Fresher"

            })

        });

        const data = await response.json();

        SESSION_ID = data.sessionId;

        document.getElementById("chat-body").innerHTML = "";

        addBotMessage(data.question);

    }

    catch (err) {

        console.log(err);

        alert("Cannot connect to backend.");

    }

}


// Send Message

async function handleUserMessage(event) {

    event.preventDefault();

    const input = document.getElementById("messageInput");

    const text = input.value.trim();

    if (!text) return;

    addUserMessage(text);

    input.value = "";

    if (!SESSION_ID) {

        await startInterview();

    }

    try {

        const response = await fetch("http://localhost:3000/api/message", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({

                sessionId: SESSION_ID,

                userText: text

            })

        });

        const data = await response.json();

        addBotMessage(data.reply);

    }

    catch (err) {

        console.log(err);

        addBotMessage("Server Error");

    }

}


// Automatically start interview

window.onload = () => {

    startInterview();

};