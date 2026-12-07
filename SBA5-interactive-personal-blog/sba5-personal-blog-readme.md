# Interactive Personal Blog Platform

## Project Description

This project is a simple personal blog application built using HTML, CSS, and JavaScript. It allows users to create, view, edit, and delete blog posts directly in their browser.

The application uses `localStorage` to save posts so that users can access them even after refreshing the page or closing the browser. It also includes form validation with custom error messages.

## Features

- Create new blog posts with a title and content.
- Display posts dynamically using JavaScript.
- Edit existing posts.
- Delete posts.
- Validate form inputs and display custom error messages.
- Save and retrieve posts using `localStorage`.
- Display the creation date and time of each post.

## Technologies Used

- HTML
- CSS
- JavaScript
- Local Storage
- DOM Manipulation

## How to Run the Application

1. Open the project folder in VS Code.
2. Open `index.html` in a web browser or use the Live Server extension.
3. Start creating, editing, and deleting blog posts.

No additional installations or dependencies are required.

## Reflection

### Development Process

I started by creating the HTML structure, followed by styling the application with CSS. Then, I implemented the JavaScript functionality step by step, starting with creating and displaying posts before adding validation, editing, deleting, and local storage.

### Challenges and Solutions

- Editing posts: One challenge was using the same form to create and edit posts. I solved this by using an `editingPostId` variable to track which post was being edited.
- Data persistence: I learned how to use `JSON.stringify()` and `JSON.parse()` to save and retrieve an array of objects from `localStorage`.
- Displaying posts: To prevent duplicate posts from appearing, I cleared the posts container before rendering the updated list.
- Form validation: I used `trim()` to prevent users from submitting empty fields or fields containing only spaces.

### What I Learned

This project helped me practice DOM manipulation, event listeners, array methods, form validation, and local storage. It also helped me better understand how to keep the user interface updated when changes are made.

## Known Issues and Limitations

- There is no cancel button when creating or editing a post.
- Posts are stored locally and cannot be accessed from other browsers or devices.
- There is no confirmation message before deleting a post.


## Future Improvements

- Add emojies.
- Allow users to upload images.
- Add a search feature.
- Add a delete confirmation message.
- Add a cancel edit button.

