console.log("Preload running...");

// loop through all the content you want to preload
var images = [];
function preload() {
  for (var i = 0; i < arguments.length; i++) {
    images[i] = new Image();
    images[i].src = preload.arguments[i];
  }
}

// images and sounds
preload(
  "images/gon-rage-bg.png",
  "images/Killua-rage-bg.png",
  "images/Kurapika-rage-bg.png",
  "images/garbage-bg.png",
  "images/uvogin-rage-bg.png",
  "images/Chrollo-rage-bg.png",
  "images/feitan-rage-bg.png",
  "images/shizuku-rage-bg.png",
  "images/mereum-rage-bg.png",
  "images/pitou-rage-bg.png",
  "images/pouf-rage-bg.png",
  "images/youpi-rage-bg.png",
  "images/silva-rage-bg-cropped.png",
  "images/alluka-rage-bg.png",
  "images/illumi-rage-bg.png",
  "images/zeno-rage-bg.png"
);
