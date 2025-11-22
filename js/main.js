let stars = document.getElementById('stars');
let moon = document.getElementById('moon');
let mountains3 = document.getElementById('mountains3');
let mountains4 = document.getElementById('mountains4');
let river = document.getElementById('river');
let pngwing = document.getElementById('pngwing');
let mountains7 = document.getElementById('mountains7');
let SkavaAir = document.querySelector('.SkavaAir');

window.onscroll = function () {
    let value = scrollY; 
    stars.style.left = value + "px";
    moon.style.top = value * 3 + "px";
    mountains3.style.top = value * 2 + "px";
    mountains4.style.top = value * 1.5+ "px";
    river.style.top = value + "px";
    pngwing.style.left = value + "px";
    SkavaAir.style.fontSize = value + "px";
    if (scrollY >= 92) {
        SkavaAir.style.fontSize = 92 + "px";
        SkavaAir.style.position = 'fixed';
    
        if (scrollY >=432) {
           SkavaAir.style.display = 'none';
        }
        else{
            SkavaAir.style.display = 'block';
        }
    }
    if (scrollY >= 184) {
        document.querySelector('.main').style.background = 'linear-gradient(#200016, #7d99ff)'

      
}
    else {
            // document.querySelector('.main').style.background = 'linear-gradient(#200016,#10001f)'

    }
      
    
    }

    document.querySelector(".search-btn").addEventListener("click", () => {
    const fields = document.querySelectorAll(".field input");

    const data = {
        from: fields[0].value,
        to: fields[1].value,
        departure: fields[2].value,
        return: fields[3].value,
        passengers: fields[4].value
    };

    console.log("Flight Search:", data);
});
// _________________________________
const cards = document.querySelectorAll(".addon-card");
const modal = document.getElementById("addon-modal");
const modalTitle = document.getElementById("modal-title");
const modalDesc = document.getElementById("modal-desc");
const closeBtn = document.getElementById("modal-close");

cards.forEach(card => {
  card.addEventListener("click", () => {
    modalTitle.textContent = card.dataset.title;
    modalDesc.textContent = card.dataset.desc;

    modal.style.display = "flex";
  });
});

closeBtn.addEventListener("click", () => {
  modal.style.display = "none";
});

modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
  }
});

