// for journey
const stops = [
    {
        date: "Dec 2026",
        name: "Harvest",
        did: "Built SALENT, a 2D survival platformer for the HackClub Harvest game jam.",
        got: "got nothing :( but got into top 50 :D",
        photo: "assets/photos/harvest.png"
    },
    {
        date: "Nov 2026",
        name: "Haven",
        did: "Built Margin Ghost, a a puzzle platformer set inside a grid notebook with drawing platform as main element for the Haven game jam.",
        got: "t-shirt, stickers, plushie, and lots of food",
        photo: "assets/photos/haven.jpeg"
    },
    {
        date: "Nov 2026",
        name: "Pixl",
        did: "made Fix.exe a browser game where you are a repair technician customer post jobs you take them and complete the task and earn money, made as project for Pixl",
        got: "$33 grant card for an 8BitDo Ultimate 2C controller, $10 hardware grant, $5 chrome publisher grant.(crazy stuff ik :D )",
        photo: "assets/photos/pixl.png"
    }
];

const popup = document.getElementById("popup");
const popupContent = document.getElementById("popup-content");
const closeButton = document.getElementById("popup-close");
const menu = document.getElementById("menu");
const mapImage = document.querySelector(".map img");
const journeyClose = document.querySelector("#journey .titlebar a");


function showStop(stop){
    menu.hidden = true;
    popupContent.innerHTML = `
        <h2>${stop.name}</h2>
        <p class="timeline-date">${stop.date}</p>
        <p>${stop.did}</p>
        <p>${stop.got}</p>
        ${stop.photo ? `<img src="${stop.photo}" alt="${stop.name}">`: ""}
    `;
    popup.hidden = false;
}

const levels = document.querySelectorAll(".level");

for(const level of levels){
    level.addEventListener("click", () => {
        menu.hidden = true;
        const monthStops = stops.filter(stop => stop.date === level.dataset.date);
        if(monthStops.length === 1){
            showStop(monthStops[0]);
        }
        else if (monthStops.length > 1){
            menu.style.left = level.style.left;
            menu.style.top = level.style.top;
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
            menu.style.left = level.style.left;
            menu.style.top = level.style.top;
            menu.textContent = "coming soon";
            menu.hidden = false;
        }
    });
}

closeButton.addEventListener("click",() => {
    popup.hidden = true;
});

mapImage.addEventListener("click",() => {
    menu.hidden = true;
});

journeyClose.addEventListener("click", () => {
    menu.hidden = true;
    popup.hidden = true;
});