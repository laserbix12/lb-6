// Clave usada para compartir el carrito entre las páginas del sitio.
const CART_STORAGE_KEY = "ecoplantas-cart";
let cart = [];

// Catálogo que alimenta las tarjetas, los detalles y las imágenes del carrito.
const products = [
    {
        id: "monstera",
        name: "Monstera Deliciosa",
        type: "home",
        price: 85000,
        image: "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?auto=format&fit=crop&w=800&q=80",
        alt: "Monstera de hojas verdes",
        description: "Planta de interior purificadora, ideal para espacios iluminados.",
        details: [
            ["Luz", "Luz indirecta abundante; evita el sol fuerte del mediodía."],
            ["Riego", "Riega cuando los primeros centímetros del sustrato estén secos."],
            ["Dificultad", "Fácil de cuidar; agradece humedad ambiental y buen drenaje."],
            ["Consejo", "Limpia sus hojas con un paño húmedo para que respiren mejor."]
        ]
    },
    {
        id: "bonsai-ficus",
        name: "Bonsái Ficus Ginseng",
        type: "home",
        price: 150000,
        image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=800&q=80",
        alt: "Planta ornamental de interior",
        description: "Árbol miniatura ornamental con raíces estéticas marcadas.",
        details: [
            ["Luz", "Ubícalo en un lugar luminoso, con luz indirecta."],
            ["Riego", "Mantén el sustrato ligeramente húmedo, sin dejar agua estancada."],
            ["Dificultad", "Intermedia; evita moverlo constantemente de lugar."],
            ["Consejo", "Poda sus brotes para conservar la forma compacta del bonsái."]
        ]
    },
    {
        id: "echeveria",
        name: "Suculenta Echeveria",
        type: "home",
        price: 25000,
        image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=800&q=80",
        alt: "Suculenta decorativa en maceta",
        description: "Planta decorativa de bajo mantenimiento y alta resistencia.",
        details: [
            ["Luz", "Luz abundante; puede recibir sol suave de la mañana."],
            ["Riego", "Riega solo cuando el sustrato esté completamente seco."],
            ["Dificultad", "Fácil; necesita una maceta con orificios de drenaje."],
            ["Consejo", "Evita que el agua se acumule en el centro de la roseta."]
        ]
    },
    {
        id: "sansevieria",
        name: "Sansevieria",
        type: "home",
        price: 45000,
        image: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?auto=format&fit=crop&w=800&q=80",
        alt: "Planta ornamental de hojas erguidas",
        description: "Resistente y fácil de cuidar, perfecta para decorar interiores.",
        details: [
            ["Luz", "Se adapta a luz indirecta y tolera espacios menos iluminados."],
            ["Riego", "Deja secar el sustrato entre riegos; necesita poca agua."],
            ["Dificultad", "Muy fácil; evita el exceso de riego."],
            ["Consejo", "Un sustrato aireado y una maceta con drenaje ayudan a cuidarla."]
        ]
    },
    {
        id: "helecho-boston",
        name: "Helecho Boston",
        type: "home",
        price: 38000,
        image: "https://images.unsplash.com/photo-1545241047-6083a3684587?auto=format&fit=crop&w=800&q=80",
        alt: "Helecho ornamental de follaje verde",
        description: "Follaje frondoso que aporta frescura a espacios luminosos y húmedos.",
        details: [
            ["Luz", "Prefiere luz indirecta; evita el sol directo."],
            ["Riego", "Mantén el sustrato ligeramente húmedo, sin encharcarlo."],
            ["Dificultad", "Intermedia; disfruta ambientes húmedos y ventilados."],
            ["Consejo", "Pulveriza alrededor de la planta si el ambiente está muy seco."]
        ]
    },
    {
        id: "orquidea",
        name: "Orquídea",
        type: "home",
        price: 95000,
        image: "https://images.unsplash.com/photo-1563241527-3004b7be0ffd?auto=format&fit=crop&w=800&q=80",
        alt: "Flor ornamental de colores",
        description: "Flor elegante para dar color y un toque especial a tu hogar.",
        details: [
            ["Luz", "Luz abundante e indirecta; evita el sol fuerte."],
            ["Riego", "Riega cuando las raíces se vean plateadas y deja escurrir bien."],
            ["Dificultad", "Intermedia; usa sustrato especial para orquídeas."],
            ["Consejo", "No dejes la maceta sumergida en agua ni mojes el centro de la planta."]
        ]
    },
    {
        id: "tomate-cherry",
        name: "Tomate Cherry",
        type: "grow",
        price: 8000,
        image: "https://images.unsplash.com/photo-1592841200221-a6898f307baa?auto=format&fit=crop&w=800&q=80",
        alt: "Tomates rojos para cultivar en casa",
        description: "Sobre de semillas para cultivar tomates pequeños, dulces y jugosos.",
        details: [
            ["Siembra", "Cubre las semillas con una capa fina de sustrato y trasplanta cuando tengan varias hojas."],
            ["Germinación", "Aproximadamente 5 a 10 días, con humedad constante y buena temperatura."],
            ["Luz y riego", "Busca al menos 6 horas de sol y riega la tierra sin encharcar."],
            ["Cosecha", "Aproximadamente 70 a 90 días desde el trasplante; usa una maceta amplia con tutor."]
        ]
    },
    {
        id: "albahaca",
        name: "Albahaca",
        type: "grow",
        price: 6000,
        image: "https://images.unsplash.com/photo-1597362925123-77861d3fbac7?auto=format&fit=crop&w=800&q=80",
        alt: "Hojas frescas de albahaca",
        description: "Sobre de semillas de una aromática ideal para macetas y recetas frescas.",
        details: [
            ["Siembra", "Cubre apenas las semillas; siembra en una maceta con buen drenaje."],
            ["Germinación", "Aproximadamente 5 a 10 días, con el sustrato húmedo."],
            ["Luz y riego", "Dale varias horas de sol y riega cuando la superficie empiece a secarse."],
            ["Cosecha", "Puedes empezar a cortar hojas en unas 4 a 6 semanas; pinza las puntas para favorecer nuevos brotes."]
        ]
    },
    {
        id: "cilantro",
        name: "Cilantro",
        type: "grow",
        price: 5000,
        image: "https://images.unsplash.com/photo-1591857177580-dc82b9ac4e1e?auto=format&fit=crop&w=800&q=80",
        alt: "Planta aromática verde de cilantro",
        description: "Sobre de semillas para tener hojas aromáticas frescas en casa.",
        details: [
            ["Siembra", "Siembra directamente en la maceta para evitar perturbar sus raíces."],
            ["Germinación", "Aproximadamente 7 a 14 días; mantén el sustrato húmedo."],
            ["Luz y riego", "Prefiere sol suave o luz de mañana y riego regular sin encharcar."],
            ["Cosecha", "Corta hojas exteriores cuando la planta esté establecida, normalmente a las 4 a 6 semanas."]
        ]
    },
    {
        id: "lechuga-crespa",
        name: "Lechuga Crespa",
        type: "grow",
        price: 5000,
        image: "https://images.unsplash.com/photo-1594282486552-05b4d80fbb9f?auto=format&fit=crop&w=800&q=80",
        alt: "Hojas verdes de lechuga para cultivar",
        description: "Sobre de semillas de crecimiento rápido para ensaladas frescas.",
        details: [
            ["Siembra", "Cubre las semillas con una capa muy fina de sustrato."],
            ["Germinación", "Aproximadamente 5 a 10 días; procura que la tierra no se seque."],
            ["Luz y riego", "Sol suave o luz brillante; riega con frecuencia y evita encharcar."],
            ["Cosecha", "Aproximadamente 45 a 60 días; puedes cortar hojas exteriores y dejar crecer el centro."]
        ]
    },
    {
        id: "fresa",
        name: "Fresa",
        type: "grow",
        price: 12000,
        image: "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=800&q=80",
        alt: "Cultivo de fresas y plantas de jardín",
        description: "Sobre de semillas para iniciar un pequeño cultivo de fresas en casa.",
        details: [
            ["Siembra", "Coloca las semillas sobre el sustrato y cúbrelas apenas; su germinación puede ser lenta."],
            ["Germinación", "Puede tardar varias semanas; mantén humedad ligera y temperatura estable."],
            ["Luz y riego", "Dale buena luz y riega la tierra con regularidad, evitando mojar en exceso hojas y frutos."],
            ["Cosecha", "El tiempo varía según las condiciones y la variedad; usa una maceta amplia con buen drenaje."]
        ]
    },
    {
        id: "aji-dulce",
        name: "Ají Dulce",
        type: "grow",
        price: 7000,
        image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&q=80",
        alt: "Cultivo de hortalizas para el huerto",
        description: "Sobre de semillas para cultivar ají dulce y darle sabor a tus recetas.",
        details: [
            ["Siembra", "Siembra a poca profundidad y trasplanta cuando la plántula esté fuerte."],
            ["Germinación", "Aproximadamente 7 a 21 días, según temperatura y frescura de la semilla."],
            ["Luz y riego", "Necesita varias horas de sol y riegos regulares sin saturar el sustrato."],
            ["Cosecha", "El tiempo varía según el clima; cultívalo en una maceta profunda y con buen drenaje."]
        ]
    }
];

// Inicializa solo las funciones que necesita cada página y muestra el estado de pago.
window.onload = () => {
    cart = loadCart();
    updateCart();

    if (document.getElementById("home-plant-grid")) {
        renderProductCards();
        setupProductDetails();
        showPage();
    }

    if (document.getElementById("cart-page-items")) {
        setupCartPage();
    }

    const urlParams = new URLSearchParams(window.location.search);
    const status = urlParams.get("status");
    const alertBox = document.getElementById("alert-box");

    if (alertBox && status === "success") {
        alertBox.className = "alert alert-success mt-4";
        alertBox.innerText = "Mercado Pago te devolvió con estado exitoso. Verifica el resultado del pago en la cuenta de prueba.";
    } else if (alertBox && status === "failure") {
        alertBox.className = "alert alert-danger mt-4";
        alertBox.innerText = "El pago fue rechazado. Inténtalo nuevamente.";
    } else if (alertBox && status === "pending") {
        alertBox.className = "alert alert-warning mt-4";
        alertBox.innerText = "El pago está pendiente de acreditación.";
    }
};

// Recupera el carrito guardado y valida su estructura antes de usarlo.
function loadCart() {
    try {
        const savedCart = localStorage.getItem(CART_STORAGE_KEY);
        if (!savedCart) {
            return [];
        }

        const parsedCart = JSON.parse(savedCart);
        if (!Array.isArray(parsedCart) || parsedCart.some(item =>
            !item ||
            typeof item.title !== "string" ||
            !Number.isFinite(item.unit_price) ||
            !Number.isInteger(item.quantity) ||
            item.quantity < 1
        )) {
            throw new Error("El formato guardado del carrito no es válido.");
        }
        return parsedCart;
    } catch (error) {
        console.error("No se pudo cargar el carrito guardado:", error);
        return [];
    }
}

// Persiste los cambios y muestra un mensaje si el navegador no permite guardarlos.
function saveCart() {
    try {
        localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch (error) {
        console.error("No se pudo guardar el carrito en el navegador:", error);
        const alertBox = document.getElementById("cart-page-alert");
        if (alertBox) {
            alertBox.className = "alert alert-danger";
            alertBox.textContent = "No se pudo guardar el carrito en este navegador. Revisa la configuración de almacenamiento.";
        } else {
            alert("No se pudo guardar el carrito en este navegador.");
        }
    }
}

// Sincroniza el carrito si otra pestaña del mismo sitio lo modifica.
window.addEventListener("storage", event => {
    if (event.key === CART_STORAGE_KEY) {
        cart = loadCart();
        updateCart();
    }
});

// Formatea precios en pesos colombianos.
function formatPrice(price) {
    return `$ ${price.toLocaleString("es-CO")} COP`;
}

// Crea las tarjetas para las plantas de interior y las semillas.
function renderProductCards() {
    const homeGrid = document.getElementById("home-plant-grid");
    const growGrid = document.getElementById("grow-plant-grid");

    [homeGrid, growGrid].forEach((grid, index) => {
        const type = index === 0 ? "home" : "grow";
        const categoryProducts = products.filter(product => product.type === type);

        grid.innerHTML = categoryProducts.map(product => `
            <div class="col-sm-6">
                <article class="product-card d-flex flex-column">
                    <button type="button" class="product-image-trigger" data-product-details="${product.id}" aria-label="Ver detalles de ${product.name}">
                        <img src="${product.image}" alt="${product.alt}" class="product-image" loading="lazy">
                        <span class="product-image-hint">Ver imagen e información</span>
                    </button>
                    <div class="p-3 p-lg-4 d-flex flex-column flex-grow-1">
                        <h4 class="h5 fw-bold text-forest">${product.name}</h4>
                        <p class="text-secondary small flex-grow-1">${product.description}</p>
                        <p class="product-price mb-3">${formatPrice(product.price)}</p>
                        <button type="button" class="btn btn-forest w-100" data-add-product="${product.id}">Agregar al carrito</button>
                    </div>
                </article>
            </div>
        `).join("");
    });
}

// Conecta las tarjetas con el modal de detalles y sus acciones de compra.
function setupProductDetails() {
    const detailModalElement = document.getElementById("plant-detail-modal");
    const detailModal = bootstrap.Modal.getOrCreateInstance(detailModalElement);
    const detailTitle = document.getElementById("plant-detail-title");
    const detailImage = document.getElementById("plant-detail-image");
    const detailCategory = document.getElementById("plant-detail-category");
    const detailDescription = document.getElementById("plant-detail-description");
    const detailPrice = document.getElementById("plant-detail-price");
    const detailInfo = document.getElementById("plant-detail-info");
    const detailAddButton = document.getElementById("plant-detail-add");
    let modalIsShown = false;
    let closeWhenShown = false;

    // Espera a que termine la apertura del modal antes de cerrarlo tras agregar.
    detailModalElement.addEventListener("shown.bs.modal", () => {
        modalIsShown = true;
        if (closeWhenShown) {
            closeWhenShown = false;
            detailModal.hide();
        }
    });

    detailModalElement.addEventListener("hidden.bs.modal", () => {
        modalIsShown = false;
        closeWhenShown = false;
    });

    // Usa delegación de eventos porque las tarjetas se generan dinámicamente.
    document.addEventListener("click", event => {
        const detailTrigger = event.target.closest("[data-product-details]");
        if (detailTrigger) {
            const product = products.find(item => item.id === detailTrigger.dataset.productDetails);
            if (!product) {
                return;
            }

            detailTitle.textContent = product.name;
            detailImage.src = product.image.replace("w=800", "w=1400");
            detailImage.alt = product.alt;
            detailCategory.textContent = product.type === "home" ? "Planta para el hogar" : "Sobre de semillas";
            detailDescription.textContent = product.description;
            detailPrice.textContent = formatPrice(product.price);
            detailAddButton.dataset.productId = product.id;
            detailInfo.replaceChildren();
            closeWhenShown = false;
            modalIsShown = false;

            product.details.forEach(([label, description]) => {
                const term = document.createElement("dt");
                term.className = "col-sm-3 fw-semibold mt-2";
                term.textContent = label;

                const detail = document.createElement("dd");
                detail.className = "col-sm-9 text-secondary mt-2";
                detail.textContent = description;
                detailInfo.append(term, detail);
            });

            detailModal.show();
            return;
        }

        const addButton = event.target.closest("[data-add-product]");
        if (addButton) {
            const product = products.find(item => item.id === addButton.dataset.addProduct);
            if (product) {
                addToCart(product.name, product.price);
            }
            return;
        }

        if (event.target.closest("#plant-detail-add")) {
            const product = products.find(item => item.id === detailAddButton.dataset.productId);
            if (product) {
                addToCart(product.name, product.price);
                if (modalIsShown) {
                    detailModal.hide();
                } else {
                    closeWhenShown = true;
                }
            }
        }
    });
}

// Contrae el menú responsive de Bootstrap, incluso si aún está animándose.
function closeMobileNavigation() {
    const navigation = document.getElementById("mainNavigation");
    if (!navigation || !navigation.classList.contains("show")) {
        return;
    }

    const collapse = bootstrap.Collapse.getOrCreateInstance(navigation);
    if (navigation.classList.contains("collapsing")) {
        navigation.addEventListener("shown.bs.collapse", () => collapse.hide(), { once: true });
        return;
    }

    collapse.hide();
}

// Actualiza la vista activa del catálogo según el fragmento de la URL.
function showPage() {
    const requestedPage = window.location.hash.slice(1);
    const pages = Array.from(document.querySelectorAll("[data-page]"));
    const pageExists = pages.some(page => page.id === requestedPage);
    const activePage = pageExists ? requestedPage : "catalogo";

    pages.forEach(page => {
        const isActive = page.id === activePage;
        page.classList.toggle("d-none", !isActive);
        page.setAttribute("aria-hidden", String(!isActive));
    });

    document.querySelectorAll("[data-nav]").forEach(link => {
        if (link.dataset.nav === activePage) {
            link.setAttribute("aria-current", "page");
        } else {
            link.removeAttribute("aria-current");
        }
    });

    closeMobileNavigation();
}

window.addEventListener("hashchange", showPage);

// Agrega una unidad del producto o incrementa su cantidad si ya está en el carrito.
function addToCart(title, unit_price) {
    const existing = cart.find(item => item.title === title);
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ title, unit_price, quantity: 1 });
    }
    saveCart();
    updateCart();
}

// Actualiza el resumen del catálogo, el contador y la página independiente del carrito.
function updateCart() {
    const cartList = document.getElementById("cart-items");
    const cartCount = document.getElementById("cart-count");
    const cartTotal = document.getElementById("cart-total");

    let total = 0;
    let count = 0;

    cart.forEach(item => {
        total += item.unit_price * item.quantity;
        count += item.quantity;
    });

    if (cartList) {
        cartList.replaceChildren();
        if (cart.length === 0) {
            const emptyMessage = document.createElement("li");
            emptyMessage.className = "list-group-item px-0 text-secondary";
            emptyMessage.textContent = "El carrito está vacío.";
            cartList.appendChild(emptyMessage);
        }
        cart.forEach(item => {
            const li = document.createElement("li");
            li.className = "list-group-item px-0 d-flex justify-content-between align-items-center gap-2";
            const title = document.createElement("span");
            title.textContent = `${item.title} (x${item.quantity})`;
            const price = document.createElement("span");
            price.className = "fw-semibold text-nowrap";
            price.textContent = `$ ${(item.unit_price * item.quantity).toLocaleString("es-CO")}`;
            li.append(title, price);
            cartList.appendChild(li);
        });
    }

    if (cartCount) {
        cartCount.innerText = count;
    }
    if (cartTotal) {
        cartTotal.innerText = formatPrice(total);
    }

    renderCartPage(total, count);
}

// Asocia los botones de cantidad y eliminación de la página del carrito.
function setupCartPage() {
    document.getElementById("cart-page-items").addEventListener("click", event => {
        const button = event.target.closest("[data-cart-action]");
        if (!button) {
            return;
        }

        const item = cart.find(entry => entry.title === button.dataset.productTitle);
        if (!item) {
            return;
        }

        if (button.dataset.cartAction === "increase") {
            item.quantity += 1;
        } else if (button.dataset.cartAction === "decrease" && item.quantity > 1) {
            item.quantity -= 1;
        } else if (button.dataset.cartAction === "remove") {
            cart = cart.filter(entry => entry.title !== item.title);
        } else {
            return;
        }

        saveCart();
        updateCart();
    });
}

// Dibuja los productos, controles, subtotales y estado vacío del carrito.
function renderCartPage(total, count) {
    const cartItems = document.getElementById("cart-page-items");
    if (!cartItems) {
        return;
    }

    const emptyState = document.getElementById("cart-empty");
    const checkoutButton = document.getElementById("cart-checkout");
    document.getElementById("cart-page-count").textContent = count;
    document.getElementById("cart-page-total").textContent = formatPrice(total);
    cartItems.replaceChildren();
    emptyState.classList.toggle("d-none", cart.length > 0);
    checkoutButton.disabled = cart.length === 0;

    cart.forEach(item => {
        const product = products.find(entry => entry.name === item.title);
        const row = document.createElement("article");
        row.className = "cart-card p-3 p-md-4 d-flex flex-column flex-sm-row gap-3 align-items-sm-center";

        if (product) {
            const image = document.createElement("img");
            image.className = "cart-product-image";
            image.src = product.image;
            image.alt = product.alt;
            row.appendChild(image);
        }

        const details = document.createElement("div");
        details.className = "flex-grow-1";
        const title = document.createElement("h2");
        title.className = "h5 fw-bold text-forest mb-1";
        title.textContent = item.title;
        const unitPrice = document.createElement("p");
        unitPrice.className = "small text-secondary mb-0";
        unitPrice.textContent = `${formatPrice(item.unit_price)} por unidad`;
        details.append(title, unitPrice);

        const controls = document.createElement("div");
        controls.className = "d-flex flex-wrap align-items-center gap-2";
        const quantity = document.createElement("div");
        quantity.className = "d-flex align-items-center gap-2";

        const decrease = createCartActionButton("−", "decrease", item.title, "Reducir una unidad");
        decrease.classList.add("quantity-control", "rounded-circle");
        decrease.disabled = item.quantity <= 1;
        const quantityValue = document.createElement("span");
        quantityValue.className = "fw-semibold text-center";
        quantityValue.style.minWidth = "1.5rem";
        quantityValue.textContent = item.quantity;
        const increase = createCartActionButton("+", "increase", item.title, "Aumentar una unidad");
        increase.classList.add("quantity-control", "rounded-circle");
        quantity.append(decrease, quantityValue, increase);

        const subtotal = document.createElement("span");
        subtotal.className = "fw-bold text-nowrap ms-sm-2";
        subtotal.textContent = formatPrice(item.unit_price * item.quantity);
        const remove = createCartActionButton("Quitar", "remove", item.title, `Quitar ${item.title} del carrito`);
        remove.className = "btn btn-sm btn-outline-danger";
        controls.append(quantity, subtotal, remove);
        row.append(details, controls);
        cartItems.appendChild(row);
    });
}

// Crea un botón accesible para modificar o quitar un artículo del carrito.
function createCartActionButton(label, action, title, accessibleLabel) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "btn btn-outline-success";
    button.dataset.cartAction = action;
    button.dataset.productTitle = title;
    button.setAttribute("aria-label", accessibleLabel);
    button.textContent = label;
    return button;
}

// Envía los artículos al backend para crear la preferencia de Mercado Pago.
function showCheckoutMessage(message) {
    const alertBox = document.getElementById("cart-page-alert") || document.getElementById("alert-box");
    if (alertBox) {
        alertBox.className = "alert alert-danger mt-3";
        alertBox.textContent = message;
        return;
    }

    alert(message);
}

function describeCheckoutError(data, status) {
    const detail = data?.detail;
    if (typeof detail === "string") {
        return detail;
    }

    if (detail && typeof detail === "object") {
        const parts = [
            detail.message,
            detail.error,
            detail.next_step,
            ...(Array.isArray(detail.causes)
                ? detail.causes.map(cause =>
                    typeof cause === "string"
                        ? cause
                        : [cause.code, cause.description].filter(Boolean).join(": ")
                )
                : [])
        ].filter(Boolean);

        if (parts.length > 0) {
            return `No se pudo crear el pago (HTTP ${status}): ${parts.join(" — ")}`;
        }
    }

    return `No se pudo crear el pago (HTTP ${status}). Revisa el detalle de la respuesta en la terminal del servidor.`;
}

async function checkout() {
    if (cart.length === 0) {
        showCheckoutMessage("Agrega productos al carrito antes de continuar al pago.");
        return;
    }

    try {
        const response = await fetch("/api/create-preference", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ items: cart })
        });

        const data = await response.json();

        if (response.ok && data.init_point) {
            window.location.href = data.init_point;
        } else {
            const message = describeCheckoutError(data, response.status);
            console.error("Error al crear la preferencia de Mercado Pago:", data);
            showCheckoutMessage(message);
        }
    } catch (error) {
        console.error("Error de conexión:", error);
        showCheckoutMessage("No se pudo conectar con el servidor de pagos. Comprueba que FastAPI siga ejecutándose e inténtalo otra vez.");
    }
}