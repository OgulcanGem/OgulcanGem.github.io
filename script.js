async function sendMessage() {
    const input = document.getElementById("userInput").value;

    const responseDiv = document.getElementById("response");
    responseDiv.innerHTML = "Düşünüyor...";

    const res = await fetch("http://localhost:3000/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: input })
    });

    const data = await res.json();
    responseDiv.innerHTML = "<b>AI:</b> " + data.reply;
}
