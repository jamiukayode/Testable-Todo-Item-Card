document.addEventListener('DOMContentLoaded', () => {
    const card = document.querySelector('[data-testid="test-todo-card"]');
    const checkbox = document.querySelector('[data-testid="test-todo-complete-toggle"]');
    const statusLabel = document.querySelector('[data-testid="test-todo-status"]');
    const dateDisplay = document.getElementById('due-date-display');
    const timeHint = document.getElementById('time-remaining-display');


    // Hard-coded target date (e.g., 3 days from now)
    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() + 3);
    dueDate.setHours(18, 0, 0, 0);

    // Initial Date Format
    dateDisplay.textContent = `Due ${dueDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}`;
    dateDisplay.setAttribute('datetime', dueDate.toISOString());

    function updateTimeRemaining() {
        const now = new Date();
        const diff = dueDate - now;
        const hours = Math.floor(diff / (1000 * 60 * 60));
        const days = Math.floor(hours / 24);

        let text = "";
        if (diff <= 0) {
            text = "Due now!";
        } else if (days === 0) {
            text = hours < 1 ? "Due soon" : "Due tomorrow";
        } else {
            text = `Due in ${days} days`;
        }

        timeHint.textContent = text;
    }

    // Handle Checkbox Toggle
    checkbox.addEventListener('change', (e) => {
        if (e.target.checked) {
            card.classList.add('is-done');
            statusLabel.textContent = "Done";
        } else {
            card.classList.remove('is-done');
            statusLabel.textContent = "Pending";
        }
    });

    // Run immediately and then every 60 seconds
    updateTimeRemaining();
    setInterval(updateTimeRemaining, 60000);
});