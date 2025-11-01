function openWindow(id) {
  document.getElementById(id).classList.add("show");
}

function closeWindow(id) {
  document.getElementById(id).classList.remove("show");
}

// New functions for the configuration-style external link windows
function openExternalLinkWindow(id) {
  // Ensure all external link windows are closed before showing a new one
  document.querySelectorAll(".external-link-window").forEach((window) => {
    window.classList.remove("show");
  });
  document.getElementById(id).classList.add("show");
}

function closeExternalLinkWindow(id) {
  document.getElementById(id).classList.remove("show");
}

// Make standard windows draggable
let draggedWindow = null,
  offsetX,
  offsetY;

// Only select window headers for standard, draggable windows
document
  .querySelectorAll(".window:not(.external-link-window) .window-header")
  .forEach((header) => {
    header.addEventListener("mousedown", (e) => {
      draggedWindow = header.parentElement;
      offsetX = e.clientX - draggedWindow.offsetLeft;
      offsetY = e.clientY - draggedWindow.offsetTop;
      document.addEventListener("mousemove", drag);
      document.addEventListener("mouseup", stopDrag);
    });
  });

function drag(e) {
  if (draggedWindow) {
    draggedWindow.style.left = e.clientX - offsetX + "px";
    draggedWindow.style.top = e.clientY - offsetY + "px";
  }
}

function stopDrag() {
  document.removeEventListener("mousemove", drag);
  document.removeEventListener("mouseup", stopDrag);
  draggedWindow = null;
}

// Contact Form
document.querySelectorAll("form").forEach((form) => {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Message sent! ✅");
    form.reset();
  });
});
