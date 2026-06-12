
        let currentSlide = 0;
        const slides = document.querySelectorAll(".slide");
        const dots = document.querySelectorAll(".dot");
        function showSlide(index) {
            slides.forEach((s, i) => {
                s.classList.toggle("active", i === index);
                dots[i].classList.toggle("active", i === index);
            });
            currentSlide = index;
        }

        function nextSlide() {
            const next = (currentSlide +1) % slides.length;
            showSlide(next);
        }

        function prevSlide() {
            const prev = (currentSlide -1 + slides.length) % slides.length;
            showSlide(prev);
        }

        function goToSlide(index) {
            showSlide(index);
        }

        function autoSlide() {
            setInterval(nextSlide, 5000);
        }

        autoSlide()






















        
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
        