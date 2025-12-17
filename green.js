// Menu toggle
const menuToggle2=document.getElementById("menuToggle");
const navList2=document.getElementById("navList");
menuToggle2.addEventListener("click", ()=> navList2.classList.toggle("active"));

// Load green tasks
fetch("green-data.json")
.then(res=>res.json())
.then(data=>{
  const container=document.getElementById("greenTasks");
  data.tasks.forEach(task=>{
    const box=document.createElement("div");
    box.classList.add("box");
    box.innerHTML=`<p><strong>${task.title}</strong></p><p>${task.description}</p><p>Points: ${task.points}</p>`;
    container.appendChild(box);
  });
})
.catch(err=>console.log(err));
