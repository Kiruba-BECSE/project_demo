const API = 'http://localhost:5000/api';

document.getElementById('today').innerText = new Date().toLocaleDateString();

async function loadStudents() {
  const res = await fetch(`${API}/students`);
  const students = await res.json();
  const table = document.getElementById('studentTable');
  table.innerHTML = '<tr><th>Name</th><th>Roll No</th><th>Status</th></tr>';
  students.forEach(s => {
    const row = table.insertRow();
    row.insertCell(0).innerText = s.name;
    row.insertCell(1).innerText = s.rollNo;
    const statusCell = row.insertCell(2);
    const select = document.createElement('select');
    select.innerHTML = '<option>Present</option><option>Absent</option>';
    select.dataset.id = s._id;
    select.dataset.name = s.name;
    select.dataset.roll = s.rollNo;
    statusCell.appendChild(select);
  });
}

async function addStudent() {
  const name = document.getElementById('nameInput').value;
  const rollNo = document.getElementById('rollInput').value;
  if (!name || !rollNo) return alert('Enter name and roll number');
  await fetch(`${API}/students`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, rollNo })
  });
  document.getElementById('nameInput').value = '';
  document.getElementById('rollInput').value = '';
  loadStudents();
}

async function submitAttendance() {
  const selects = document.querySelectorAll('#studentTable select');
  const records = Array.from(selects).map(sel => ({
    studentId: sel.dataset.id,
    name: sel.dataset.name,
    rollNo: sel.dataset.roll,
    status: sel.value
  }));
  const date = new Date().toLocaleDateString();
  await fetch(`${API}/attendance`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ records, date })
  });
  alert('Attendance submitted!');
}

loadStudents();