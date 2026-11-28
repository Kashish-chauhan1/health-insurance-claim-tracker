// ---------- 1. GET SAVED DATA ----------
// localStorage saves data in the browser, so it stays after refresh
var policies = JSON.parse(localStorage.getItem("policies")) || [];
var claims = JSON.parse(localStorage.getItem("claims")) || [];

// ---------- 2. SAVE DATA ----------
function saveData() {
  localStorage.setItem("policies", JSON.stringify(policies));
  localStorage.setItem("claims", JSON.stringify(claims));
}

// ---------- 3. ADD POLICY ----------
function addPolicy() {
  var company = document.getElementById("policyCompany").value;
  var number = document.getElementById("policyNumber").value;

  if (company == "" || number == "") {
    alert("Please fill all fields");
    return;
  }

  policies.push({ company: company, number: number });
  saveData();

  document.getElementById("policyCompany").value = "";
  document.getElementById("policyNumber").value = "";

  showPolicies();
}

// ---------- 4. SHOW POLICIES ----------
function showPolicies() {
  var listHTML = "";
  var optionsHTML = "";

  for (var i = 0; i < policies.length; i++) {
    listHTML += "<li>" + policies[i].company + " - " + policies[i].number + "</li>";
    optionsHTML += "<option value='" + i + "'>" + policies[i].company + " - " + policies[i].number + "</option>";
  }

  document.getElementById("policyList").innerHTML = listHTML;
  document.getElementById("claimPolicy").innerHTML = optionsHTML;
}

// ---------- 5. ADD CLAIM ----------
function addClaim() {
  if (policies.length == 0) {
    alert("Please add a policy first");
    return;
  }

  var policyIndex = document.getElementById("claimPolicy").value;
  var title = document.getElementById("claimTitle").value;
  var amount = document.getElementById("claimAmount").value;
  var date = document.getElementById("claimDate").value;
  var reminder = document.getElementById("reminderDate").value;
  var note = document.getElementById("claimNote").value;

  if (title == "" || amount == "" || date == "") {
    alert("Please fill title, amount and date");
    return;
  }

  var today = new Date().toLocaleDateString();

  var newClaim = {
    title: title,
    policy: policies[policyIndex].company,
    amount: Number(amount),
    date: date,
    reminder: reminder,
    note: note,
    docs: [
      document.getElementById("doc1").checked,
      document.getElementById("doc2").checked,
      document.getElementById("doc3").checked
    ],
    status: "Pending",
    timeline: "Created (" + today + ")"
  };

  claims.push(newClaim);
  saveData();

  // clear the form
  document.getElementById("claimTitle").value = "";
  document.getElementById("claimAmount").value = "";
  document.getElementById("claimDate").value = "";
  document.getElementById("reminderDate").value = "";
  document.getElementById("claimNote").value = "";
  document.getElementById("doc1").checked = false;
  document.getElementById("doc2").checked = false;
  document.getElementById("doc3").checked = false;

  showClaims();
}

// ---------- 6. SHOW CLAIMS (with search + filter) ----------
function showClaims() {
  var search = document.getElementById("searchBox").value.toLowerCase();
  var filter = document.getElementById("filterStatus").value;
  var todayISO = new Date().toISOString().split("T")[0];
  var rows = "";

  for (var i = 0; i < claims.length; i++) {
    var c = claims[i];

    // search check
    if (c.title.toLowerCase().indexOf(search) == -1) {
      continue;
    }
    // filter check
    if (filter != "All" && c.status != filter) {
      continue;
    }

    // reminder turns red if date is over
    var reminderText = "-";
    if (c.reminder != "") {
      if (c.reminder < todayISO) {
        reminderText = "<span class='red'>" + c.reminder + "</span>";
      } else {
        reminderText = c.reminder;
      }
    }

    rows += "<tr>";
    rows += "<td>" + c.title + "</td>";
    rows += "<td>" + c.policy + "</td>";
    rows += "<td>₹" + c.amount + "</td>";
    rows += "<td>" + c.date + "</td>";

    // documents checklist
    rows += "<td>";
    rows += "<input type='checkbox' onchange='toggleDoc(" + i + ",0)' " + (c.docs[0] ? "checked" : "") + "> Bill<br>";
    rows += "<input type='checkbox' onchange='toggleDoc(" + i + ",1)' " + (c.docs[1] ? "checked" : "") + "> Discharge<br>";
    rows += "<input type='checkbox' onchange='toggleDoc(" + i + ",2)' " + (c.docs[2] ? "checked" : "") + "> ID Proof";
    rows += "</td>";

    rows += "<td>" + reminderText + "</td>";

    // status dropdown
    rows += "<td><select onchange='changeStatus(" + i + ", this.value)'>";
    rows += "<option " + (c.status == "Pending" ? "selected" : "") + ">Pending</option>";
    rows += "<option " + (c.status == "Approved" ? "selected" : "") + ">Approved</option>";
    rows += "<option " + (c.status == "Rejected" ? "selected" : "") + ">Rejected</option>";
    rows += "</select></td>";

    rows += "<td>" + c.timeline + "</td>";
    rows += "<td>" + c.note + "</td>";
    rows += "<td><button onclick='deleteClaim(" + i + ")'>Delete</button></td>";
    rows += "</tr>";
  }

  document.getElementById("claimTable").innerHTML = rows;
  showDashboard();
}

// ---------- 7. TICK / UNTICK A DOCUMENT ----------
function toggleDoc(claimIndex, docIndex) {
  claims[claimIndex].docs[docIndex] = !claims[claimIndex].docs[docIndex];
  saveData();
}

// ---------- 8. CHANGE STATUS ----------
function changeStatus(index, newStatus) {
  var today = new Date().toLocaleDateString();
  claims[index].status = newStatus;
  claims[index].timeline += " → " + newStatus + " (" + today + ")";
  saveData();
  showClaims();
}

// ---------- 9. DELETE CLAIM ----------
function deleteClaim(index) {
  if (confirm("Delete this claim?")) {
    claims.splice(index, 1);
    saveData();
    showClaims();
  }
}

// ---------- 10. DASHBOARD ----------
function showDashboard() {
  var pending = 0;
  var approved = 0;
  var rejected = 0;
  var total = 0;

  for (var i = 0; i < claims.length; i++) {
    total += claims[i].amount;
    if (claims[i].status == "Pending") {
      pending++;
    } else if (claims[i].status == "Approved") {
      approved++;
    } else {
      rejected++;
    }
  }

  document.getElementById("totalClaims").innerHTML = claims.length;
  document.getElementById("pendingClaims").innerHTML = pending;
  document.getElementById("approvedClaims").innerHTML = approved;
  document.getElementById("rejectedClaims").innerHTML = rejected;
  document.getElementById("totalAmount").innerHTML = total;
}

// ---------- 11. RUN WHEN PAGE OPENS ----------
showPolicies();
showClaims();
function deleteAll() {
  if (confirm("Delete everything?")) {
    localStorage.clear();
    location.reload();
  }
}