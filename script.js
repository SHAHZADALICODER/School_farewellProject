document.addEventListener('DOMContentLoaded', () => {
    const envelope = document.getElementById('envelope');
    const overlay = document.getElementById('overlay');
    const closeBtn = document.getElementById('closeBtn');
    
    // Dialog Elements
    const openNameModalBtn = document.getElementById('openNameModalBtn');
    const inputDialog = document.getElementById('inputDialog');
    const studentNameInput = document.getElementById('studentNameInput');
    const cancelInputBtn = document.getElementById('cancelInputBtn');
    const generateBtn = document.getElementById('generateBtn');
    
    // Ticket Elements
    const guestNameDisplay = document.getElementById('guestNameDisplay');
    const ticketCard = document.getElementById('ticketCard');

    // 1. OPEN ENVELOPE
    envelope.addEventListener('click', () => {
        envelope.classList.add('open');
        setTimeout(() => {
            overlay.classList.add('active');
        }, 600);
    });

    // 2. CLOSE TICKET
    closeBtn.addEventListener('click', () => {
        overlay.classList.remove('active');
        setTimeout(() => {
            envelope.classList.remove('open');
        }, 500);
    });

    // 3. CLICK DOWNLOAD -> OPEN NAME DIALOG
    openNameModalBtn.addEventListener('click', () => {
        inputDialog.classList.add('active');
        studentNameInput.focus();
    });

    // 4. CANCEL DIALOG
    cancelInputBtn.addEventListener('click', () => {
        inputDialog.classList.remove('active');
    });

    // 5. GENERATE & DOWNLOAD
    generateBtn.addEventListener('click', () => {
        const name = studentNameInput.value.trim();
        
        if (name === "") {
            alert("Please enter your name | कृपया अपना नाम दर्ज करें");
            return;
        }

        // Update the ticket UI with the name
        guestNameDisplay.textContent = name;
        guestNameDisplay.style.color = "#ffd700"; // Ensure gold color
        
        // Hide dialog
        inputDialog.classList.remove('active');

        // Hide buttons temporarily for screenshot
        closeBtn.style.display = 'none';
        openNameModalBtn.style.display = 'none';

        // Use html2canvas to take screenshot
        // We wait 100ms to ensure the UI has updated
        setTimeout(() => {
            html2canvas(ticketCard, {
                backgroundColor: null, // Transparent
                scale: 2 // High resolution
            }).then(canvas => {
                // Trigger Download
                const link = document.createElement('a');
                link.download = `Farewell_Ticket_${name}.png`;
                link.href = canvas.toDataURL('image/png');
                link.click();

                // Restore buttons
                closeBtn.style.display = 'block';
                openNameModalBtn.style.display = 'block';
                openNameModalBtn.textContent = "Ticket Downloaded! ✅";
            }).catch(err => {
                console.error("Error creating ticket:", err);
                alert("Could not generate ticket. Try again.");
                closeBtn.style.display = 'block';
                openNameModalBtn.style.display = 'block';
            });
        }, 200);
    });
});