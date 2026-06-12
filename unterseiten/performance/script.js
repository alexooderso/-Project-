let leistungsbar = document.getElementById("leistungen")
let anfangsWert = 0
let wort = ["D", "i", "e", "n", "s", "t", "l", "e", "i", "s", "t", "u", "n", "g"]


function generateLeistung() {
    for(let i = 0; i < wort.length; i++) {
        setTimeout(function() {
        leistungsbar.innerHTML += wort[i]
        }, i * 500)
    }
}

generateLeistung()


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

        function addToCart(productName, price) {

          const cart = JSON.parse(localStorage.getItem('cart')) || [];

            const existing = cart.find(item => item.name === productName);
            if(existing) {
                existing.quantity++;
            } else {
                cart.push({ name: productName, price: price, quantity: 1});
            }

            localStorage.setItem('cart', JSON.stringify(cart));
            alert(`${productName} wurde zum Einkaufswagen hinzugefügt!`);
        }

        document.querySelectorAll('.add-to-cart').forEach(button => {
            button.addEventListener('click', (e) => {
                const productDiv = e.target.closest('.produkt');
                const name = productDiv.dataset.name;
                const price = parseFloat(productDiv.dataset.price);

                addToCart(name, price);
            })
        })
        
function scrollToServices() {
    document.getElementById("services").scrollIntoView({
        behavior: "smooth"
    })
}