const studentData = [
  { id: "2401010184", name: "Harshita Joshi", status: "PASS" },
  { id: "2401010466", name: "Suryansh Chattree", status: "PASS" },
  { id: "2401010372", name: "Ranajeet Roy", status: "PASS" },
  { id: "2401020111", name: "Soumya Tiwari", status: "PASS" },
  { id: "2401010202", name: "JIVIT RANA", status: "PASS" },
  { id: "2401010482", name: "Udit jain", status: "PASS" },
  { id: "2401010511", name: "Yash Agarwal", status: "PASS" },
  { id: "2401010505", name: "Vipul sharma", status: "PASS" },
  { id: "2401010333", name: "Pranav Singh", status: "PASS" },
  { id: "2401010231", name: "Sathvik Koriginja", status: "PASS" },
  { id: "2401010264", name: "Mansi Agarwal", status: "PASS" },
  { id: "2401020039", name: "Nachiket Amlekar", status: "PASS" },
  { id: "2401020009", name: "Anurag Kumar Tiwari", status: "PASS" },
  { id: "2401010061", name: "Aman kumar", status: "PASS" },
  { id: "2401010109", name: "ASHUTOSH SINGH", status: "PASS" },
  { id: "2501010194", name: "Ishan Chetwani", status: "PASS" },
  { id: "2401010169", name: "Gaurav Meena", status: "PASS" },
  { id: "2401020069", name: "Shreyash Golhani", status: "PASS" },
  { id: "2501010144", name: "Dhruv Kumar Sinha", status: "PASS" },
  { id: "2501010218", name: "Ketan Agarwal", status: "PASS" },
  { id: "2401010373", name: "Ranvendra Pratap Singh", status: "PASS" },
  { id: "2501010681", name: "Aaryan Barthwal", status: "PASS" },
  { id: "2501010081", name: "Arnav Goyal", status: "PASS" },
  { id: "2501010239", name: "Kushagra Kaushik", status: "PASS" },
  { id: "2401010431", name: "Satyam Swarnakar", status: "PASS" },
  { id: "2501010580", name: "Prince Goswami", status: "PASS" },
  { id: "2501010283", name: "MUDIT AGRAWAL", status: "PASS" },
  { id: "2501010237", name: "Kunal", status: "PASS" },
  { id: "2501010398", name: "Saksham paliwal", status: "FAIL" },
  { id: "2401010344", name: "Anusha Prathapani", status: "FAIL" },
  { id: "2501010245", name: "Lakshay .", status: "FAIL" },
  { id: "2501010720", name: "Keshav Goel", status: "FAIL" },
  { id: "2401010139", name: "Daksh Yadav", status: "FAIL" },
  { id: "2501010560", name: "Debanshika Das", status: "FAIL" },
  { id: "2401010394", name: "Rudra Pratap Singh Choudhary", status: "FAIL" },
  { id: "2401010077", name: "Ansh", status: "FAIL" },
  { id: "2501010584", name: "Akshat Tripathi", status: "FAIL" },
  { id: "2501010627", name: "Preet Kalra", status: "FAIL" },
  { id: "2501010677", name: "Shlok garg", status: "FAIL" },
  { id: "2401010167", name: "GARGI SRIVASTAVA", status: "FAIL" },
  { id: "2501010291", name: "NAITIK", status: "FAIL" },
  { id: "2501010201", name: "Noor", status: "FAIL" },
  { id: "2501010061", name: "Ankit Kumar", status: "FAIL" },
  { id: "2401010281", name: "Mohammed Yaseen", status: "FAIL" },
  { id: "2401010015", name: "Abhijeet Kumar", status: "FAIL" },
  { id: "2401020032", name: "Kumar Sanu", status: "FAIL" },
  { id: "2501010012", name: "ABHIJEET RAJ SINGH", status: "FAIL" },
  { id: "2501010374", name: "Resmanth Kumar Beesetti", status: "FAIL" },
  { id: "2501010591", name: "Shaurya Pratap Singh", status: "FAIL" },
  { id: "2501010298", name: "Navneet Kumar", status: "FAIL" },
  { id: "2501010435", name: "Shourya Singh", status: "FAIL" },
  { id: "2501010240", name: "Kushagra Sharma", status: "FAIL" },
  { id: "2501010469", name: "Swastik Mishra", status: "FAIL" },
  { id: "2501010352", name: "Prince Dubey", status: "FAIL" },
  { id: "2501010029", name: "Aditya Srivastava", status: "FAIL" },
  { id: "2501010475", name: "Tanmay Dave", status: "FAIL" },
  { id: "2501010358", name: "Priyanshu Sharma", status: "FAIL" },
];
document.addEventListener("DOMContentLoaded", () => {
  const hamburger = document.querySelector(".hamburger");
  const navMenu = document.querySelector(".nav-links");
  const nav = document.querySelector("nav");
  if (hamburger && navMenu && nav) {
    hamburger.addEventListener("click", () => {
      hamburger.classList.toggle("active");
      navMenu.classList.toggle("active");
      nav.classList.toggle("menu-open");
    });
    document.querySelectorAll(".nav-links a").forEach((n) =>
      n.addEventListener("click", () => {
        hamburger.classList.remove("active");
        navMenu.classList.remove("active");
        nav.classList.remove("menu-open");
      }),
    );
  }
  const searchBtn = document.getElementById("search-btn");
  const searchInput = document.getElementById("search-input");
  const resultContainer = document.getElementById("result-container");
  if (searchBtn) {
    searchBtn.addEventListener("click", handleSearch);
    searchInput.addEventListener("keypress", (e) => {
      if (e.key === "Enter") handleSearch();
    });
  }
  async function handleSearch() {
    const query = searchInput.value.trim();
    if (!query) {
      showSimpleMessage("Please enter a valid Enrollment Number.", "neutral");
      return;
    }
    const loader = document.getElementById("loader-container");
    const resultBox = document.getElementById("result-container");
    resultBox.innerHTML = "";
    loader.style.display = "block";
    resultBox.style.display = "none";
    searchBtn.disabled = true;
    searchBtn.textContent = "SEARCHING...";
    await new Promise((r) => setTimeout(r, 2000));
    loader.style.display = "none";
    resultBox.style.display = "block";
    searchBtn.disabled = false;
    searchBtn.textContent = "Search";
    const student = studentData.find((s) => s.id === query);
    if (student) {
      displayResult(student);
    } else {
      show404Error();
    }
  }
  function displayResult(student) {
    let message = "";
    let statusClass = "";
    let iconHTML = "";
    let containerClass = "result-details";
    if (student.status === "PASS") {
      message = "CONGRATULATIONS! QUALIFIED.";
      statusClass = "status-pass";
      iconHTML = `<div style="font-size: 1.5rem; color: #4ade80; text-shadow: 0 0 10px #4ade80; letter-spacing: 2px;">ACCESS GRANTED</div>`;
      triggerConfetti();
    } else {
      message = "SYSTEM ALERT: NOT QUALIFIED.";
      statusClass = "status-fail";
      iconHTML = `<div style="font-size: 1.5rem; color: #f87171; text-shadow: 0 0 10px #f87171; animation: glitch-skew 0.3s infinite; letter-spacing: 2px;">ACCESS DENIED</div>`;
      containerClass += " fail-card shake-effect";
    }
    resultContainer.innerHTML = `
            <div class="${containerClass}" style="animation: fadeIn 0.5s ease-out; text-align: center;">
                <div style="margin-bottom: 0.5rem; font-family: 'Space Grotesk', monospace; font-weight: 700;">${iconHTML}</div>
                <h3 style="margin-bottom: 1rem; font-size: 1.5rem; color: white;">${student.name}</h3>
                <div class="result-row" style="justify-content: center; font-size: 1.2rem; margin: 1.5rem 0;">
                    <span class="value ${statusClass}" style="font-family: 'Press Start 2P', cursive; font-size: 0.8rem; line-height: 1.5;">${message}</span>
                </div>
                <div class="result-row" style="justify-content: center; margin-top: 2rem; color: var(--text-secondary); font-size: 0.9rem; border-top: 1px solid rgba(255,255,255,0.1); padding-top: 1rem;">
                    ID: ${student.id}
                </div>
            </div>
        `;
  }
  function show404Error() {
    resultContainer.innerHTML = `
            <div class="result-details warning-card" style="animation: fadeIn 0.5s ease-out; text-align: center;">
                <h2 class="error-404-glitch" style="margin-bottom: 0.5rem; font-size: 2.4rem;" data-text="404 NOT FOUND">404 NOT FOUND</h2>
                <h3 style="margin-bottom: 1rem; font-size: 1rem; color: #fbbf24; font-family: 'Space Grotesk', monospace; letter-spacing: 1px;">DATABASE ERROR</h3>
                <p style="color: var(--text-secondary); margin-bottom: 1rem;">ENROLLMENT ID DOES NOT EXIST.</p>
                <div style="width: 100%; height: 2px; background: #fbbf24; margin: 1rem 0; box-shadow: 0 0 10px #fbbf24;"></div>
                <p style="font-size: 0.8rem; opacity: 0.7;">RE-VERIFY CREDENTIALS.</p>
            </div>
        `;
  }
  function showSimpleMessage(text, type) {
    let color = "var(--text-secondary)";
    if (type === "warning") color = "#fbbf24";
    resultContainer.innerHTML = `
              <div class="result-details" style="animation: fadeIn 0.5s ease-out; text-align: center;">
                  <p style="font-size: 1rem; color: ${color}; margin-top: 1rem;">${text}</p>
              </div>
          `;
  }
  function triggerConfetti() {
    if (typeof confetti === "function") {
      const duration = 3000;
      const animationEnd = Date.now() + duration;
      const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };
      const randomInRange = (min, max) => Math.random() * (max - min) + min;
      const interval = setInterval(function () {
        const timeLeft = animationEnd - Date.now();
        if (timeLeft <= 0) {
          return clearInterval(interval);
        }
        const particleCount = 50 * (timeLeft / duration);
        confetti(
          Object.assign({}, defaults, {
            particleCount,
            origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
          }),
        );
        confetti(
          Object.assign({}, defaults, {
            particleCount,
            origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
          }),
        );
      }, 250);
    }
  }
  const cursor = document.querySelector(".custom-cursor");
  const interactiveElements = document.querySelectorAll(
    "a, button, input, .cta-button, .hamburger",
  );
  if (cursor) {
    document.addEventListener("mousemove", (e) => {
      if (!cursor.classList.contains("is-hovering")) {
        cursor.style.left = `${e.clientX}px`;
        cursor.style.top = `${e.clientY}px`;
      }
    });
    interactiveElements.forEach((el) => {
      el.addEventListener("mouseenter", (e) => {
        cursor.classList.add("is-hovering");
        const rect = el.getBoundingClientRect();
        cursor.style.width = `${rect.width + 10}px`;
        cursor.style.height = `${rect.height + 10}px`;
        cursor.style.borderRadius = getComputedStyle(el).borderRadius || "4px";
        cursor.style.left = `${rect.left + rect.width / 2}px`;
        cursor.style.top = `${rect.top + rect.height / 2}px`;
      });
      el.addEventListener("mouseleave", () => {
        cursor.classList.remove("is-hovering");
        cursor.style.width = "40px";
        cursor.style.height = "40px";
        cursor.style.borderRadius = "0";
      });
    });
  }
});