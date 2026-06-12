        const toggleButton = document.getElementById('modeToggle');
        const body = document.body;

        const savedTheme = localStorage.getItem('theme');
        if(savedTheme === 'dark') {
            body.classList.add('dark-mode');
            toggleButton.textContent = 'Light Mode';
        } else {
            body.classList.add('light-mode');
            toggleButton.textContent = 'Dark Mode';
        }

        toggleButton.addEventListener('click', () => {
            if(body.classList.contains('dark-mode')) {
                body.classList.replace('dark-mode', 'light-mode');
                toggleButton.textContent = 'Dark Mode';
                localStorage.setItem('theme', 'light');
            } else {
                body.classList.replace('light-mode', 'dark-mode');
                toggleButton.textContent = 'Light Mode';
                localStorage.setItem('theme', 'dark')
            }
        })

let team = document.getElementById("team-structure")
let counter = 0;
let teamBuilder = `
        <h1>Unsere Teamstruktur</h1>

        <div id="Head">
            <h2 id="head2" class="i">Head</h2>
            <div id="headmember">
                <div id="headmember1">
                    <img id="img-head" src="../../img/pfp/head.png" alt="Pfp Head-01 member">
                    <p id="headlabel">Head-member</p>
                </div>
            </div>
        </div>

            <div id="Developer">
            <h2 id="devhead2" class="i">Development</h2>
            <div id="dev-member">
                <div id="developer1">
                    <img id="img-dev" src="../../img/pfp/head.png" alt="Pfp Dev-01 member">
                    <p id="devlabel">Develop-member</p>
                </div>
            </div>
        </div>
        `


function editMode() {
    counter++;
    if(counter % 2 == 1) {
        document.getElementById("team-structure").style.display = "none"
        document.getElementById("editMenu").style.display = "block"
    } else {
        document.getElementById("team-structure").style.display = "block"
        document.getElementById("editMenu").style.display = "none"
    }

    loadUserToRemove()
}

let teamStorage = {

    Head: [
        { id: "001", name: "Head-member"},
    ],
    Projektleitung: [
        { id: "001", name: "Projektleitung"},
    ],
    Teamleitung: [
        { id: "001", name: "Teamleitung"},
    ],
    Developerabteilung: [
        { id: "001", name: "Dev-member"},
    ],
}

let categoryMap = {
    Head: "head",
    Projektleitung: "pl",
    Teamleitung: "tl",
    Developerabteilung: "dev",
}


function loadUserToRemove() {
    let baustein = ""

    Object.keys(teamStorage).forEach(group => {
        teamStorage[group].forEach((member, index) => {
            baustein += `<option value="${group}|${index}">${member.name} | [${group}]</option>`
        })
    })

    document.getElementById("remove").innerHTML = baustein
}

function addUserToGroup(category, name) {
    if(name.length == 0) {return alert("Name zu kurz");}
     else if(name.length > 20) { return alert("Name zu lange");}

    if(!teamStorage[category]) {teamStorage[category] = []}

    let newID = String(Date.now());

    teamStorage[category].push({
        id: newID,
        name: name,
    });

    renderUser(category)
    loadUserToRemove()
    editMode()
}

function renderAllUsers() {
    Object.keys(teamStorage).forEach(group => renderUser(group))
}

function renderUser(category) {
    let prefix = categoryMap[category];
    let parent = document.getElementById(prefix + "-member");
    if(!parent) return;

    parent.innerHTML = ""

    let members = teamStorage[category]

    members.forEach(member => {
        const id = member.id;

    parent.innerHTML += `
                <div id="${prefix}member${id}" class="${prefix}-member">
                    <img id="img-${prefix}-${id}" class="img-${prefix}" src="../../img/pfp/${prefix}.png" alt="Pfp ${category} member">
                    <p id="${prefix}label-${id}"  class="${prefix}label">${member.name}</p>
                </div>`
    });
}

function removeUserFromGroup(user) {
    let [group, index] = user.split("|")

    teamStorage[group].splice(Number(index), 1);

    renderAllUsers();
    loadUserToRemove();
}



renderAllUsers()
loadUserToRemove()

const snowflakes = document.getElementById("snowflakes")
const ctx = snowflakes.getContext("2d")
const TOTAL_FLAKES = 150
const flakes = []
let animationID = null
let snowEnabled = true
function resize() {
    snowflakes.width = innerWidth
    snowflakes.height = innerHeight
}
resize()
onresize = resize;

    for(let i = 0; i < TOTAL_FLAKES; i++) {
        flakes.push( {
            x0: Math.random() * innerWidth,
            x: Math.random() * innerWidth,
            y: -Math.random() * 100 - i*15,
            s: 1 + Math.random() * 3,
            v: 0.2 + Math.random() * .3,
            phase: Math.random() * Math.PI * 2,
            phaseSpeed: 0.005 + Math.random() * 0.01,
            amplitude: 0.5 + Math.random() * 0.20,
        })
    }
function draw() {
    ctx.clearRect(0, 0, snowflakes.width, snowflakes.height)
    ctx.fillStyle = "white"

    for(const f of flakes){
        f.phase += f.phaseSpeed
        f.x = f.x0 + Math.sin(f.phase) * f.amplitude

        ctx.beginPath()
        ctx.arc(f.x, f.y, f.s, 0, Math.PI * 2)
        ctx.fill()

        f.y += f.v
        if(f.y > innerHeight) {
            f.y = -Math.random() * 50
            f.x0 = Math.random() * innerWidth
        }
    }
    animationID = requestAnimationFrame(draw)
}
function toggleSnow() {
    if(snowEnabled) {
        cancelAnimationFrame(animationID)
        ctx.clearRect(0, 0, snowflakes.width, snowflakes.height)
        snowEnabled = false
    } else {
        draw()
        snowEnabled = true
    }
}