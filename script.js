let toogle = document.querySelector(".toogle");
let menu = document.querySelector(".menu");
let khann = document.querySelectorAll(".khann");

toogle.addEventListener("click", function () {
  menu.classList.toggle("active");
});

khann.forEach(mq => {
  mq.addEventListener("mouseover", () => {
    mq.stop();
  });

  mq.addEventListener("mouseout", () => {
    mq.start();
  });
});
