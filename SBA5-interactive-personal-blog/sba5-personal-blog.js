//==================== DOM Elements ====================

const postForm = document.getElementById("postForm");
const postTitle = document.getElementById("postTitle");
const postContent = document.getElementById("postContent");

const titleError = document.getElementById("titleError");
const contentError = document.getElementById("contentError");

const postsContainer = document.getElementById("postsContainer");
const submitButton = document.getElementById("submitButton");
const formHeading = document.getElementById("formHeading");

//==================== Global Variables ====================

// Array to store all blog posts
let posts = [];

// Track which post is being edited
let editingPostId = null;

//==================== Save Posts ====================

// Save the posts array to localStorage
function savePosts() {
  localStorage.setItem("posts", JSON.stringify(posts));
}

//==================== Load Posts ====================

// Retrieve previously saved posts
function loadPosts() {
  const savedPosts = localStorage.getItem("posts");

  if (savedPosts) {
    posts = JSON.parse(savedPosts);
  }

  renderPosts();
}

//==================== Form Validation ====================

function validateForm() {
  // Clear previous error messages
  titleError.textContent = "";
  contentError.textContent = "";

  let isValid = true;

  // Validate title
  if (postTitle.value.trim() == "") {
    titleError.textContent = "Please enter a post title.";
    isValid = false;
  }

  // Validate content
  if (postContent.value.trim() == "") {
    contentError.textContent = "Please enter your post content.";
    isValid = false;
  }

  return isValid;
}

//==================== Render Posts ====================

// Dynamically display all posts on the page
function renderPosts() {
  // Clear the current display to avoid duplicates
  postsContainer.replaceChildren();

  posts.forEach(function (post) {
    // Create a container for each post
    const postDiv = document.createElement("div");
    postDiv.className = "post";

    // Create the post title
    const title = document.createElement("h3");
    title.textContent = post.title;

    // Create the post content
    const content = document.createElement("p");
    content.textContent = post.content;

    // Create the timestamp
    const timestamp = document.createElement("p");
    timestamp.className = "timestamp";
    timestamp.textContent = post.timestamp;

    // Create the Edit button
    const editButton = document.createElement("button");
    editButton.textContent = "Edit";
    editButton.className = "edit-button";

    editButton.addEventListener("click", function () {
      editPost(post.id);
    });

    // Create the Delete button
    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.className = "delete-button";

    deleteButton.addEventListener("click", function () {
      deletePost(post.id);
    });

    // Append all elements to the post container
    postDiv.appendChild(title);
    postDiv.appendChild(timestamp);
    postDiv.appendChild(content);
    postDiv.appendChild(editButton);
    postDiv.appendChild(deleteButton);

    // Add the post to the page
    postsContainer.appendChild(postDiv);
  });
}

//==================== Form Submission ====================

postForm.addEventListener("submit", function (event) {
  // Prevent the page from refreshing
  event.preventDefault();

  // Stop submission if validation fails
  if (!validateForm()) {
    return;
  }

  // Create a new post
  if (editingPostId == null) {
    const newPost = {
      id: Date.now(),
      title: postTitle.value.trim(),
      content: postContent.value.trim(),

      timestamp: new Date().toLocaleString(),
    };

    posts.push(newPost);
  } else {
    // Find and update the existing post
    const post = posts.find(function (post) {
      return post.id == editingPostId;
    });

    post.title = postTitle.value.trim();
    post.content = postContent.value.trim();
  }

  // Save changes and update the display
  savePosts();
  renderPosts();
  resetForm();
});

//==================== Edit Post ====================

function editPost(id) {
  // Find the selected post
  const post = posts.find(function (post) {
    return post.id == id;
  });

  // Populate the form with existing post data
  postTitle.value = post.title;
  postContent.value = post.content;

  // Store the ID of the post being edited
  editingPostId = id;

  // Update the form heading and button
  formHeading.textContent = "Edit Post";
  submitButton.textContent = "Update Post";

  // Clear previous error messages
  titleError.textContent = "";
  contentError.textContent = "";

  postTitle.focus();
}

//==================== Delete Post ====================

function deletePost(id) {
  // Keep all posts except the selected post
  posts = posts.filter(function (post) {
    return post.id !== id;
  });

  // Reset the form if the deleted post was being edited
  if (editingPostId == id) {
    resetForm();
  }

  // Save changes and update the display
  savePosts();
  renderPosts();
}

//==================== Reset Form ====================

function resetForm() {
  // Clear the form fields
  postForm.reset();

  // Return to create mode
  editingPostId = null;

  formHeading.textContent = "Create a New Post";
  submitButton.textContent = "Add Post";

  titleError.textContent = "";
  contentError.textContent = "";
}

//==================== Initialize Application ====================

// Load saved posts when the page opens
loadPosts();
