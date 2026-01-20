// Real Data for AIRIS Entrance Exam Results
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
    { id: "2501010358", name: "Priyanshu Sharma", status: "FAIL" }
];

document.addEventListener('DOMContentLoaded', () => {
    const searchBtn = document.getElementById('search-btn');
    const searchInput = document.getElementById('search-input');
    const resultContainer = document.getElementById('result-container');

    if (searchBtn) {
        searchBtn.addEventListener('click', handleSearch);

        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') handleSearch();
        });
    }

    function handleSearch() {
        // Strip duplicate spaces in case of copy-paste errors
        const query = searchInput.value.trim();

        if (!query) {
            showSimpleMessage("Please enter a valid Enrollment Number.", "neutral");
            return;
        }

        const student = studentData.find(s => s.id === query);

        if (student) {
            displayResult(student);
        } else {
            // MISSING OPPORTUNITY CASE
            showSimpleMessage(
                "It seems you didn't appear for the exam. You missed this opportunity.",
                "warning"
            );
        }
    }

    function displayResult(student) {
        let message = "";
        let statusClass = "";
        let icon = "";

        if (student.status === "PASS") {
            message = "Congratulations! You have been selected.";
            statusClass = "status-pass";
            icon = "🎉";
        } else {
            message = "Better luck next time. We appreciate your effort.";
            statusClass = "status-fail"; // Using fail class for styling logic, but text is motivational
            icon = "💪";
        }

        resultContainer.innerHTML = `
            <div class="result-details" style="animation: fadeIn 0.5s ease-out; text-align: center;">
                <h2 style="margin-bottom: 0.5rem;">${icon}</h2>
                <h3 style="margin-bottom: 1.5rem; font-size: 1.5rem;">${student.name}</h3>
                <div class="result-row" style="justify-content: center; font-size: 1.2rem;">
                    <span class="value ${statusClass}">${message}</span>
                </div>
                <div class="result-row" style="justify-content: center; margin-top: 1rem; color: var(--text-secondary); font-size: 0.9rem;">
                    Enrollment No: ${student.id}
                </div>
            </div>
        `;
    }

    function showSimpleMessage(text, type) {
        let color = "var(--text-secondary)";
        if (type === "warning") color = "#fbbf24"; // Amber for missed opportunity

        resultContainer.innerHTML = `
            <div class="result-details" style="animation: fadeIn 0.5s ease-out; text-align: center;">
                <p style="font-size: 1.2rem; color: ${color}; margin-top: 2rem;">${text}</p>
            </div>
        `;
    }
});
