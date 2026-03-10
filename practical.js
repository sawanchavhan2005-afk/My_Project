// Shared students data from localStorage
let students = JSON.parse(localStorage.getItem("students")) || [];
const totalSeats = 20;

// ==================== MAIN PAGE ====================
function saveData() {
  localStorage.setItem("students", JSON.stringify(students));
  renderSeats();
}

function allocateSeat() {
  const nameInput = document.getElementById("name");
  const rollInput = document.getElementById("roll");
  let name = nameInput?.value.trim();
  let roll = rollInput?.value.trim();

  if (!name || !roll) {
    alert("Please enter both Name and Roll Number");
    return;
  }

  // Check if roll or name already allocated
  if (
    students.some(
      (s) => s.roll === roll || s.name.toLowerCase() === name.toLowerCase()
    )
  ) {
    alert("This student or roll number is already allocated a seat!");
    return;
  }

  // Find next available seat number
  let allocatedSeats = students.map((s) => s.seat);
  let seatNo = 1;
  while (allocatedSeats.includes(seatNo) && seatNo <= totalSeats) {
    seatNo++;
  }
  if (seatNo > totalSeats) {
    alert("All seats are allocated!");
    return;
  }

  // Allocate seat
  students.push({ seat: seatNo, name: name, roll: roll });
  saveData();

  document.getElementById("result").innerText =
    "Seat #" + seatNo + " allocated to Roll No: " + roll;

  nameInput.value = "";
  rollInput.value = "";
}

// Render seat grid with seat numbers and names on hover
function renderSeats() {
  const grid = document.getElementById("seatGrid");
  if (!grid) return;
  grid.innerHTML = "";

  for (let i = 1; i <= totalSeats; i++) {
    const seatDiv = document.createElement("div");
    seatDiv.classList.add("seat");
    let occupant = students.find((s) => s.seat === i);

    if (occupant) {
      seatDiv.classList.add("occupied");
      seatDiv.innerText = i;
      seatDiv.setAttribute("data-name", occupant.name);
      seatDiv.title = `Seat #${i}: ${occupant.name} (Roll: ${occupant.roll})`;
    } else {
      seatDiv.innerText = i;
    }

    grid.appendChild(seatDiv);
  }
}

function goToStudentList() {
  window.location.href = "students.html";
}

// Delete allocation by seat number or student name
function deleteAllocation() {
  const input = document.getElementById("deleteInput").value.trim();

  if (!input) {
    alert("Enter Seat Number or Student Name to delete allocation");
    return;
  }

  let seatNum = parseInt(input);
  let deleted = false;

  if (!isNaN(seatNum)) {
    // Delete by seat number
    const index = students.findIndex((s) => s.seat === seatNum);
    if (index > -1) {
      students.splice(index, 1);
      deleted = true;
    }
  } else {
    // Delete by student name (case-insensitive)
    const index = students.findIndex(
      (s) => s.name.toLowerCase() === input.toLowerCase()
    );
    if (index > -1) {
      students.splice(index, 1);
      deleted = true;
    }
  }

  if (deleted) {
    saveData();
    document.getElementById("result").innerText =
      "Allocation removed for: " + input;
    document.getElementById("deleteInput").value = "";
  } else {
    alert("No allocation found for: " + input);
  }
}

// ==================== STUDENT LIST PAGE ====================
function renderTable(list) {
  const tbody = document.querySelector("#studentTable tbody");
  if (!tbody) return;

  tbody.innerHTML = "";

  list.forEach((s) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `<td>${s.seat}</td><td>${s.roll}</td><td>${s.name}</td>`;
    tbody.appendChild(tr);
  });
}

// Search student and put matching on top
function searchStudent() {
  const input = document.getElementById("searchName");
  if (!input) return;
  const search = input.value.toLowerCase();

  const filtered = students.filter((s) => s.name.toLowerCase().includes(search));
  const others = students.filter((s) => !s.name.toLowerCase().includes(search));
  renderTable([...filtered, ...others]);
}

function goBack() {
  window.location.href = "index.html";
}

// Initialize pages - called after script loaded
if (document.getElementById("seatGrid")) {
  renderSeats();
}
if (document.getElementById("studentTable")) {
  renderTable(students);
}