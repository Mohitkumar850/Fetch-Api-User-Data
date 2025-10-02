const userContainer = document.getElementById("user-container");
const reloadBtn = document.getElementById("reload-btn");

// Function to fetch and display user data
async function fetchUsers() {
  userContainer.innerHTML = "<p>⏳ Loading data...</p>";

  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");

    if (!response.ok) {
      throw new Error("Failed to fetch data. Status: " + response.status);
    }

    const users = await response.json();
    displayUsers(users);

  } catch (error) {
    userContainer.innerHTML = `<p style="color:red;">⚠️ Error: ${error.message}</p>`;
  }
}

// Function to display user info on the page
function displayUsers(users) {
  userContainer.innerHTML = ""; // clear previous content

  users.forEach(user => {
    const userCard = document.createElement("div");
    userCard.classList.add("user-card");

    userCard.innerHTML = `
      <h3>${user.name}</h3>
      <p><strong>Email:</strong> ${user.email}</p>
      <p><strong>Address:</strong> ${user.address.street}, ${user.address.city}</p>
    `;

    userContainer.appendChild(userCard);
  });
}

// Event listener for reload button
reloadBtn.addEventListener("click", fetchUsers);

// Fetch users on initial load
fetchUsers();
