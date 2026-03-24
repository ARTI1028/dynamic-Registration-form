let users = JSON.parse(localStorage.getItem("users")) || [];
let editIndex = -1;

displayUsers();

document.getElementById("regForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;
  let gender = document.querySelector('input[name="gender"]:checked');

  if (!gender) {
    alert("Select gender");
    return;
  }

  let userData = {
    name,
    email,
    password,
    gender: gender.value
  };

  if (editIndex === -1) {
    users.push(userData);
  } else {
    users[editIndex] = userData;
    editIndex = -1;
  }

  localStorage.setItem("users", JSON.stringify(users));

  document.getElementById("regForm").reset();
  displayUsers();
});

function displayUsers() {
  let table = document.getElementById("userTable");
  table.innerHTML = "";

  users.forEach((user, index) => {
    table.innerHTML += `
      <tr>
        <td>${user.name}</td>
        <td>${user.email}</td>
        <td>${user.gender}</td>
        <td>
          <button onclick="editUser(${index})">Edit</button>
          <button onclick="deleteUser(${index})">Delete</button>
        </td>
      </tr>
    `;
  });
}

function deleteUser(index) {
  users.splice(index, 1);
  localStorage.setItem("users", JSON.stringify(users));
  displayUsers();
}

function editUser(index) {
  let user = users[index];

  document.getElementById("name").value = user.name;
  document.getElementById("email").value = user.email;
  document.getElementById("password").value = user.password;

  document.querySelector(`input[name="gender"][value="${user.gender}"]`).checked = true;

  editIndex = index;
}