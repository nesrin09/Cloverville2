// Menu toggle
const menuToggle4=document.getElementById("menuToggle");
const navList4=document.getElementById("navList");
menuToggle4.addEventListener("click", ()=> navList4.classList.toggle("active"));

// Load common points and rewards
fetch("data.json")
.then(res=>res.json())
.then(data=>{
  document.getElementById("commonPoints").innerHTML=`<p>Common points: ${data.commonPoints}</p>`;
  const rewardsContainer=document.getElementById("rewards");
  data.rewards.forEach(r=>{
    const box=document.createElement("div");
    box.classList.add("box");
    box.innerHTML=`<p><strong>${r.name}</strong></p><p>${r.points} points</p>`;
    rewardsContainer.appendChild(box);
  });
})
.catch(err=>console.log(err));
