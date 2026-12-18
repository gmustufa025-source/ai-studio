let photo = document.getElementById("photo");
let upload = document.getElementById("upload");
let currentFilter = "none";

// Photo upload hogi
upload.onchange = function(e){
  let file = e.target.files[0];
  if(file){
    photo.src = URL.createObjectURL(file);
    document.getElementById("hint").innerText = "Ho gaya! Ab neeche se style choose karo 👇";
  }
}

// Filter lagayega - Yahi asal AI wala jadoo hai
function setFilter(type){
  // Sab buttons se active hatao
  document.querySelectorAll(".filters button").forEach(b => b.classList.remove("active"));
  event.target.classList.add("active");

  if(type === "original"){
    photo.style.filter = "none";
    currentFilter = "none";
  }
  if(type === "cartoon"){
    photo.style.filter = "saturate(1.8) contrast(1.2) brightness(1.05)";
    currentFilter = "saturate(1.8) contrast(1.2) brightness(1.05)";
  }
  if(type === "sketch"){
    photo.style.filter = "grayscale(1) contrast(1.6) brightness(1.15)";
    currentFilter = "grayscale(1) contrast(1.6) brightness(1.15)";
  }
  if(type === "neon"){
    photo.style.filter = "hue-rotate(270deg) saturate(3) contrast(1.3) brightness(1.1)";
    currentFilter = "hue-rotate(270deg) saturate(3) contrast(1.3) brightness(1.1)";
  }
  if(type === "old"){
    photo.style.filter = "sepia(1) contrast(1.1) brightness(0.95)";
    currentFilter = "sepia(1) contrast(1.1) brightness(0.95)";
  }
  if(type === "bw"){
    photo.style.filter = "grayscale(1) contrast(1.2)";
    currentFilter = "grayscale(1) contrast(1.2)";
  }
}

// Download karega - filter ke saath
function downloadPhoto(){
  let canvas = document.createElement("canvas");
  let ctx = canvas.getContext("2d");
  canvas.width = photo.naturalWidth;
  canvas.height = photo.naturalHeight;
  ctx.filter = currentFilter;
  ctx.drawImage(photo, 0, 0, canvas.width, canvas.height);
  let link = document.createElement("a");
  link.download = "ai-photo.png";
  link.href = canvas.toDataURL("image/png");
  link.click();
  alert("Photo Download Ho Gayi! 🎉 Status par lagao!");
}