// ==================== PRODUCTS ====================
const products = [
  { name:"necklace 1", price:"15dt", img:"https://scontent.ftun15-1.fna.fbcdn.net/v/t1.15752-9/654952036_910954525061358_5007681503984984818_n.jpg?stp=dst-jpg_s960x960_tt6&_nc_cat=107&ccb=1-7&_nc_sid=9f807c&_nc_ohc=1-pJk-ne_KQQ7kNvwFy7WjX&_nc_oc=AdragYtKI-ZEpISS4GI8lmlE7-LF-Qcf440A5nx0HRt3k9H7abu0Dcmz09Glb7ZihWI&_nc_zt=23&_nc_ht=scontent.ftun15-1.fna&_nc_ss=7a32e&oh=03_Q7cD4wH2FFzQWialzu8EeAO5W-eJDF2B4hw1eNTJaVB-uKV4eg&oe=69EDFD51" },
  { name:"necklace 2", price:"15dt", img:"https://scontent.ftun15-1.fna.fbcdn.net/v/t1.15752-9/654097432_763446706760178_2945356387485804085_n.jpg?stp=dst-jpg_s960x960_tt6&_nc_cat=111&ccb=1-7&_nc_sid=9f807c&_nc_ohc=ysqG5w4MMuIQ7kNvwErc4_k&_nc_oc=AdqONKnBKrDpjfJB0u1IRSSoRTJr6_bDV4Xx3lBbueilATauWZf-zuhPZrpF4NfAblU&_nc_zt=23&_nc_ht=scontent.ftun15-1.fna&_nc_ss=7a3a8&oh=03_Q7cD4wGddBcYWRa2aXb33msqNa9RaohQCuZJrdR2miEacvApUg&oe=69EDD6D7" },
  { name:"necklace 3", price:"15dt", img:"https://scontent.ftun15-1.fna.fbcdn.net/v/t1.15752-9/654476188_1746467670095456_1127275148497743770_n.jpg?stp=dst-jpg_s960x960_tt6&_nc_cat=100&ccb=1-7&_nc_sid=9f807c&_nc_ohc=qBzYs2F69I8Q7kNvwEgBjAF&_nc_oc=Adpo4X0UeYQAaOu-MATBbhXQdgog8ibTJxWg87EBRg2h7fHNRHShSHmUVKt83IYcr5s&_nc_zt=23&_nc_ht=scontent.ftun15-1.fna&_nc_ss=7a32e&oh=03_Q7cD4wG0srN5caSj-PiutSeTu8eEtgc_2FPDx9SYeXZUMI8Ugw&oe=69EDD5E9" },
  { name:"necklace 4", price:"15dt", img:"https://scontent.ftun15-1.fna.fbcdn.net/v/t1.15752-9/657409411_2010927846202774_2580043787440103945_n.jpg?stp=dst-jpg_s960x960_tt6&_nc_cat=108&ccb=1-7&_nc_sid=9f807c&_nc_ohc=Qg1Qkg2QA9IQ7kNvwEz9P4s&_nc_oc=Adrm48Obvm_Wh7asLFPFzc-7x_T-shJOfETrXFwU6HpR1U0xgeUSLXDhGXomXjcV3BA&_nc_zt=23&_nc_ht=scontent.ftun15-1.fna&_nc_ss=7a32e&oh=03_Q7cD4wHCn7zhq678R7cRucFDJbYJTT9bFfWQOZshPXCFOxTOWw&oe=69EDEBD9" },
  { name:"necklace 5", price:"15dt", img:"https://scontent.ftun15-1.fna.fbcdn.net/v/t1.15752-9/656868237_960851619955543_2308316610854119675_n.jpg?stp=dst-jpg_s960x960_tt6&_nc_cat=102&ccb=1-7&_nc_sid=9f807c&_nc_ohc=2sEafXEin4MQ7kNvwHCcFjw&_nc_oc=Adpx9mh4enaTCmBvnJc6fGoDXOgEMrLX0NppOBmtYP0ACSRlOgrHc3R6V48XJInKysY&_nc_zt=23&_nc_ht=scontent.ftun15-1.fna&_nc_ss=7a32e&oh=03_Q7cD4wGtpzEBq9-Y3fdHbeVLndWd2rAP-nFCgqpPTKVLYwTSpg&oe=69EDFDC0" },
  { name:"necklace 6", price:"15dt", img:"https://scontent.ftun15-1.fna.fbcdn.net/v/t1.15752-9/657826667_1601568694485073_1510209365147957940_n.jpg?stp=dst-jpg_s960x960_tt6&_nc_cat=102&ccb=1-7&_nc_sid=9f807c&_nc_ohc=PpWQACIag5wQ7kNvwEnWelQ&_nc_oc=AdoBuG_H0OQXQYPZvhtYcA20a5Y80Dc6LsifVNWNHsEQRzC4LC6K2X7PiQetcLwrzaE&_nc_zt=23&_nc_ht=scontent.ftun15-1.fna&_nc_ss=7a32e&oh=03_Q7cD4wEsQmQtIAOw-QXBZTnRv_jnpLZfHoB9z7PicUzWgXIVSg&oe=69EDE71C" },
  { name:"necklace 7", price:"15dt", img:"https://scontent.ftun15-1.fna.fbcdn.net/v/t1.15752-9/655146615_1293462139555288_4984592588025932030_n.jpg?stp=dst-jpg_s960x960_tt6&_nc_cat=101&ccb=1-7&_nc_sid=9f807c&_nc_ohc=LtnUCIfwcyIQ7kNvwHnm8Nc&_nc_oc=Adp8Fp-uFBzBIyqkmmBPaYxpmWtgVGC6yRaMLZpW0tZTWjqPMU8EfuSyRcFaDGE_XJU&_nc_zt=23&_nc_ht=scontent.ftun15-1.fna&_nc_ss=7a32e&oh=03_Q7cD4wE9lvZvLPsnU6msmiK2awVq3XBTNnUQv9isi9OznWAtlA&oe=69EDEA26" },
  { name:"necklace 8", price:"15dt", img:"https://scontent.ftun15-1.fna.fbcdn.net/v/t1.15752-9/655969270_4425485314360333_3400385381800387803_n.jpg?stp=dst-jpg_s960x960_tt6&_nc_cat=111&ccb=1-7&_nc_sid=9f807c&_nc_ohc=FDHQqv8BQYkQ7kNvwGHpI6a&_nc_oc=AdpbeT88dqSCPB7oXIi5qV7dZ8Ef0w_deZja0iEw7qGdiXfMF57j4-1auLktmUEg5gU&_nc_zt=23&_nc_ht=scontent.ftun15-1.fna&_nc_ss=7a32e&oh=03_Q7cD4wEJcQzj1ELV3bP3FxjbKg8N9WC41N4XWMtzEz3JUDHBhw&oe=69EE01E3" },
  { name:"necklace 9", price:"15dt", img:"https://scontent.ftun15-1.fna.fbcdn.net/v/t1.15752-9/648920318_1390176689819418_5622187372886467046_n.jpg?stp=dst-jpg_s960x960_tt6&_nc_cat=102&ccb=1-7&_nc_sid=9f807c&_nc_ohc=QCQISFqpbgoQ7kNvwFyPcdt&_nc_oc=AdoNqtc6Wzig3rMzwuXVlriOzJaufbk2cAjqZUH8JWpJRjp5kbg-SvOGBzABgCHb1Ec&_nc_zt=23&_nc_ht=scontent.ftun15-1.fna&_nc_ss=7a32e&oh=03_Q7cD4wEq4pVKhNFq7Mil99ElbvMSfTJInAut_xvtA0vgI199_Q&oe=69EDDEBF" },
  { name:"necklace 10", price:"15dt", img:"https://scontent.ftun15-1.fna.fbcdn.net/v/t1.15752-9/650144285_1379476553937218_350205772747896111_n.jpg?stp=dst-jpg_s960x960_tt6&_nc_cat=102&ccb=1-7&_nc_sid=9f807c&_nc_ohc=xrcEjJsDtq0Q7kNvwEnUEHZ&_nc_oc=AdoCrrDyjK-VT2S3BWXE9wUohUiuHZp2ZEI7OKkK3q1uRJx_5Vq1d0BQWN3DrApKTac&_nc_zt=23&_nc_ht=scontent.ftun15-1.fna&_nc_ss=7a32e&oh=03_Q7cD4wF57NP1wcaBhB3KQOWaDG6Dnsuk0uVAqj8NLgiuqhSVAg&oe=69EDE448" },
  { name:"necklace 11", price:"15dt", img:"https://scontent.ftun15-1.fna.fbcdn.net/v/t1.15752-9/648533384_2622293744808708_625317184471688679_n.jpg?stp=dst-jpg_s960x960_tt6&_nc_cat=101&ccb=1-7&_nc_sid=9f807c&_nc_ohc=kZKmmxRr0HIQ7kNvwFzY1vt&_nc_oc=Ado64hIePhco45uGL40aZFzzsDzm93kYdxVbZ7LEJ6DV8dRsOgbCocH4-vO6qxxYCic&_nc_zt=23&_nc_ht=scontent.ftun15-1.fna&_nc_ss=7a32e&oh=03_Q7cD4wGmbJi008PqEg-RYiDrbAJu6X2O7F1JSKZpylMe-ktWaA&oe=69EDEF57" },
  { name:"necklace 12", price:"15dt", img:"https://scontent.ftun15-1.fna.fbcdn.net/v/t1.15752-9/654516238_26443934395261345_2488637064266238874_n.jpg?stp=dst-jpg_s960x960_tt6&_nc_cat=111&ccb=1-7&_nc_sid=9f807c&_nc_ohc=NWgcIMNYVugQ7kNvwHAeU_Z&_nc_oc=Adr96joq59GuEoKuOqTrwhIKSEKs0Dr0p3Qrsj1_ToshuejVzSvEaznIPy2e8IpKpuU&_nc_zt=23&_nc_ht=scontent.ftun15-1.fna&_nc_ss=7a32e&oh=03_Q7cD4wESF2WLNWmoOxZ3c8sJG3LOghv8N97VRsVnBuZkLgRuyg&oe=69EE06EF" },
  { name:"necklace 13", price:"15dt", img:"https://scontent.ftun15-1.fna.fbcdn.net/v/t1.15752-9/651015092_4407837446128659_5761321914389035163_n.jpg?stp=dst-jpg_s960x960_tt6&_nc_cat=101&ccb=1-7&_nc_sid=9f807c&_nc_ohc=EIZsg7SjaDwQ7kNvwH5quH_&_nc_oc=Ado32DD3F1gOrouiwZDLWvPit4I0mRmYWgEGLCHyfdTDR46nMWkmHj3nF7ESN6bNQp8&_nc_zt=23&_nc_ht=scontent.ftun15-1.fna&_nc_ss=7a32e&oh=03_Q7cD4wGnq0MMZXXph5IYpzcTnoBj-wBMHIhii6E3HL-YeGAKXw&oe=69EDE2D1" },
  { name:"necklace 14", price:"15dt", img:"https://scontent.ftun15-1.fna.fbcdn.net/v/t1.15752-9/655099331_1249972860564256_517809296493912903_n.jpg?stp=dst-jpg_s960x960_tt6&_nc_cat=109&ccb=1-7&_nc_sid=9f807c&_nc_ohc=bjMBy0VpF9EQ7kNvwFvNT5M&_nc_oc=AdrJCQ9jLhZTxV6M9H8vgeIzc00bCV59_LQaloXJ85Zbd8j1jO1x8jUseWzcTlq0JzE&_nc_zt=23&_nc_ht=scontent.ftun15-1.fna&_nc_ss=7a32e&oh=03_Q7cD4wEh5-QpiqS6ZwDK6SwJ-sFFJ-GZI4BFf-HFnPlPYCwqJQ&oe=69EE0569" },
  { name:"necklace 15", price:"15dt", img:"https://scontent.ftun15-1.fna.fbcdn.net/v/t1.15752-9/652135755_4431890573709341_8259558899991194848_n.jpg?stp=dst-jpg_s960x960_tt6&_nc_cat=106&ccb=1-7&_nc_sid=9f807c&_nc_ohc=YdhlD8fvFAAQ7kNvwG9N_UB&_nc_oc=AdpvY3n6rriNEvWLnJSMW2C012uHadOBLA-UHabP1mbTY_LQw7QwDq8j4XzFp-1Y8to&_nc_zt=23&_nc_ht=scontent.ftun15-1.fna&_nc_ss=7a32e&oh=03_Q7cD4wGU-xFVGnW5LQ71_M-Mi8JEI12B24a0BsqFQfyngeTJlQ&oe=69EDEECC" }
];

// ==================== ENTER BUTTON ====================
const enterBtn = document.getElementById("enterBtn");
const landing = document.getElementById("landing");
const shop = document.getElementById("shop");

enterBtn.onclick = () => {
  landing.style.display = "none";
  shop.style.display = "block";
};

// ==================== GALLERY ====================
const gallery = document.getElementById("gallery");

products.forEach(p => {
  const card = document.createElement("div");
  card.className = "card";
  card.innerHTML = `
    <img src="${p.img}">
    <h3>${p.name}</h3>
    <p>${p.price}</p>
    <button onclick="add('${p.name}')">Add</button>
  `;
  gallery.appendChild(card);
});

// ==================== CART ====================
const cart = [];
const cartBox = document.getElementById("cartBox");

function add(name){
  let item = cart.find(i=>i.name===name);
  if(item) item.q++;
  else cart.push({name,q:1});
  showCart();

  // Automatic Instagram message to sa.love_33
  const message = encodeURIComponent(`Hello! I want to buy ${name}`);
  window.open(`https://www.instagram.com/sa.love_33?text=${message}`, "_blank");
}

function showCart(){
  cartBox.innerHTML = "<h3>Your Cart</h3>";
  if(cart.length===0){
    cartBox.innerHTML += "<p>Empty</p>";
  } else {
    cart.forEach((item,i)=>{
      cartBox.innerHTML += `
        <p>${item.name} x ${item.q}</p>
        <button onclick="plus(${i})">➕</button>
        <button onclick="minus(${i})">➖</button>
      `;
    });
  }
}

function plus(i){
  cart[i].q++;
  showCart();
}

function minus(i){
  cart[i].q--;
  if(cart[i].q<=0) cart.splice(i,1);
  showCart();
}

// ==================== CART TOGGLE ====================
const cartBtn = document.getElementById("cartBtn");
cartBtn.onclick = () => 
  cartBox.style.display = cartBox