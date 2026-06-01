let leads = JSON.parse(localStorage.getItem("leads")) || [];

function saveData() {
    localStorage.setItem("leads", JSON.stringify(leads));
    renderLeads();
}

function addLead() {

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const source = document.getElementById("source").value;
    const status = document.getElementById("status").value;
    const notes = document.getElementById("notes").value;

    if (!name || !email) {
        alert("Please enter Name and Email");
        return;
    }

    leads.push({
        name,
        email,
        source,
        status,
        notes
    });

    saveData();

    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("source").value = "";
    document.getElementById("notes").value = "";
}

function deleteLead(index) {
    leads.splice(index, 1);
    saveData();
}

function updateStatus(index, value) {
    leads[index].status = value;
    saveData();
}

function renderLeads() {

    const table = document.getElementById("leadTable");
    table.innerHTML = "";

    let newCount = 0;
    let contactedCount = 0;
    let convertedCount = 0;

    leads.forEach((lead, index) => {

        if (lead.status === "New") newCount++;
        if (lead.status === "Contacted") contactedCount++;
        if (lead.status === "Converted") convertedCount++;

        table.innerHTML += `
        <tr>
            <td>${lead.name}</td>
            <td>${lead.email}</td>
            <td>${lead.source}</td>

            <td>
                <select onchange="updateStatus(${index}, this.value)">
                    <option value="New" ${lead.status==="New" ? "selected" : ""}>New</option>
                    <option value="Contacted" ${lead.status==="Contacted" ? "selected" : ""}>Contacted</option>
                    <option value="Converted" ${lead.status==="Converted" ? "selected" : ""}>Converted</option>
                </select>
            </td>

            <td>${lead.notes}</td>

            <td>
                <button class="delete-btn" onclick="deleteLead(${index})">
                    Delete
                </button>
            </td>
        </tr>`;
    });

    document.getElementById("totalLeads").innerText = leads.length;
    document.getElementById("newLeads").innerText = newCount;
    document.getElementById("contactedLeads").innerText = contactedCount;
    document.getElementById("convertedLeads").innerText = convertedCount;
}

renderLeads();