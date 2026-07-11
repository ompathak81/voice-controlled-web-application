var recognition = new webkitSpeechRecognition();
recognition.lang = "en-US"; // Hindi chahiye toh "hi-IN"

function startListening() {
    recognition.start();
}

recognition.onresult = function(event) {
    var voiceText = event.results[0][0].transcript.toLowerCase();
    document.getElementById("result").innerHTML = "You said: " + voiceText;

    if (voiceText.includes("open home page") || voiceText.includes("home")) {
        window.location.href = "index.html";
    }
    if (voiceText.includes("open feedback") || voiceText.includes("open feedback")) {
        window.location.href = "#feedback";
    }
    if (voiceText.includes("open product") || voiceText.includes("open product")) {
        window.location.href = "#products";
    }
    if (voiceText.includes("open login") || voiceText.includes("open login")) {
        window.location.href = "#login";
    }
    if (voiceText.includes("open about") || voiceText.includes("open about")) {
        window.location.href = "#about";
    }
};
// WhatsApp Order System
        function orderNow(product) {
            const phone = "91XXXXXXXXXX"; // Yahan apna WhatsApp number daalna
            const msg = `Hello! Mujhe ${product} order karna hai.`;
            window.open(`https://wa.me/${phone}?text=${encodeURIComponent(msg)}`, "_blank");
        }

        // Contact Form
        function sendMessage(e) {
            e.preventDefault();
            document.getElementById("response").innerText = "Message Sent Successfully ✔️";
        }

        // Login
        function loginUser(e) {
            e.preventDefault();
            const u = document.getElementById("user").value;
            const p = document.getElementById("pass").value;

            if (u === "admin" && p === "1234") {
                document.getElementById("loginResponse").style.color = "green";
                document.getElementById("loginResponse").innerText = "Login Successful ✔️";
            } else {
                document.getElementById("loginResponse").style.color = "red";
                document.getElementById("loginResponse").innerText = "Wrong Username or Password ❗";
            }
        }

        // Feedback System
        function submitFeedback(e) {
            e.preventDefault();
            document.getElementById("feedbackResponse").innerText = "Thank you for your feedback ✔️";
        }
