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


const timeline = document.getElementById("timeline");

for(const stop of stops){
    timeline.innerHTML += `
        <article class="timeline-row">
            <div class="did-box">
                <p class="timeline-data">${stop.date}</p>
                <h3>${stop.name}</h3>
                <p>${stop.did}</p>
                ${stop.photo ? `<img class="timeline-photo" src="${stop.photo}" alt="${stop.name}">` : ""}
            </div>
            <div class="got-box">
                <p>${stop.got}</p>
            </div>
        </article>
    `;
}