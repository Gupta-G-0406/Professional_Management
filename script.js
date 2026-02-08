let nameElem = document.getElementById("name");
let professionElem = document.getElementById("profession");
let ageElem = document.getElementById("age");

let addBtn = document.getElementsByClassName("btn")[0];

let employees = [];
let idCounter = 1;
let container = document.getElementById("container");
const countRef = document.getElementById("count");

addBtn.addEventListener("click", () => {
  let nameVal = nameElem.value.trim();
  let profVal = professionElem.value.trim();
  let ageVal = ageElem.value.trim();

  if (nameVal === "" || profVal === "" || ageVal === "") {
    document.getElementById("msg_ref").style.color = "red";
    document.getElementById("msg_ref").innerText =
      "Error: Please fill all fields before adding an employee";
    return;
  }

  const employee = {
    id: idCounter++,
    name: nameVal,
    profession: profVal,
    age: Number(ageVal),
  };

  employees.push(employee);
  document.getElementById("msg_ref").style.color = "green";
  document.getElementById("msg_ref").innerText =
    "Success: Employee added successfully";

  renderEmployees();

  // Clear inputs
  nameElem.value = "";
  professionElem.value = "";
  ageElem.value = "";
});

function renderEmployees() {
  container.innerHTML = "";

  employees.map((emp) => {
    const div = document.createElement("div");
    div.className = "employee";

    // Employee info
    childDiv = document.createElement("div");
    const infoSpan = document.createElement("span");
    infoSpan.innerHTML = `<p>${emp.id}</p>   <p>${emp.name}</p>    <p>${emp.profession}</p>   <p>${emp.age}</p>`;

    // Delete button
    const delBtn = document.createElement("button");
    delBtn.innerText = "Delete";
    // delBtn.style.padding = "6px 12px";
    // delBtn.style.border = "none";
    // delBtn.style.borderRadius = "20px";
    // delBtn.style.backgroundColor = "#fff";
    // delBtn.style.color = "#000";
    // delBtn.style.cursor = "pointer";
    delBtn.addEventListener("click", () => deleteEmployee(emp.id));

    div.appendChild(infoSpan);
    div.appendChild(delBtn);
    container.appendChild(div);
  });

  // Update employee count
  countRef.innerText = employees.length;
}

function deleteEmployee(id) {
  employees = employees.filter((emp) => emp.id !== id);
  renderEmployees();
}
