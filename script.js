let h3 = document.querySelector("h3");
let btn = document.querySelector("button");
let isFriend = false;

btn.addEventListener("click", function () {
  if (isFriend) {
    btn.innerText = "Add Friend";
    h3.innerText = "Stranger";
    isFriend = false;
  } else {
    btn.innerText = "Unfriend";
    h3.innerText = "Friend";
    isFriend = true;
  }
});
