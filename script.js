// Contact Form Validation
document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();
  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let message = "";

  if (name === "" || email === "") {
    message = "All fields are required!";
  } else if (!/\S+@\S+\.\S+/.test(email)) {
    message = "Please enter a valid email address!";
  } else {
    message = "Form submitted successfully ✅";
    this.reset();
  }

  document.getElementById("formMessage").innerText = message;
});

// To-Do List
document.getElementById("addTaskBtn").addEventListener("click", function() {
  let taskInput = document.getElementById("taskInput");
  let taskText = taskInput.value.trim();
  
  if (taskText === "") return;

  let li = document.createElement("li");
  li.textContent = taskText;

  let delBtn = document.createElement("button");
  delBtn.textContent = "X";
  delBtn.onclick = () => li.remove();
  
  li.appendChild(delBtn);
  document.getElementById("taskList").appendChild(li);

  taskInput.value = "";
});
