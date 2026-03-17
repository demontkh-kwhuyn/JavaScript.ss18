let isUpdate = null; // Dùng null để tránh trùng với ID 0
let todos = [
    { id: 0, name: "Chơi game", isDone: true },
    { id: 1, name: "Nghe nhạc", isDone: false },
    { id: 2, name: "Xem phim", isDone: true },
];

const inputElement = document.getElementById("inputTodo");
const buttonAddElement = document.getElementById("buttonAdd");
const buttonUpdateElement = document.getElementById("buttonUpdate");

const renderData = () => {
    let listElement = document.getElementsByClassName("listMenu")[0];
    listElement.innerHTML = "";
    todos.forEach((todo) => {
        let itemElement = document.createElement("li");
        itemElement.innerHTML = `
            <div style="padding: 10px;">
                ${todo.name}
                <button onclick="handleUpdateTodo(${todo.id})">chỉnh sửa</button>
                <button onclick="handleDeleteTodo(${todo.id})">xóa</button>
            </div>`;
        listElement.appendChild(itemElement);
    });
};
renderData();

const handleAddTodo = () => {
    let newName = inputElement.value;
    if (newName.trim() === "") return; // Không cho thêm tên rỗng
    todos.push({ id: Date.now(), name: newName, isDone: false });
    renderData();
    inputElement.value = "";
};

const handleUpdateTodo = (idTodo) => {
    let todo = todos.find((t) => t.id === idTodo);
    inputElement.value = todo.name;
    isUpdate = idTodo; 
    buttonAddElement.style.display = "none";
    buttonUpdateElement.style.display = "inline";
    inputElement.focus();
};

const handleChangeDateTodo = () => {
    let indexTodo = todos.findIndex((todo) => todo.id === isUpdate);
    if (indexTodo !== -1) {
        todos[indexTodo].name = inputElement.value;
        renderData();
        // Reset về trạng thái ban đầu
        inputElement.value = "";
        isUpdate = null;
        buttonAddElement.style.display = "inline";
        buttonUpdateElement.style.display = "none";
    }
};

buttonAddElement.addEventListener("click", handleAddTodo);
buttonUpdateElement.addEventListener("click", handleChangeDateTodo);

inputElement.addEventListener("keydown", (e) => {
    if (e.key == "Enter") {
        isUpdate !== null ? handleChangeDateTodo() : handleAddTodo();
    }
});

buttonUpdateElement.addEventListener("click", handleChangeDateTodo);
const handleDeleteTodo = (idTodo) => {
let indexTodo = todos.findIndex((todo) => {
    return todo.id === idTodo;
});
todos.splice(indexTodo, 1);
renderData ();
};
