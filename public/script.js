document.getElementById("studentForm")
.addEventListener("submit", function(e){

e.preventDefault();

let name =
document.getElementById("name").value;

let course =
document.getElementById("course").value;

let email =
document.getElementById("email").value;

let phone =
document.getElementById("phone").value;

let row =
document.createElement("tr");

row.innerHTML = `
<td>${name}</td>
<td>${course}</td>
<td>${email}</td>
<td>${phone}</td>
<td>
<button onclick="deleteRow(this)">
Delete
</button>
</td>
`;

document.getElementById("studentTable")
.appendChild(row);

document.getElementById("studentForm")
.reset();

});

function deleteRow(button){
button.parentElement.parentElement.remove();
}