  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-app.js";
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  const firebaseConfig = {
    apiKey: "AIzaSyBSWvG-KhrjvslAN9XQEU_OuChu2bJ7cdM",
    authDomain: "test-63b13.firebaseapp.com",
    projectId: "test-63b13",
    storageBucket: "test-63b13.firebasestorage.app",
    messagingSenderId: "326606912547",
    appId: "1:326606912547:web:bfbe6988eb85788f7fc596"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);

import {getDatabase, ref, get, set, child, update, remove}
from "https://www.gstatic.com/firebasejs/12.4.0/firebase-database.js"

const db = getDatabase();

var namebox = document.getElementById("namebox");
var rollbox = document.getElementById("rollbox")
var secbox = document.getElementById("secbox")
var genbox = document.getElementById("genbox")

var insBtn = document.getElementById("insBtn")
var selBtn = document.getElementById("selBtn")
var updBtn = document.getElementById("updBtn")
var delBtn =  document.getElementById("delBtn")

function insertData() {
    set(ref(db, "TheStudents/" + rollbox.value), {
        NameOfStd: namebox.value,
        RollNo: rollbox.value,
        Section: secbox.value,
        Gender: genbox.value
    })
    .then(()=> {
        alert("Data");
    })
    .then((error) => {
        alert("error: " + error);
    });
}

function selectData() {
  const dbref = ref(db);

  get(child(dbref, "TheStudents/" + rollbox.value)).then((snapshot) => {
    if (snapshot.exists()) {
      namebox.value = snapshot.val().NameOfStd;
      secbox.value = snapshot.val().Section;
      genbox.value = snapshot.val().Gender;
    }

    else {
      alert("No data found");
    }
  })
  .catch((error) => {
    alert("unsuccessful, error: " + error);
  })
}

function updateData() {
  update(ref(db, "TheStudents/" + rollbox.value), {
        NameOfStd: namebox.value,
        Section: secbox.value,
        Gender: genbox.value
    })
    .then(()=> {
        alert("data updated successfully");
    })
    .then((error) => {
        alert("error: " + error);
    });
}

function deleteData() {
  remove(ref(db, "TheStudents/" + rollbox.value))
    .then(()=> {
        alert("data removed successfully");
    })
    .then((error) => {
        alert("error: " + error);
    });
}

insBtn.addEventListener("click", insertData);
selBtn.addEventListener("click", selectData);
updBtn.addEventListener("click", updateData);
delBtn.addEventListener("click", deleteData);