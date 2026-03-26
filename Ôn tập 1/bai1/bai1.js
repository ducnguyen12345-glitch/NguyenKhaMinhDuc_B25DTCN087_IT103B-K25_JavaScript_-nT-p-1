let students = [  
{ id: 1734567890, name: "Nguyễn Văn A", age: 20, class: "CNTT-12" },  
{ id: 1734567891, name: "Trần Thị B", age: 21, class: "KTPM-11" },  
{ id: 1734567892, name: "Lê Văn C", age: 19, class: "CNTT-12" },  
{ id: 1734567893, name: "Phạm Thị D", age: 22, class: "MKT-10" },  
{ id: 1734567894, name: "Hoàng Văn E", age: 20, class: "CNTT-11" }
];

let idUpdate;

const saveData = () => {
    localStorage.setItem("listStudent", JSON.stringify(students));
};

const getData = () => {
    return JSON.parse(localStorage.getItem("listStudent")) || [];
}
getData()

let tbody = document.getElementById("tbody");

const renderStudent1 = () => {
    tbody.innerHTML = "";
    students = getData();

    
    students.forEach((student, index) => {
        const tr = document.createElement("tr");
        
        tr.innerHTML = `
        <td>${index + 1}</td>
        <td>${student.name}</td>
        <td>${student.age}</td>
        <td>${student.class}</td>
        <td>
            <button onClick={handleUpdate(${student.id})}>Sửa</button>
        </td>`;
        
        tbody.appendChild(tr);
        
    });
    saveData();
};

renderStudent1();

let ul = document.getElementById("studentList");

const renderStudents2 = () => {
    ul.innerHTML = ``;
    students = getData();

    
    students.forEach((student, index) => {
        let li = document.createElement("li");
        li.innerHTML = `${index + 1}. ${student.name} (${student.age} - Lớp ${student.class})`;
        
        ul.appendChild(li);
        
    });
    saveData();
};
renderStudents2();

let inputName = document.getElementById("name");
let inputAge = document.getElementById("age");
let inputClass = document.getElementById("class");
const btnAdd = document.getElementById("btn-add");

let form = document.querySelector("form");

form.addEventListener("submit", (e) => {
    e.preventDefault();

    let name = inputName.value.trim();
    let age = inputAge.value.trim();
    let classs = inputClass.value.trim();

    if (name == "") {
        alert("Không được để trống");
        return;
    }
    if (age == "") {
        alert("Không được để trống!");
        return;
    }
    if (classs == "") {
        alert("Không được để trống!");
        return;
    }

    const newStudent = { id: Date.now(), name, age, class: classs};

    students.push(newStudent);

    renderStudent1();
    renderStudents2();
    saveData();

    inputName.value = "";
    inputAge.value = "";
    inputClass.value = "";
});

let btnUpdate = document.getElementById("btn-update");
let btnCancle = document.getElementById("btn-cancle")

const handleUpdate = (id) => {
    btnUpdate.style.display = "inline-block";
    btnCancle.style.display = "inline-block";
    btnAdd.style.display = "none";

    let findStudent = students.find(student => 
        student.id === id);

    inputName.value = findStudent.name;
    inputAge.value = findStudent.age;
    inputClass.value = findStudent.class;
    idUpdate = id;
};

const handleUpdateData = () => {
    let findIndexStudentWantUpdate = students.findIndex(student =>
        student.id === idUpdate
    );
    students[findIndexStudentWantUpdate].name = inputName.value;
    students[findIndexStudentWantUpdate].age = inputAge.value;
    students[findIndexStudentWantUpdate].class = inputClass.value;

    saveData();
    renderStudent1;

    inputName.value = "";
    inputAge.value = "";
    inputClass.value = "";

    btnUpdate.style.display = "none";
    btnCancle.style.display = "none";
    btnAdd.style.display = "inline-block";
};

btnUpdate.addEventListener("click", handleUpdateData)

btnCancle.addEventListener("click", (e) => {
    e.preventDefault();
    inputName.value = "";
    inputAge.value = "";
    inputClass.value = "";

    btnUpdate.style.display = "none";
    btnCancle.style.display = "none";
    btnAdd.style.display = "inline-block";
});