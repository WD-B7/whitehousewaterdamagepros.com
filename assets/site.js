(function () {
  var toggle = document.querySelector(".navtoggle");
  var nav = document.getElementById("navlinks");
  if (!toggle || !nav) return;
  toggle.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  });
  var buttons = document.querySelectorAll(".dropbtn");
  for (var i = 0; i < buttons.length; i++) {
    buttons[i].addEventListener("click", function (e) {
      var wrap = e.currentTarget.parentNode;
      var open = wrap.classList.toggle("open");
      e.currentTarget.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }
})();
