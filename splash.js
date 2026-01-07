// After 1 second, fade out and go to home page
setTimeout(() => {
  document.body.classList.add("fade-out");

  setTimeout(() => {
    window.location.replace("home.html");
  }, 400); // wait for fade animation

}, 2000); // 1 second splash
