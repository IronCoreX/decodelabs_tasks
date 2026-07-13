// 1. Animated Counters Logic
const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {
    // Grabs the number from the data-target attribute in HTML
    const target = +counter.dataset.target; 
    let count = 0;

    const updateCounter = () => {
        // Defines the speed of the counting animation
        const increment = target / 50; 

        if (count < target) {
            count += increment;
            counter.innerText = Math.ceil(count);
            // Calls the function recursively until target is reached
            requestAnimationFrame(updateCounter); 
        } else {
            // Ensures it stops exactly on the target number
            counter.innerText = target; 
        }
    };

    updateCounter();
});

// 2. Dark Mode Toggle Logic
const toggleBtn = document.getElementById("themeToggle");

toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    
    // Updates the button text dynamically based on the current theme
    if (document.body.classList.contains("dark-mode")) {
        toggleBtn.innerText = "☀️ Light Mode";
    } else {
        toggleBtn.innerText = "🌙 Dark Mode";
    }
});