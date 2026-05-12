// Wait for the DOM to load
document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Pricing Toggle Logic
    const billingToggle = document.getElementById('billing-toggle');
    const priceAmounts = document.querySelectorAll('.pricing-card .amount');
    const periods = document.querySelectorAll('.pricing-card .period');

    // Default Monthly Prices
    const monthlyPrices = [29, 59, 99];
    // Yearly Prices (with ~20% discount)
    const yearlyPrices = [23, 47, 79];

    if (billingToggle) {
        billingToggle.addEventListener('change', () => {
            priceAmounts.forEach((amount, index) => {
                if (billingToggle.checked) {
                    // Switch to Yearly
                    amount.textContent = `$${yearlyPrices[index]}`;
                    periods[index].textContent = '/year';
                } else {
                    // Switch to Monthly
                    amount.textContent = `$${monthlyPrices[index]}`;
                    periods[index].textContent = '/month';
                }
            });
        });
    }

    // 2. Smooth Scrolling for Navigation Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80, // Navbar height offset
                    behavior: 'smooth'
                });
            }
        });
    });

    // 3. Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
        } else {
            navbar.style.background = 'white';
            navbar.style.boxShadow = 'none';
        }
    });

    // 4. Simple Form Alert (Newsletter)
    const subscribeForm = document.querySelector('.subscribe-form');
    if (subscribeForm) {
        subscribeForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = subscribeForm.querySelector('input').value;
            alert(`Shukriya! ${email} ko hamari list mein add kar diya gaya hai.`);
            subscribeForm.reset();
        });
    }
});


// BMI Calculator Logic
const calcBtn = document.getElementById('calculate-bmi');

if (calcBtn) {
    calcBtn.addEventListener('click', () => {
        const weight = parseFloat(document.getElementById('bmi-weight').value);
        const height = parseFloat(document.getElementById('bmi-height').value) / 100; // cm to meters
        const resultDiv = document.getElementById('bmi-result');
        const bmiValueSpan = document.getElementById('bmi-value');
        const bmiStatusP = document.getElementById('bmi-status');

        if (weight > 0 && height > 0) {
            const bmi = (weight / (height * height)).toFixed(1);
            bmiValueSpan.textContent = bmi;
            resultDiv.style.display = 'block';

            // Check Status
            if (bmi < 18.5) {
                bmiStatusP.textContent = "Aap Underweight hain. Thora sehat mand khayein!";
                bmiStatusP.style.color = "#f59e0b";
            } else if (bmi >= 18.5 && bmi <= 24.9) {
                bmiStatusP.textContent = "Mubarak ho! Aapka wazan bilkul normal hai.";
                bmiStatusP.style.color = "#10b981";
            } else if (bmi >= 25 && bmi <= 29.9) {
                bmiStatusP.textContent = "Aap Overweight hain. Cardio start karein!";
                bmiStatusP.style.color = "#f59e0b";
            } else {
                bmiStatusP.textContent = "Warning: Aap Obese category mein hain. Workout zaroori hai!";
                bmiStatusP.style.color = "#ef4444";
            }
        } else {
            alert("Please enter valid weight and height!");
        }
    });
}



document.getElementById('get-diet-btn').addEventListener('click', function() {
    const goal = document.getElementById('diet-goal').value;
    const bmi = document.getElementById('bmi-value').textContent; // BMI calculator se value lega
    const resultDiv = document.getElementById('diet-result');
    const planTitle = document.getElementById('plan-title');
    const planDetails = document.getElementById('plan-details');

    if (bmi === "--") {
        alert("Pehle apna BMI calculate karein taake hum behtar plan de sakein!");
        return;
    }

    resultDiv.style.display = 'block';
    
    let dietHTML = "";

    if (goal === "lose") {
        planTitle.textContent = "🔥 Weight Loss Plan";
        dietHTML = `
            <ul>
                <li><strong>Nashta:</strong> 2 Anday (Boiled) + Ek Cup Green Tea.</li>
                <li><strong>Lunch:</strong> Grilled Chicken ya Daal ke saath Salad (No Roti/Rice).</li>
                <li><strong>Dinner:</strong> Ubli hui Sabziyaan aur thora sa dahi.</li>
                <li><strong>Pro Tip:</strong> Din mein 3-4 litre pani lazmi piyein.</li>
            </ul>`;
    } else if (goal === "gain") {
        planTitle.textContent = "💪 Muscle Building Plan";
        dietHTML = `
            <ul>
                <li><strong>Nashta:</strong> Oatmeal (Daliya) + 1 Kela + 5 Badam.</li>
                <li><strong>Lunch:</strong> Chicken Breast/Beef + 1 Plate Chawal + Salad.</li>
                <li><strong>Dinner:</strong> 2 Roti + Mix Daal ya Paneer + Glass Doodh.</li>
                <li><strong>Pro Tip:</strong> Har meal mein Protein ka hona zaroori hai.</li>
            </ul>`;
    } else {
        planTitle.textContent = "⚖️ Maintenance Plan";
        dietHTML = `
            <ul>
                <li><strong>Nashta:</strong> Brown Bread Toast + 1 Anda + Phal.</li>
                <li><strong>Lunch:</strong> Normal Ghar ka khana (Kam tail mein).</li>
                <li><strong>Dinner:</strong> Halki Roti aur Sabzi.</li>
                <li><strong>Pro Tip:</strong> Junk food aur sugary drinks se parhez karein.</li>
            </ul>`;
    }

    planDetails.innerHTML = dietHTML;
    
    // Smooth scroll to result
    resultDiv.scrollIntoView({ behavior: 'smooth' });
});




// --- Mazeed Advanced Features ---

// 1. Back to Top Button Logic
const backToTopBtn = document.createElement('button');
backToTopBtn.innerHTML = '↑';
backToTopBtn.setAttribute('id', 'backToTop');
document.body.appendChild(backToTopBtn);

window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
        backToTopBtn.style.display = "block";
    } else {
        backToTopBtn.style.display = "none";
    }
});

backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// 2. Animate On Scroll (Simple Logic)
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('reveal-active');
        }
    });
}, observerOptions);

// Sections ko observe karna
document.querySelectorAll('section').forEach(section => {
    section.classList.add('reveal');
    observer.observe(section);
});

// 3. Simple Testimonial Auto-Switcher (Optional)
// Agar aapke paas testimonials ka section hai toh ye usay slide karega
let currentReview = 0;
const reviews = document.querySelectorAll('.testimonial-card');

function showNextReview() {
    if(reviews.length > 0) {
        reviews[currentReview].style.display = 'none';
        currentReview = (currentReview + 1) % reviews.length;
        reviews[currentReview].style.display = 'block';
    }
}
// Har 5 second baad review change hoga
// setInterval(showNextReview, 5000);




 // Modal Elements
const modal = document.getElementById("joinModal");
const joinBtn = document.querySelector(".join-btn"); // Aapka 'Join Now' button
const closeBtn = document.querySelector(".close-modal");

// 1. Modal Kholne ke liye
joinBtn.onclick = function() {
    modal.style.display = "block";
}

// 2. Modal Band karne ke liye (X par click)
closeBtn.onclick = function() {
    modal.style.display = "none";
}

// 3. Modal Band karne ke liye (Bahir click karne par)
window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = "none";
    }
}

// 4. Form Submit hone ka message
document.getElementById('join-form').onsubmit = function(e) {
    // Agar Formspree use kar rahe hain toh 'e.preventDefault()' tab hatayein jab test ho jaye
    alert("Shukriya! Aapka data store kar liya gaya hai.");
}


