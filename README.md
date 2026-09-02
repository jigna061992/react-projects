React Task -Day 01

Task -1)Create Component 
in App
  1)Header
  2) Student Profile
Task 2) Create Javascript Varaible and diaply using jsx.
  

  React Task -Day 02

Task -2)Create Component 
in App
  1)Header
  2) Student Profile
  3) Product Card
Task 2) Create Props and Make reusable Product Card Component With differnrt Data.
  
Day 04 - Task 4)Update Product Quantity with UseState
### 1️⃣ React State

* What is State?
* useState
* Creating State
* Updating State
* How State changes the UI

### 2️⃣ React Events

* onClick
* Handling button clicks
* Passing functions to events

### 3️⃣ Updating Data

* Updating numbers
* Updating strings
* Showing updated data in the UI

### 4️⃣ State with Conditional Rendering

* Using State with conditions
* Showing different UI based on State

### Task -07
# 🛠️ TASK 1 – useEffect PRACTICE

Create a simple React component to understand useEffect.

### Requirements

* Create a State variable.
* Create a button to change the State.
* Use useEffect.
* Display a message when the component loads.
* Display another message whenever the State changes.
* Use the dependency array correctly.
 component
  -day7(folder)
    -useEffect(folder)
      - ButtonComponent.jsx 

---
# 🛠️ TASK 2 – STUDENT MANAGEMENT WITH LOCAL STORAGE

Update your *Day 6 Student Management App*.

The application should already have:

* Add Student
Now add *localStorage* functionality.

### Requirements

#### 1️⃣ Save Students

Whenever the student array changes:

* Save the students to localStorage.
* Use useEffect.

#### 2️⃣ Load Students

When the application is opened:

* Read students from localStorage.
* Display previously saved students.
* Use useEffect.

#### 3️⃣ Refresh Test

Test the application:

1. Add some students.
2. Refresh the browser.
3. Check whether the students are still displayed.

The students should remain after refreshing the browser.
-component
  -day7
   -useEffect
    -StudentForm.jsx
    TASK 1 – USERS API

Create a simple *User List application* using a public API.

Use:

https://jsonplaceholder.typicode.com/users

### Requirements

* Fetch users from the API.
* Use useEffect for the API call.
* Store the response in State.
* Display users in a table.
* Use map() to display the users.
* Display:

  * ID
  * Name
  * Email
  * Phone
  * Website

---
TASK 2 – LOADING & ERROR HANDLING

Add proper loading and error handling.

### Requirements

### Loading

While the API request is running, display:

text
Loading...


### Error

If the API request fails, display an error message.

### Success

After the API successfully loads:

* Hide the loading message.
* Hide the error message.
* Display the user table.

---

# 🛠️ TASK 3 – USER DETAILS

Add a *View Details* button for each user.

When the button is clicked:

* Display the selected user's details.
* Show:

  * Name
  * Email
  * Phone
  * Website
  * Company
  * Address

Use State to keep track of the selected user.

---