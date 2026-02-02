// const myPromise = new Promise((resolve, reject) => {
//   let result = false;
//   if (result == true) {
//     resolve("here is your pics 😍");
//   } else {
//     reject("Error 💥");
//   }
// });

// myPromise
//   .then((result) => {
//     console.log(result);
//   })
//   .catch((error) => {
//     console.log(error);
//   });
// console.log(myPromise);

// fetch("https://jsonplaceholder.typicode.com/todos/1")
//   .then((response) => response.json())
//   .then((json) => console.log(json))
//   .catch((error) => console.log("oops ", error));

const fetchTodo = async function (id) {
  try {
    const response = await fetch(
      `https://jsonplaceholder.typicode.com/todos/${id}`,
    );
    const todo = await response.json();
    console.log(todo);

    return todo;
  } catch (error) {
    console.log("ooops there is an error");
  }
};

const handleSearch = async function () {
  const inputTodo = document.querySelector("#todoIdInput");
  const searchResult = document.querySelector("#searchResult");
  const todoId = inputTodo.value;

  if (!todoId || todoId < 1 || todoId > 200) {
    searchResult.innerHTML = `
      <div class="error">Please enter a valid Todo ID between 1 and 200</div>
      `;
    return;
  }

  // searching spinner goes here

  const todo = await fetchTodo(todoId);
  if (todo) {
    searchResult.innerHTML = `
      <div class="todo-result">
        <h3>${todo.title}</h3>
        <p class="todo-info">
         ${todo.completed ? "completed" : "Pending"}
        </p>
      </div>
      `;
  }
};

document.querySelector("#searchBtn").addEventListener("click", handleSearch);
