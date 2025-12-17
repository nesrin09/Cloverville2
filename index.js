// Menu toggle for mobil
const menuToggle = document.getElementById("menuToggle");
const navList = document.getElementById("navList");
menuToggle.addEventListener("click", ()=> navList.classList.toggle("active"));

// Load about content
fetch("index-data.json")
.then(res=>res.json())
.then(data=>{
  const about=document.getElementById("aboutText");
  let html=`<h2>${data.title}</h2>`;
  data.paragraphs.forEach(p=> html+=`<p>${p}</p>`);
  about.innerHTML=html;
})
.catch(err=>console.log("Error:", err));
