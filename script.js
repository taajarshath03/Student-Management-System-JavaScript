var editEmail = null;

window.onload = function () {
    displayStudents();
};

function saveData() {

    var name = document.getElementById("name").value.trim();
    var age = document.getElementById("age").value.trim();
    var course = document.getElementById("course").value;
    var email = document.getElementById("email").value.trim();
    var genderElement = document.querySelector('input[name="Gender"]:checked');

    if (!name || !age || !email || !genderElement) {
        alert("All fields are required!");
        return;
    }

    if (age <= 18) {
        alert("Age must be above 18!");
        return;
    }

    var gender = genderElement.value;
    var students = JSON.parse(localStorage.getItem("students")) || [];

    if (editEmail === null) {

        for (var i = 0; i < students.length; i++) {
            if (students[i].email === email) {
                alert("Email already exists!");
                return;
            }
        }

        students.push({ name, age, course, gender, email });

    } else {

        for (var i = 0; i < students.length; i++) {
            if (students[i].email === editEmail) {
                students[i] = { name, age, course, gender, email };
            }
        }

        editEmail = null;
    }

    localStorage.setItem("students", JSON.stringify(students));

    clearForm();
    displayStudents();
}

function displayStudents() {

    var table = document.getElementById("resultTable");

    table.innerHTML = `
        <tr>
            <th>Name</th>
            <th>Age</th>
            <th>Course</th>
            <th>Gender</th>
            <th>Email</th>
            <th>Action</th>
        </tr>
    `;

    var students = JSON.parse(localStorage.getItem("students")) || [];

    for (var i = 0; i < students.length; i++) {

        var row = table.insertRow(-1);

        row.insertCell(0).innerHTML = students[i].name;
        row.insertCell(1).innerHTML = students[i].age;
        row.insertCell(2).innerHTML = students[i].course;
        row.insertCell(3).innerHTML = students[i].gender;
        row.insertCell(4).innerHTML = students[i].email;

        row.insertCell(5).innerHTML =
            "<button onclick='editStudent(\"" + students[i].email + "\")' id='adds'>Edit</button> " +
            "<button onclick='deleteStudent(\"" + students[i].email + "\")' id='add'>Delete</button>";
    }
}

function deleteStudent(email) {

    var students = JSON.parse(localStorage.getItem("students")) || [];

    students = students.filter(function (student) {
        return student.email !== email;
    });

    localStorage.setItem("students", JSON.stringify(students));

    displayStudents();
}

function editStudent(email) {

    var students = JSON.parse(localStorage.getItem("students")) || [];

    for (var i = 0; i < students.length; i++) {

        if (students[i].email === email) {

            document.getElementById("name").value = students[i].name;
            document.getElementById("age").value = students[i].age;
            document.getElementById("course").value = students[i].course;
            document.getElementById("email").value = students[i].email;

            var genders = document.getElementsByName("Gender");

            for (var j = 0; j < genders.length; j++) {
                if (genders[j].value === students[i].gender) {
                    genders[j].checked = true;
                }
            }

            editEmail = email;
        }
    }
}

function searchStudent() {

    var input = document.getElementById("search").value.toLowerCase();
    var table = document.getElementById("resultTable");
    var rows = table.getElementsByTagName("tr");

    for (var i = 1; i < rows.length; i++) {

        var name = rows[i].cells[0].innerHTML.toLowerCase();

        rows[i].style.display = name.includes(input) ? "" : "none";
    }
}

function sortByAge() {

    var students = JSON.parse(localStorage.getItem("students")) || [];

    students.sort(function (a, b) {
        return a.age - b.age;
    });

    localStorage.setItem("students", JSON.stringify(students));

    displayStudents();
}

function toggleDarkMode() {
    document.body.classList.toggle("dark");
}

function clearForm() {

    document.getElementById("name").value = "";
    document.getElementById("age").value = "";
    document.getElementById("email").value = "";

    var genders = document.getElementsByName("Gender");
    for (var i = 0; i < genders.length; i++) {
        genders[i].checked = false;
    }
}