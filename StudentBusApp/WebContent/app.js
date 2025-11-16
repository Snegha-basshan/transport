document.addEventListener("DOMContentLoaded", function () {
    const registeredUsers = {};

    window.showSection = function (sectionId) {
        const sections = ["register", "login", "timetable", "busSchedule", "peerConnection", "notification", "feedback"];
        sections.forEach(id => {
            const el = document.getElementById(id);
            if (el) el.style.display = "none";
        });
        document.getElementById(sectionId).style.display = "block";
    };

    window.register = function () {
        const name = document.getElementById("regName").value.trim();
        const regno = document.getElementById("regNumber").value.trim();
        const email = document.getElementById("regEmail").value.trim().toLowerCase();
        const password = document.getElementById("regPassword").value.trim();

        if (!name || !regno || !email || !password) {
            alert("Please fill in all fields.");
            return;
        }

        if (!email.endsWith("@vitstudent.ac.in")) {
            alert("Please enter a valid VIT student email (e.g., abc@vitstudent.ac.in)");
            return;
        }

        if (registeredUsers[regno]) {
            alert("You are already registered. Redirecting to login...");
            showSection("login");
            return;
        }

        registeredUsers[regno] = { name, email, password };
        alert("Registration successful! Please login.");
        showSection("login");
    };

    window.login = function () {
        const regno = document.getElementById("loginRegNumber").value.trim();
        const password = document.getElementById("loginPassword").value.trim();

        const user = registeredUsers[regno];
        if (!user || user.password !== password) {
            alert("Invalid credentials. Please try again.");
            return;
        }

        alert(`Welcome back, ${user.name}!`);
        document.getElementById("navigation").style.display = "block";
        showSection("timetable");
    };

    window.submitTimetable = function () {
        alert("Timetable Submitted Successfully!");
        showSection("busSchedule");
        displayAllBuses();
    };

    function displayAllBuses() {
        const busData = [
            { number: "B101", name: "JDL(private)", start: "thiruvalam", end: "katpadi", time: "08:00" },
            { number: "B202", name: "10D(public)", start: "walaja", end: "katpadi", time: "12:30" },
            { number: "B303", name: "ASM(private)", start: "katpadi", end: "thiruvalam", time: "16:00" },
            { number: "B102", name: "navashakthi(private)", start: "muthukadai", end: "katpadi", time: "10:20" },
            { number: "B103", name: "10A(public)", start: "seekarajapuram", end: "katpadi", time: "10:15" },
            { number: "B111", name: "krishna(private)", start: "katpadi", end: "vellore", time: "18:00" },
            { number: "B121", name: "JDL(private)", start: "katpadi", end: "seekarajapuram", time: "19:50" },
            { number: "B201", name: "balamurugan(private)", start: "thiruvalam", end: "katpadi", time: "12:30" },
            { number: "B001", name: "10AC(public)", start: "thiruvalam", end: "katpadi", time: "06:50" }
        ];

        const busTableBody = document.getElementById("busTableBody");
        busTableBody.innerHTML = "";

        busData.forEach(bus => {
            const row = `<tr>
                <td>${bus.number}</td>
                <td>${bus.name}</td>
                <td>${bus.start}</td>
                <td>${bus.end}</td>
                <td>${bus.time}</td>
            </tr>`;
            busTableBody.innerHTML += row;
        });
    }

    window.findIntermediateBus = function () {
        const inputTime = document.getElementById("intermediateTime").value;
        const intermediateBuses = [
            { number: "B101", name: "tkb", time: "08:45", from: "katpadi", to: "walaja" },
            { number: "B202", name: "navashakthi", time: "13:15", from: "katpadi", to: "thiruvalam" },
            { number: "B603", name: "ASM", time: "07:50", from: "katpadi", to: "vellore" },
            { number: "B502", name: "balamurugan", time: "16:00", from: "katpadi", to: "muthukadai" },
            { number: "B901", name: "10D", time: "14:45", from: "katpadi", to: "walaja" },
            { number: "B321", name: "asm", time: "10:00", from: "thiruvalam", to: "katpadi" }
        ];

        const busList = document.getElementById("intermediateBusList");
        busList.innerHTML = "";

        const filteredBuses = intermediateBuses.filter(bus => bus.time >= inputTime);

        if (filteredBuses.length > 0) {
            filteredBuses.forEach(bus => {
                const listItem = `<li>${bus.name} - Departs at ${bus.time} from ${bus.from} to ${bus.to}</li>`;
                busList.innerHTML += listItem;
            });

            // Show the map after bus results
            document.getElementById("map").style.display = "block";
            showMap();
        } else {
            busList.innerHTML = "<li>No buses available.</li>";
        }
    };

    function showMap() {
        const map = L.map("map").setView([12.9724, 79.1587], 11); // Katpadi center
        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
            attribution: "&copy; OpenStreetMap contributors"
        }).addTo(map);

        // Define routes
        const routes = [
            { from: [12.9289, 79.4083], to: [12.9724, 79.1587], color: "red" }, // Walaja to Katpadi
            { from: [12.9289, 79.4083], to: [12.8911, 79.3822], color: "green" }, // Walaja to Muthukadai
            { from: [12.9724, 79.1587], to: [12.9780, 79.1130], color: "black" }  // Katpadi to Thiruvalam
        ];

        routes.forEach(route => {
            L.polyline([route.from, route.to], { color: route.color, weight: 4 }).addTo(map);
        });

        // Add markers
        L.marker([12.9289, 79.4083]).addTo(map).bindPopup("Walaja");
        L.marker([12.8911, 79.3822]).addTo(map).bindPopup("Muthukadai");
        L.marker([12.9724, 79.1587]).addTo(map).bindPopup("Katpadi");
        L.marker([12.9780, 79.1130]).addTo(map).bindPopup("Thiruvalam");
    }

    window.findPeers = function () {
        const destination = document.getElementById("peerDestination").value.trim().toLowerCase();
        const time = document.getElementById("peerTime").value;

        const peers = [
            { name: "Liya", destination: "katpadi", contact: "9234567121", timing: "18:00", days: "Monday, Thursday" },
            { name: "Priya", destination: "thiruvalam", contact: "9934567121", timing: "08:00", days: "Monday, Thursday" },
            { name: "Akil", destination: "walaja", contact: "9230567121", timing: "11:00", days: "Monday, Wednesday" },
            { name: "Pranav", destination: "katpadi", contact: "9234507121", timing: "18:00", days: "Friday, Thursday" },
            { name: "Zara", destination: "muthukadai", contact: "9264567121", timing: "12:00", days: "Monday, Thursday" }
        ];

        const peerList = document.getElementById("peerList");
        peerList.innerHTML = "";

        const filteredPeers = peers.filter(p =>
            p.destination === destination && p.timing === time
        );

        if (filteredPeers.length > 0) {
            filteredPeers.forEach(peer => {
                const listItem = `<li>
                    <strong>${peer.name}</strong> - Contact: ${peer.contact}<br>
                    📍 Destination: ${peer.destination}<br>
                    📅 Days: ${peer.days}<br>
                    ⏰ Timing: ${peer.timing}
                </li>`;
                peerList.innerHTML += listItem;
            });
        } else {
            peerList.innerHTML = "<li>No peers found.</li>";
        }
    };

    window.submitFeedback = function () {
        const feedbackText = document.getElementById("feedbackText").value.trim();
        if (!feedbackText) {
            alert("Please enter your feedback.");
            return;
        }
        alert("Thank you for your feedback!");
        document.getElementById("feedbackText").value = "";
    };

    // Show register page first
    showSection("register");
});
