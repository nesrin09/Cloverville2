// Menu toggle
const menuToggle3=document.getElementById("menuToggle");
const navList3=document.getElementById("navList");
menuToggle3.addEventListener("click", ()=> navList3.classList.toggle("active"));

// Load exchange tasks
fetch("exchange-data.json")
.then(res=>res.json())
.then(data=>{
  const container=document.getElementById("exchangeTasks");
  data.tasks.forEach(task=>{
    const box=document.createElement("div");
    box.classList.add("box");
    box.innerHTML=`<p><strong>${task.title}</strong></p><p>${task.description}</p><p>Points: ${task.points}</p>`;
    container.appendChild(box);
  });
})
.catch(err=>console.log(err));
