// for journey
const stops = [
    {
        date: "Dec 2026",
        name: "Harvest",
        did: "Built SALENT, a 2D survival platformer for the Hack Club Harvest game jam.",
        got: "got nothing :( but got into top 50 :D",
        didPhotos: [
            "assets/photos/harvest.png",
            "assets/photos/harvest1.png",
            "assets/photos/harvest2.png"
        ],
        gotPhotos: ["assets/photos/harvest3.png"]
    },
    {
        date: "Nov 2026",
        name: "Haven",
        did: "Built Margin Ghost, a puzzle platformer for the Haven game jam, set inside a grid notebook with drawing platforms as its main element.",
        got: "t-shirt, stickers, plushie, and lots of food",
        didPhotos: [
            "assets/photos/haven.jpeg",
            "assets/photos/haven1.jpeg"
        ],
        gotPhotos: ["assets/photos/havengot.jpeg", "assets/photos/havengot1.jpeg", "assets/photos/havengot2.jpeg"]
    },
    {
        date: "Nov 2026",
        name: "Pixl",
        did: "made Fix.exe a browser game where you are a repair technician customer post jobs you take them and complete the task and earn money, made as project for Pixl",
        got: "$33 grant card for an 8BitDo Ultimate 2C controller, $10 hardware grant, $5 chrome publisher grant.(crazy stuff ik :D )",
        didPhotos: ["assets/photos/pixl.png","assets/photos/pixl1.png"],
        gotPhotos: [
            "assets/photos/pixlgot.png",
            "assets/photos/controller.jpeg"
        ]
    }
];

const popup = document.getElementById("popup");
const popupContent = document.getElementById("popup-content");
const menu = document.getElementById("menu");
const mapImage = document.querySelector(".map img");
const journeyClose = document.querySelector("#journey .titlebar a");


function makeSlider(frame, photos){
    if(photos.length === 0){
        frame.remove();
        return;
    }
    let spot = 0;
    const image = document.createElement("img");
    image.src = photos[spot];
    image.alt = "Event photo";
    frame.appendChild(image);
    
    if(photos.length === 1){
        return;
    }

    const controls = document.createElement("div");
    controls.className = "slider-controls";
    const backButton = document.createElement("button");
    backButton.type="button";
    backButton.className="slider-arrow";
    backButton.textContent= "←";
    const count = document.createElement("span");
    count.className="slider-count";
    const nextButton = document.createElement("button");
    nextButton.type="button";
    nextButton.className="slider-arrow";
    nextButton.textContent = "→";

    function updatePhoto(){
        image.src = photos[spot];
        count.textContent = `${spot + 1} / ${photos.length}`;
    }

    backButton.addEventListener("click", () => {
        spot = (spot - 1 + photos.length) % photos.length;
        updatePhoto();
    });

    nextButton.addEventListener("click", () =>{
        spot = (spot + 1) % photos.length;
        updatePhoto();
    });

    controls.append(backButton, count, nextButton);
    frame.appendChild(controls);
    updatePhoto();
}

function showStop(stop){
    menu.hidden = true;
    popupContent.innerHTML = `
        <div class="popup-title">
            <div>
                <h2>${stop.name}</h2>
                <p class="stop-date">${stop.date}</p>
            </div>
            <button id="popup-close" type="button">[x]</button>
        </div>
        <div class="stop-boxes">
            <section class="stop-box">
                <div class="box-heading did-heading">what i did</div>
                <div class="frame" id="did-frame"></div>
                <p>${stop.did}</p>
            </section>

            <section class="stop-box">
                <div class="box-heading got-heading">what i got</div>
                <div class="frame" id="got-frame"></div>
                <p>${stop.got}</p>
            </section>
        </div>
    `;
    makeSlider(document.getElementById("did-frame"), stop.didPhotos);
    makeSlider(document.getElementById("got-frame"), stop.gotPhotos);
    popup.hidden = false;
    
    document.getElementById("popup-close").addEventListener("click",() => {
        popup.hidden = true;
    });
}

const levels = document.querySelectorAll(".level");

for(const level of levels){
    level.addEventListener("click", () => {
        menu.hidden = true;
        const monthStops = stops.filter(stop => stop.date === level.dataset.date);
        menu.style.left = level.style.left;
        menu.style.top = level.style.top;
        if(monthStops.length === 1){
            showStop(monthStops[0]);
        }
        else if (monthStops.length > 1){
            menu.innerHTML = monthStops.map(stop => `
                <button class="stop-choice"  type="button" data-name="${stop.name}">
                    ${stop.name}
                </button>       
            `).join("");
            menu.hidden = false;
            const choices = menu.querySelectorAll(".stop-choice");
            
            for(const choice of choices){
                choice.addEventListener("click", () => {
                    const stop = monthStops.find(stop => stop.name === choice.dataset.name);
                    showStop(stop);
                });
            }
        }
        else{
            menu.textContent = "coming soon";
            menu.hidden = false;
        }
    });
}

mapImage.addEventListener("click",() => {
    menu.hidden = true;
});

journeyClose.addEventListener("click", () => {
    menu.hidden = true;
    popup.hidden = true;
});