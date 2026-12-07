document.addEventListener("DOMContentLoaded", function () {

  console.log("my code is running");

  // ---------- Tasks 1-4 ----------
  console.log(document.URL);
  console.log(document.forms[0]);

  document.title = "My Shopping List";

  var header = document.getElementById("header-title");
  header.textContent = "My Shopping List";
  header.style.backgroundColor = "navy";

  // >>> COMMIT: "Tasks 1-4: explore document, change header"

  // ---------- Tasks 5-6 ----------
  document.querySelector(".title").innerHTML = "Add <b>new</b> items";

  header.innerHTML = 'My List <span style="display:none">(secret)</span>';
  console.log(header.textContent); // "My List (secret)"
  console.log(header.innerText);   // "My List"
  // Answer: textContent returns ALL the text, including text hidden with
  // display:none. innerText only returns text that is actually visible,
  // because it takes CSS styling into account.

  // >>> COMMIT: "Tasks 5-6: innerHTML, textContent vs innerText"

  // ---------- Tasks 7-9 ----------
  var items = document.getElementsByClassName("list-group-item");
  items[1].textContent = "Eggs";

  for (var i = 0; i < items.length; i++) {
    items[i].style.color = "navy";
  }

  console.log(document.getElementsByTagName("li").length);

  // >>> COMMIT: "Tasks 7-9: list items and counting li elements"

  // ---------- Tasks 10-12 ----------
  document.querySelector("input[type='text']").placeholder = "e.g. Milk";
  document.querySelector("input[type='submit']").value = "Add";

  document.querySelector(".list-group-item:last-child").style.fontWeight = "bold";

  document.querySelectorAll("li:nth-child(odd)").forEach(function (li) {
    li.style.backgroundColor = "#f4f4f4";
  });

  // >>> COMMIT: "Tasks 10-12: placeholder, button, bold, striped list"

  // ---------- Task 13 (Bonus) ----------
  // items.forEach(...) gives: TypeError: items.forEach is not a function
  // Answer: getElementsByClassName returns an HTMLCollection, which has no
  // forEach. querySelectorAll returns a NodeList, which does.
  // Fix: convert the HTMLCollection to an array first.
  Array.from(items).forEach(function (li) {
    console.log(li.textContent);
  });

  // >>> COMMIT: "Bonus: HTMLCollection vs NodeList"

});