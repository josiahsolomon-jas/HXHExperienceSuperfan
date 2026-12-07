console.log("JavaScript is linked and ready to go!");

// use variables to make your code shorter
var cslot1 = document.getElementById("characterslot1");
var cslot2 = document.getElementById("characterslot2");
var cslot3 = document.getElementById("characterslot3");
var cslot4 = document.getElementById("characterslot4");
var vplay = document.getElementById("videoplayer");
var group1 = document.getElementById("corefour");
var group2 = document.getElementById("troupe");
var group3 = document.getElementById("ants");
var group4 = document.getElementById("family");
var mySong = document.getElementById("my-song");
var mySong2 = document.getElementById("my-song2");

// declare your functions
function resetGroups() {
  group1.classList.remove("currentclick");
  group2.classList.remove("currentclick");
  group3.classList.remove("currentclick");
  group4.classList.remove("currentclick");

  cslot1.classList.remove("transformed");
  cslot2.classList.remove("transformed");
  cslot3.classList.remove("transformed");
  cslot4.classList.remove("transformed");

  group1.classList.add("clickable3");
  group2.classList.add("clickable3");
  group3.classList.add("clickable3");
  group4.classList.add("clickable3");
}

function groupChange1() {
  resetGroups();
  cslot1.src = "images/gon-norm-bg.png";
  cslot2.src = "images/killua-norm-bg.png";
  cslot3.src = "images/kurapika-norm-bg.png";
  cslot4.src = "images/leorio-norm-bg-cropped.png";
  vplay.src =
    "https://www.youtube.com/embed/NMMvLQu1xMQ?si=5BfFOwXexwxBbv0m&autoplay=1&mute=1&controls=0&start=270";
  group1.classList.add("currentclick");
  group1.classList.remove("clickable3");
  mySong2.currentTime = 0;
  mySong2.play();
}

function groupChange2() {
  resetGroups();
  cslot1.src = "images/Uvogin-bg-remove.png";
  cslot2.src = "images/chrollo-bg-remove.png";
  cslot3.src = "images/feitan-bg-remove.png";
  cslot4.src = "images/shizuku-bg-remove.png";
  vplay.src =
    "https://www.youtube.com/embed/IZn8WkD7hZM?si=evZLGGL-Hfu2c3fJ&autoplay=1&mute=1&controls=0&start=49";
  group2.classList.add("currentclick");
  group2.classList.remove("clickable3");
  mySong2.currentTime = 0;
  mySong2.play();
}

function groupChange3() {
  resetGroups();
  cslot1.src = "images/mereum-cropped-bg.png";
  cslot2.src = "images/pitou-norm-bg.png";
  cslot3.src = "images/pouf-norm-bg.png";
  cslot4.src = "images/youpi-norm-bg.png";
  vplay.src =
    "https://www.youtube.com/embed/ptvxaXX2gik?si=h5C5Nd7-tvGna7g0&autoplay=1&mute=1&controls=0&start=360";
  group3.classList.add("currentclick");
  group3.classList.remove("clickable3");
  mySong2.currentTime = 0;
  mySong2.play();
}

function groupChange4() {
  resetGroups();
  cslot1.src = "images/silva-norm-bg.png";
  cslot2.src = "images/alluka-norm-bg.png";
  cslot3.src = "images/pinillumi-norm-bg.png";
  cslot4.src = "images/zeno-norm-bg.png";
  vplay.src =
    "https://www.youtube.com/embed/YjZqKuGid5Q?si=oBrcj2bvJhdyt4pV&autoplay=1&mute=1&controls=0&start=29";
  group4.classList.add("currentclick");
  group4.classList.remove("clickable3");
  mySong2.currentTime = 0;
  mySong2.play();
}

function character1SlotChange() {
  mySong.currentTime = 0;
  mySong.play();
  if (cslot1.src.match("images/gon-norm-bg.png")) {
    cslot1.src = "images/gon-rage-bg.png";
    cslot1.classList.add("transformed");
  }
  if (cslot1.src.match("images/Uvogin-bg-remove.png")) {
    cslot1.src = "images/uvogin-rage-bg.png";
    cslot1.classList.add("transformed");
  }
  if (cslot1.src.match("images/mereum-cropped-bg.png")) {
    cslot1.src = "images/mereum-rage-bg.png";
    cslot1.classList.add("transformed");
  }
  if (cslot1.src.match("images/silva-norm-bg.png")) {
    cslot1.src = "images/silva-rage-bg-cropped.png";
    cslot1.classList.add("transformed");
  }
}

function character2SlotChange() {
  mySong.currentTime = 0;
  mySong.play();
  if (cslot2.src.match("images/killua-norm-bg.png")) {
    cslot2.src = "images/Killua-rage-bg.png";
    cslot2.classList.add("transformed");
  }
  if (cslot2.src.match("images/chrollo-bg-remove.png")) {
    cslot2.src = "images/Chrollo-rage-bg.png";
    cslot2.classList.add("transformed");
  }
  if (cslot2.src.match("images/pitou-norm-bg.png")) {
    cslot2.src = "images/pitou-rage-bg.png";
    cslot2.classList.add("transformed");
  }
  if (cslot2.src.match("images/alluka-norm-bg.png")) {
    cslot2.src = "images/alluka-rage-bg.png";
    cslot2.classList.add("transformed");
  }
}

function character3SlotChange() {
  mySong.currentTime = 0;
  mySong.play();
  if (cslot3.src.match("images/kurapika-norm-bg.png")) {
    cslot3.src = "images/Kurapika-rage-bg.png";
    cslot3.classList.add("transformed");
  }
  if (cslot3.src.match("images/feitan-bg-remove.png")) {
    cslot3.src = "images/feitan-rage-bg.png";
    cslot3.classList.add("transformed");
  }
  if (cslot3.src.match("images/pouf-norm-bg.png")) {
    cslot3.src = "images/pouf-rage-bg.png";
    cslot3.classList.add("transformed");
  }
  if (cslot3.src.match("images/pinillumi-norm-bg.png")) {
    cslot3.src = "images/illumi-rage-bg.png";
    cslot3.classList.add("transformed");
  }
}

function character4SlotChange() {
  mySong.currentTime = 0;
  mySong.play();
  if (cslot4.src.match("images/leorio-norm-bg-cropped.png")) {
    cslot4.src = "images/garbage-bg.png";
    cslot4.classList.add("transformed");
  }
  if (cslot4.src.match("images/shizuku-bg-remove.png")) {
    cslot4.src = "images/shizuku-rage-bg.png";
    cslot4.classList.add("transformed");
  }
  if (cslot4.src.match("images/youpi-norm-bg.png")) {
    cslot4.src = "images/youpi-rage-bg.png";
    cslot4.classList.add("transformed");
  }
  if (cslot4.src.match("images/zeno-norm-bg.png")) {
    cslot4.src = "images/zeno-rage-bg.png";
    cslot4.classList.add("transformed");
  }
}
