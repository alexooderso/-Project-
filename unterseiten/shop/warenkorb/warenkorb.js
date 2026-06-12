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


        const cartContainer = document.getElementById('cart-container');
        const cart = JSON.parse(localStorage.getItem('cart')) || [];

        if (cart.length === 0) {
            cartContainer.innerHTML = `
            <p style='display: flex; justify-content: center; 
            align-items: center; height: 75vh; color: rgb(0, 187, 255);
             animation: warenkorbleer 5s ease-in-out;'>Dein Warenkorb ist leer.</p>`;
        } else {
            let total = 0;
            cartContainer.innerHTML = `
            <table>
                <tr>
                    <th>Produkt</th>
                    <th>Menge</th>
                    <th>Preis</th>
                    <th>Gesamt</th>
                </tr>
            ${cart.map(item => {
                const itemTotal = item.price * item.quantity;
                total += itemTotal;
                return `
                <tr>
                    <td>${item.name}</td>
                    <td>${item.quantity}</td>
                    <td>${item.price.toFixed(2)} €</td>
                    <td>${itemTotal.toFixed(2)} €</td>
                </tr>
                `;
            }).join('')}
                <tr>
                    <td colspan="3"><strong>Gesamtsumme:</strong></td>
                    <td><strong>${total.toFixed(2)} €</strong></td>
                </tr>
            </table>
            <button onclick="checkout()">Zur Kasse</button>
            `;
        }

        function checkout() {
            alert("Bestellung abgeschickt!");
            localStorage.removeItem('cart');
            location.reload();
        }