const themeIcon = document.querySelector("#theme-icon");
const themeLabel = document.querySelector("#theme-label");
const themeToggle = document.querySelector("#theme-toggle");
themeToggle.addEventListener("click", function(){
document.body.classList.toggle("light-mode");

if (document.body.classList.contains("light-mode")){
  themeLabel.textContent = "DARK";
  themeIcon.src = "svg/Theme Icon (1).svg";
  
} else{
  themeLabel.textContent = "LIGHT";
  themeIcon.src = "svg/Theme icon.svg";
}
  
});
