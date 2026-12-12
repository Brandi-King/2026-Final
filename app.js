const starterStudents = [
  { firstName:"Ashley", lastName:"Jensen", dob:"2010-03-10", parentLastName:"Jensen", parentEmail:"parent1@example.com",
    grades:[["Math",92,"Ms. Clark"],["English",88,"Mr. Leonard"],["Science",95,"Ms. Perez"],["History",90,"Mrs. Greer"],["Art",97,"Mr. Brashear"]],
    notes:[], supplies:["Pencils","Wide-ruled notebooks","Glue sticks"], conference:"",
    immunizations:[["DTaP","2020-05-12","2026-05-12"],["MMR","2020-05-12","2027-05-12"]] },
  { firstName:"Jackson", lastName:"Williamson", dob:"2010-08-21", parentLastName:"Williams", parentEmail:"parent2@example.com",
    grades:[["Math",85,"Ms. Clark"],["English",91,"Mr. Leonard"],["Science",87,"Ms. Perez"],["History",89,"Mrs. Greer"],["Art",94,"Mr. Brashear"]],
    notes:[], supplies:["Colored pencils","Folders","Pencils"], conference:"",
    immunizations:[["DTaP","2020-06-10","2026-06-10"],["MMR","2020-06-10","2027-06-10"]] },
  { firstName:"Macy", lastName:"Dickson", dob:"2011-01-09", parentLastName:"Davis", parentEmail:"parent3@example.com",
    grades:[["Math",90,"Ms. Clark"],["English",93,"Mr. Leonard"],["Science",91,"Ms. Perez"],["History",86,"Mrs. Greer"],["Art",90,"Mr. Brashear"]],
    notes:[], supplies:["Markers","Notebook","Ruler"], conference:"",
    immunizations:[["DTaP","2020-04-18","2026-04-18"],["MMR","2020-04-18","2027-04-18"]] },
  { firstName:"Rhett", lastName:"Brown", dob:"2010-11-04", parentLastName:"Brown", parentEmail:"parent4@example.com",
    grades:[["Math",78,"Ms. Clark"],["English",84,"Mr. Leonard"],["Science",82,"Ms. Perez"],["History",88,"Mrs. Greer"],["Art",92,"Mr. Brashear"]],
    notes:[], supplies:["Index cards","Pencils","Eraser"], conference:"",
    immunizations:[["DTaP","2020-07-22","2026-07-22"],["MMR","2020-07-22","2027-07-22"]] },
  { firstName:"Cason", lastName:"Miller", dob:"2010-06-16", parentLastName:"Miller", parentEmail:"parent5@example.com",
    grades:[["Math",96,"Ms. Clark"],["English",94,"Mr. Leonard"],["Science",98,"Ms. Perez"],["History",92,"Mrs. Greer"],["Art",95,"Mr. Brashear"]],
    notes:[], supplies:["Sketch pad","Colored pencils","Glue"], conference:"",
    immunizations:[["DTaP","2020-03-30","2026-03-30"],["MMR","2020-03-30","2027-03-30"]] }
];

let students = starterStudents;
let selectedIndex = 0;
const $ = id => document.getElementById(id);
const currentStudent = () => students[selectedIndex];

function calculateAverage(grades) {
  const numbers = grades.map(item => Number(item[1])).filter(n => Number.isFinite(n));
  return numbers.length ? numbers.reduce((sum, n) => sum + n, 0) / numbers.length : 0;
}

function renderStudentOptions() {
  $("studentSelect").innerHTML = students.map((s, i) =>
    `<option value="${i}">${escapeHTML(s.firstName)} ${escapeHTML(s.lastName)}</option>`).join("");
  $("studentSelect").value = selectedIndex;
}

function renderStudent() {
  const s = currentStudent();
  $("studentHeading").textContent = `${s.firstName} ${s.lastName}`;
  $("studentSubheading").textContent = `Student record ${selectedIndex + 1} of ${students.length}`;
  $("firstName").value = s.firstName;
  $("lastName").value = s.lastName;
  $("dob").value = s.dob || "";
  $("parentLastName").value = s.parentLastName || "";
  $("parentEmail").value = s.parentEmail || "";
  $("gradesBody").innerHTML = s.grades.map((g, i) => `
    <tr>
      <td><input aria-label="Subject ${i+1}" data-grade="${i}" data-field="0" value="${escapeAttr(g[0])}"></td>
      <td><input aria-label="Grade ${i+1}" data-grade="${i}" data-field="1" type="number" min="0" max="100" value="${escapeAttr(g[1])}"></td>
      <td><input aria-label="Teacher ${i+1}" data-grade="${i}" data-field="2" value="${escapeAttr(g[2])}"></td>
    </tr>`).join("");
  $("averageValue").textContent = `${calculateAverage(s.grades).toFixed(1)}%`;
  renderNotes();
  renderSupplies();
  renderConference();
  renderImmunizations();
}

function renderNotes() {
  const notes = currentStudent().notes || [];
  $("notesList").innerHTML = notes.length ? notes.slice().reverse().map(n => `
    <article class="note-card" title="${escapeAttr(n.text)}">
      <strong>${escapeHTML(n.month || "Undated note")}</strong>
      <p>${escapeHTML(n.text)}</p>
    </article>`).join("") : `<p class="help-text">No monthly notes have been added.</p>`;
}

function renderSupplies() {
  $("supplyList").innerHTML = currentStudent().supplies.map((item, i) =>
    `<li><span>${escapeHTML(item)}</span><button class="remove-supply" data-remove="${i}" aria-label="Remove ${escapeAttr(item)}">Remove</button></li>`).join("");
}

function renderConference() {
  const value = currentStudent().conference;
  $("conference").value = value || "";
  $("conferenceDisplay").textContent = value ? `Scheduled: ${new Date(value).toLocaleString()}` : "No appointment scheduled.";
}

function renderImmunizations() {
  $("immunizationList").innerHTML = currentStudent().immunizations.map(v =>
    `<li><strong>${escapeHTML(v[0])}</strong><br>Date taken: ${escapeHTML(v[1])}<br>Date due: ${escapeHTML(v[2])}</li>`).join("");
}

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}
function escapeAttr(value) { return escapeHTML(value); }

$("studentSelect").addEventListener("change", event => {
  selectedIndex = Number(event.target.value);
  renderStudent();
});
$("profileForm").addEventListener("submit", event => {
  event.preventDefault();
  const s = currentStudent();
  s.firstName = $("firstName").value.trim();
  s.lastName = $("lastName").value.trim();
  s.dob = $("dob").value;
  s.parentLastName = $("parentLastName").value.trim();
  s.parentEmail = $("parentEmail").value.trim();
  renderStudentOptions();
  renderStudent();
  showStatus("Profile updated");
});
$("updateGrades").addEventListener("click", () => {
  document.querySelectorAll("[data-grade]").forEach(input => {
    const row = Number(input.dataset.grade), field = Number(input.dataset.field);
    currentStudent().grades[row][field] = field === 1 ? Math.max(0, Math.min(100, Number(input.value))) : input.value.trim();
  });
  $("averageValue").textContent = `${calculateAverage(currentStudent().grades).toFixed(1)}%`;
  showStatus("Grades updated");
});
$("addNote").addEventListener("click", () => {
  const text = $("noteText").value.trim();
  if (!text) return showStatus("Enter a note first");
  currentStudent().notes.push({month:$("noteMonth").value, text});
  $("noteText").value = "";
  renderNotes();
  showStatus("Monthly note added");
});
$("addSupply").addEventListener("click", () => {
  const input = $("supplyInput"), value = input.value.trim();
  if (!value) return;
  currentStudent().supplies.push(value);
  input.value = "";
  renderSupplies();
});
$("supplyList").addEventListener("click", event => {
  const index = event.target.dataset.remove;
  if (index === undefined) return;
  currentStudent().supplies.splice(Number(index), 1);
  renderSupplies();
});
$("saveConference").addEventListener("click", () => {
  currentStudent().conference = $("conference").value;
  renderConference();
  showStatus("Conference appointment saved");
});
$("emailSupplies").addEventListener("click", () => {
  const s = currentStudent();
  if (!s.parentEmail) return showStatus("Add a parent email address first");
  const subject = encodeURIComponent(`School supply list for ${s.firstName} ${s.lastName}`);
  const body = encodeURIComponent(`Hello ${s.parentLastName || "Parent"},\n\nHere is the school supply list for ${s.firstName}:\n${s.supplies.map(x => `• ${x}`).join("\n")}\n\nThank you.`);
  window.location.href = `mailto:${encodeURIComponent(s.parentEmail)}?subject=${subject}&body=${body}`;
});
$("saveButton").addEventListener("click", saveRecords);

async function loadRecords() {
  try {
    const response = await fetch("/api/records");
    if (!response.ok) throw new Error("No saved records yet");
    const data = await response.json();
    if (Array.isArray(data) && data.length) students = data;
    $("storageStatus").textContent = "Loaded from records.txt";
  } catch (error) {
    $("storageStatus").textContent = "Using sample records";
  }
  renderStudentOptions();
  renderStudent();
}

async function saveRecords() {
  try {
    // AJAX: send the current student data to the server, which writes records.txt.
    const response = await fetch("/api/records", {
      method: "POST",
      headers: {"Content-Type":"application/json"},
      body: JSON.stringify(students)
    });
    if (!response.ok) throw new Error("Save failed");
    $("storageStatus").textContent = "Saved to records.txt";
    showStatus("All student records saved");
  } catch (error) {
    showStatus("Could not save. Start the project with node server.js");
    $("storageStatus").textContent = "Not connected to server";
  }
}

function showStatus(message) {
  $("saveStatus").textContent = message;
}
loadRecords();
