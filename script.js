let donors = JSON.parse(localStorage.getItem("donors")) || [];

function renderDonors() {
    const table = document.getElementById("donorTable");
    table.innerHTML = "";

    donors.forEach((donor, index) => {
        table.innerHTML += `
            <tr>
                <td>${index + 1}</td>
                <td>${donor.name}</td>
                <td>${donor.blood}</td>
                <td>${donor.contact}</td>
                <td>${donor.date}</td>
                <td>
                    <button onclick="deleteDonor(${index})">Delete</button>
                </td>
            </tr>
        `;
    });
}

document.getElementById("donorForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("donorName").value.trim();
    const blood = document.getElementById("bloodGroup").value.trim();
    const contact = document.getElementById("contactNumber").value.trim();
    const date = document.getElementById("donationDate").value;

    // Phone number validation: 
    if (!/^\d{10}$/.test(contact)) {
        alert("Contact number.");
        return;
    }

    // DOB year validation: must be 4 digits
    const year = date.split("-")[0];
    if (year.length !== 4) {
        alert("Year must be exactly 4 digits.");
        return;
    }

    donors.push({ name, blood, contact, date });
    localStorage.setItem("donors", JSON.stringify(donors));

    this.reset();
    renderDonors();
});

function deleteDonor(index) {
    donors.splice(index, 1);
    localStorage.setItem("donors", JSON.stringify(donors));
    renderDonors();
}

renderDonors();
