// Adiciona controles de quantidade e pedido via WhatsApp em cada item do menu
const menuItems = document.querySelectorAll('.menu-item');
const whatsappNumber = '5519994457958';
const MIN_QUANTITY = 0;
const MAX_QUANTITY = 1000000;

menuItems.forEach((item) => {
    const title = item.querySelector('h3').textContent.trim();
    const price = item.querySelector('.price').textContent.trim();

    const controls = document.createElement('div');
    controls.className = 'order-controls';
    controls.innerHTML = `
        <div class="quantity-selector">
            <button type="button" class="qty-btn minus">−</button>
            <span class="quantity">1</span>
            <button type="button" class="qty-btn plus">+</button>
        </div>
        <a href="#" class="order-button">PEDIR</a>
    `;

    item.appendChild(controls);

    const quantitySpan = controls.querySelector('.quantity');
    const minusBtn = controls.querySelector('.minus');
    const plusBtn = controls.querySelector('.plus');
    const orderButton = controls.querySelector('.order-button');

    minusBtn.addEventListener('click', () => {
        let quantity = Number(quantitySpan.textContent);
        if (quantity > MIN_QUANTITY) {
            quantitySpan.textContent = quantity - 1;
        }
    });

    plusBtn.addEventListener('click', () => {
        let quantity = Number(quantitySpan.textContent);
        if (quantity < MAX_QUANTITY) {
            quantitySpan.textContent = quantity + 1;
        }
    });

    orderButton.addEventListener('click', (event) => {
        event.preventDefault();
        const quantity = quantitySpan.textContent;
        const message = encodeURIComponent(`Olá, quero pedir ${quantity}x ${title} - R$ ${price}.`);
        const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${message}`;
        window.open(whatsappUrl, '_blank');
    });
});

const attachQuantityControls = (elements, defaultValue = 1) => {
    elements.forEach((element) => {
        const controls = document.createElement('div');
        controls.className = 'quantity-selector';
        controls.innerHTML = `
            <button type="button" class="qty-btn minus">−</button>
            <span class="quantity">${defaultValue}</span>
            <button type="button" class="qty-btn plus">+</button>
        `;

        element.appendChild(controls);

        const quantitySpan = controls.querySelector('.quantity');
        const minusBtn = controls.querySelector('.minus');
        const plusBtn = controls.querySelector('.plus');

        minusBtn.addEventListener('click', () => {
            let quantity = Number(quantitySpan.textContent);
            if (quantity > MIN_QUANTITY) {
                quantitySpan.textContent = quantity - 1;
            }
        });

        plusBtn.addEventListener('click', () => {
            let quantity = Number(quantitySpan.textContent);
            if (quantity < MAX_QUANTITY) {
                quantitySpan.textContent = quantity + 1;
            }
        });
    });
};

attachQuantityControls(document.querySelectorAll('.drinks-list .drink-item'));
attachQuantityControls(document.querySelectorAll('.yellow-box .addon'));