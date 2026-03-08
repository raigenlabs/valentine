document.addEventListener("DOMContentLoaded", function() {
    function showmessage() {
        let messageBox = document.querySelector(".card");
        
        // Replace the message and remove buttons
        messageBox.innerHTML = `
        <div class="newpage">
            <h2 class='newmsg'>You make me the happiest person!!<br></h2>
           
            <h2>I have something for you!!!</h2>
           
            <button class="ofcourse" id="openLink">Of Course!</button>
             <h3>😊❤️</h3>
            
        </div>
        `;
        document.getElementById("openLink").addEventListener("click", function() {
            window.open("flower.html","_self");
        });

        // Add fade-in animation
        messageBox.classList.add("fade-in");
      
    }

    function moveNoButton(button) {
        let container = document.querySelector(".card"); // Restrict movement inside the card
        let maxX = container.clientWidth - button.clientWidth;
        let maxY = container.clientHeight - button.clientHeight;

        let x = Math.random() * maxX;
        let y = Math.random() * maxY;

        button.style.position = "absolute"; // Ensure position is absolute
        button.style.left = `${x}px`;
        button.style.top = `${y}px`;
    }

    // Make functions globally accessible
    window.showmessage = showmessage;
    window.moveNoButton = moveNoButton;
});
