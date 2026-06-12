// bei anfassen zrk setzen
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




        
const timer = document.getElementById('site-timer');
const startDatumAnzeige = document.getElementById('start-datum')
const startDatum = new Date('2025-07-12T17:54:00');

function updateTimer() {
    const jetzt = new Date();
    let diff = Math.floor((jetzt - startDatum) / 1000);

    const jahre = Math.floor(diff / (365 * 24 * 3600));
    diff %= Math.floor(365.25 * 24 * 3600);

    const monate = Math.floor(diff / (30.44 * 24 * 3600));
    diff %= Math.floor(30.44 * 24 * 3600);

    const tage = Math.floor(diff / (24 * 3600));
    diff %= 24*3600;

    const stunden = Math.floor(diff / 3600);
    diff %= 3600;

    const minuten = Math.floor(diff / 60);
    const sekunden = diff % 60;

    timer.textContent = `${jahre} Jahre, ${monate} Monate, ${tage} Tage, ${stunden} Stunden, ${minuten} Minuten, ${sekunden} Sekunden`;

    const formatter = new Intl.DateTimeFormat('de-DE', {dateStyle:'long'})
    startDatumAnzeige.textContent = `Startdatum: ${formatter.format(startDatum)}`;
}
    setInterval(updateTimer, 1000);
    updateTimer();