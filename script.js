
/* =========================================
   THE COZY CORNER - HOME & LIVING
   Complete JavaScript
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    // =====================================
    // 1. PRODUCT DATABASE (100 PRODUCTS)
    // =====================================

    const products = [
        // LIVING ROOM ESSENTIALS (1-20)
        { id: 1, name: "Ceramic Flower Vase", category: "Living Room", price: 450, image: "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=600" },
        { id: 2, name: "Cozy Throw Pillow", category: "Living Room", price: 350, image: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=600" },
        { id: 3, name: "Modern Table Lamp", category: "Living Room", price: 899, image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600" },
        { id: 4, name: "Woven Storage Basket", category: "Living Room", price: 550, image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=600" },
        { id: 5, name: "Decorative Wall Clock", category: "Living Room", price: 750, image: "https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?w=600" },
        { id: 6, name: "Minimalist Wall Art", category: "Living Room", price: 650, image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=600" },
        { id: 7, name: "Soft Area Rug", category: "Living Room", price: 1299, image: "https://images.unsplash.com/photo-1600166898405-da9535204843?w=600" },
        { id: 8, name: "Wooden Coffee Table", category: "Living Room", price: 2500, image: "https://images.unsplash.com/photo-1499933374294-4584851497cc?w=600" },
        { id: 9, name: "Decorative Candle Holder", category: "Living Room", price: 299, image: "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=600" },
        { id: 10, name: "Indoor Plant Pot", category: "Living Room", price: 250, image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=600" },
        { id: 11, name: "Accent Chair", category: "Living Room", price: 3500, image: "https://images.unsplash.com/photo-1598300053653-6e0b4e1d5e95?w=600" },
        { id: 12, name: "Decorative Mirror", category: "Living Room", price: 1100, image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=600" },
        { id: 13, name: "Wooden Wall Shelf", category: "Living Room", price: 899, image: "https://images.unsplash.com/photo-1594620302200-9a762244a156?w=600" },
        { id: 14, name: "Macrame Wall Hanging", category: "Living Room", price: 450, image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=600" },
        { id: 15, name: "Decorative Tray", category: "Living Room", price: 399, image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=600" },
        { id: 16, name: "Floor Standing Lamp", category: "Living Room", price: 1800, image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600" },
        { id: 17, name: "Velvet Sofa Cushion", category: "Living Room", price: 399, image: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=600" },
        { id: 18, name: "Ceramic Sculpture", category: "Living Room", price: 599, image: "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=600" },
        { id: 19, name: "Decorative Books", category: "Living Room", price: 499, image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=600" },
        { id: 20, name: "Wooden Side Table", category: "Living Room", price: 1600, image: "https://images.unsplash.com/photo-1499933374294-4584851497cc?w=600" },

        // BEDROOM ESSENTIALS (21-40)
        { id: 21, name: "Cotton Bedsheet Set", category: "Bedroom", price: 1200, image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600" },
        { id: 22, name: "Fluffy Bed Pillow", category: "Bedroom", price: 450, image: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=600" },
        { id: 23, name: "Soft Comforter", category: "Bedroom", price: 1800, image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600" },
        { id: 24, name: "Bedside Lamp", category: "Bedroom", price: 750, image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600" },
        { id: 25, name: "Bedroom Curtain Set", category: "Bedroom", price: 850, image: "https://images.unsplash.com/photo-1618220179428-22790b461013?w=600" },
        { id: 26, name: "Wooden Bedside Table", category: "Bedroom", price: 1900, image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=600" },
        { id: 27, name: "Laundry Hamper", category: "Bedroom", price: 650, image: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=600" },
        { id: 28, name: "Jewelry Organizer", category: "Bedroom", price: 399, image: "https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=600" },
        { id: 29, name: "Vanity Mirror", category: "Bedroom", price: 999, image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=600" },
        { id: 30, name: "Decorative Bed Throw", category: "Bedroom", price: 599, image: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=600" },
        { id: 31, name: "Nightstand Organizer", category: "Bedroom", price: 350, image: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=600" },
        { id: 32, name: "Scented Bedroom Candle", category: "Bedroom", price: 299, image: "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=600" },
        { id: 33, name: "Minimalist Alarm Clock", category: "Bedroom", price: 499, image: "https://images.unsplash.com/photo-1508057198894-247b23fe5ade?w=600" },
        { id: 34, name: "Decorative Wall Frame", category: "Bedroom", price: 450, image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=600" },
        { id: 35, name: "Soft Bedroom Rug", category: "Bedroom", price: 999, image: "https://images.unsplash.com/photo-1600166898405-da9535204843?w=600" },
        { id: 36, name: "Storage Drawer Box", category: "Bedroom", price: 550, image: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=600" },
        { id: 37, name: "Decorative Pillowcase", category: "Bedroom", price: 250, image: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=600" },
        { id: 38, name: "Hanging Wardrobe Organizer", category: "Bedroom", price: 399, image: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=600" },
        { id: 39, name: "Wooden Clothes Hanger Set", category: "Bedroom", price: 299, image: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=600" },
        { id: 40, name: "Cozy Bedroom Blanket", category: "Bedroom", price: 799, image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600" },

        // KITCHEN & DINING (41-60)
        { id: 41, name: "Ceramic Dinner Plate Set", category: "Kitchen", price: 899, image: "https://images.unsplash.com/photo-1603199506016-b9a594b593c0?w=600" },
        { id: 42, name: "Glass Drinking Set", category: "Kitchen", price: 450, image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=600" },
        { id: 43, name: "Wooden Serving Board", category: "Kitchen", price: 399, image: "https://images.unsplash.com/photo-1603199506016-b9a594b593c0?w=600" },
        { id: 44, name: "Kitchen Storage Jars", category: "Kitchen", price: 599, image: "https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=600" },
        { id: 45, name: "Ceramic Coffee Mug", category: "Kitchen", price: 199, image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=600" },
        { id: 46, name: "Modern Cutlery Set", category: "Kitchen", price: 699, image: "https://images.unsplash.com/photo-1603199506016-b9a594b593c0?w=600" },
        { id: 47, name: "Kitchen Dish Rack", category: "Kitchen", price: 550, image: "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=600" },
        { id: 48, name: "Wooden Cooking Spoon Set", category: "Kitchen", price: 250, image: "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=600" },
        { id: 49, name: "Glass Water Pitcher", category: "Kitchen", price: 399, image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=600" },
        { id: 50, name: "Dining Table Runner", category: "Kitchen", price: 350, image: "https://images.unsplash.com/photo-1603199506016-b9a594b593c0?w=600" },
        { id: 51, name: "Ceramic Serving Bowl", category: "Kitchen", price: 299, image: "https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=600" },
        { id: 52, name: "Kitchen Organizer Rack", category: "Kitchen", price: 750, image: "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=600" },
        { id: 53, name: "Wooden Chopping Board", category: "Kitchen", price: 450, image: "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=600" },
        { id: 54, name: "Minimalist Tea Set", category: "Kitchen", price: 999, image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=600" },
        { id: 55, name: "Glass Food Container", category: "Kitchen", price: 299, image: "https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=600" },
        { id: 56, name: "Woven Table Placemat", category: "Kitchen", price: 199, image: "https://images.unsplash.com/photo-1603199506016-b9a594b593c0?w=600" },
        { id: 57, name: "Salt and Pepper Set", category: "Kitchen", price: 250, image: "https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=600" },
        { id: 58, name: "Kitchen Apron", category: "Kitchen", price: 350, image: "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=600" },
        { id: 59, name: "Ceramic Butter Dish", category: "Kitchen", price: 299, image: "https://images.unsplash.com/photo-1603199506016-b9a594b593c0?w=600" },
        { id: 60, name: "Decorative Fruit Basket", category: "Kitchen", price: 450, image: "https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=600" },

        // HOME DECORATIONS (61-80)
        { id: 61, name: "Artificial Green Plant", category: "Decorations", price: 350, image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=600" },
        { id: 62, name: "Scented Soy Candle", category: "Decorations", price: 299, image: "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=600" },
        { id: 63, name: "Decorative Ceramic Vase", category: "Decorations", price: 499, image: "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=600" },
        { id: 64, name: "Boho Wall Decoration", category: "Decorations", price: 650, image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=600" },
        { id: 65, name: "Minimalist Photo Frame", category: "Decorations", price: 299, image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=600" },
        { id: 66, name: "Decorative Glass Vase", category: "Decorations", price: 399, image: "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=600" },
        { id: 67, name: "Wooden Candle Stand", category: "Decorations", price: 450, image: "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=600" },
        { id: 68, name: "Ceramic Plant Pot", category: "Decorations", price: 250, image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=600" },
        { id: 69, name: "Decorative Table Clock", category: "Decorations", price: 599, image: "https://images.unsplash.com/photo-1508057198894-247b23fe5ade?w=600" },
        { id: 70, name: "Rattan Wall Basket", category: "Decorations", price: 550, image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=600" },
        { id: 71, name: "Mini Ceramic Sculpture", category: "Decorations", price: 399, image: "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=600" },
        { id: 72, name: "Decorative Lantern", category: "Decorations", price: 650, image: "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=600" },
        { id: 73, name: "Macrame Plant Hanger", category: "Decorations", price: 350, image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=600" },
        { id: 74, name: "Abstract Wall Painting", category: "Decorations", price: 899, image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=600" },
        { id: 75, name: "Decorative Wooden Tray", category: "Decorations", price: 399, image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=600" },
        { id: 76, name: "Luxury Reed Diffuser", category: "Decorations", price: 499, image: "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=600" },
        { id: 77, name: "Artificial Flower Bouquet", category: "Decorations", price: 450, image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=600" },
        { id: 78, name: "Decorative Bookends", category: "Decorations", price: 399, image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=600" },
        { id: 79, name: "Natural Wood Sculpture", category: "Decorations", price: 750, image: "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=600" },
        { id: 80, name: "Cozy Fairy Lights", category: "Decorations", price: 299, image: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=600" },

        // BATHROOM & STORAGE (81-100)
        { id: 81, name: "Bathroom Towel Set", category: "Bathroom", price: 599, image: "https://images.unsplash.com/photo-1620626011761-996317b8d101?w=600" },
        { id: 82, name: "Bathroom Soap Dispenser", category: "Bathroom", price: 299, image: "https://images.unsplash.com/photo-1620626011761-996317b8d101?w=600" },
        { id: 83, name: "Woven Laundry Basket", category: "Bathroom", price: 750, image: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=600" },
        { id: 84, name: "Bathroom Organizer", category: "Bathroom", price: 399, image: "https://images.unsplash.com/photo-1620626011761-996317b8d101?w=600" },
        { id: 85, name: "Soft Bath Mat", category: "Bathroom", price: 350, image: "https://images.unsplash.com/photo-1620626011761-996317b8d101?w=600" },
        { id: 86, name: "Toothbrush Holder", category: "Bathroom", price: 199, image: "https://images.unsplash.com/photo-1620626011761-996317b8d101?w=600" },
        { id: 87, name: "Wooden Storage Box", category: "Bathroom", price: 450, image: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=600" },
        { id: 88, name: "Shower Curtain", category: "Bathroom", price: 599, image: "https://images.unsplash.com/photo-1618220179428-22790b461013?w=600" },
        { id: 89, name: "Bathroom Storage Shelf", category: "Bathroom", price: 850, image: "https://images.unsplash.com/photo-1620626011761-996317b8d101?w=600" },
        { id: 90, name: "Decorative Tissue Box", category: "Bathroom", price: 250, image: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=600" },
        { id: 91, name: "Acrylic Storage Container", category: "Bathroom", price: 299, image: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=600" },
        { id: 92, name: "Bathroom Mirror", category: "Bathroom", price: 999, image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=600" },
        { id: 93, name: "Wooden Bath Tray", category: "Bathroom", price: 499, image: "https://images.unsplash.com/photo-1620626011761-996317b8d101?w=600" },
        { id: 94, name: "Toiletry Storage Bag", category: "Bathroom", price: 350, image: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=600" },
        { id: 95, name: "Cotton Hand Towel", category: "Bathroom", price: 199, image: "https://images.unsplash.com/photo-1620626011761-996317b8d101?w=600" },
        { id: 96, name: "Rattan Storage Basket", category: "Bathroom", price: 550, image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=600" },
        { id: 97, name: "Bathroom Waste Bin", category: "Bathroom", price: 399, image: "https://images.unsplash.com/photo-1620626011761-996317b8d101?w=600" },
        { id: 98, name: "Minimalist Wall Hook", category: "Bathroom", price: 199, image: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=600" },
        { id: 99, name: "Storage Drawer Organizer", category: "Bathroom", price: 450, image: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=600" },
        { id: 100, name: "Luxury Bathrobe", category: "Bathroom", price: 899, image: "https://images.unsplash.com/photo-1620626011761-996317b8d101?w=600" }
    ];

    // =====================================
    // 2. ELEMENT REFERENCES
    // =====================================

    const productContainer = document.getElementById("productContainer");
    const searchInput = document.getElementById("searchInput");
    const categoryFilter = document.getElementById("categoryFilter");
    const cartCount = document.getElementById("cartCount");
    const cartItemsContainer = document.getElementById("cartItems");
    const cartTotal = document.getElementById("cartTotal");
    const contactForm = document.getElementById("contactForm");
    const newsletterForm = document.getElementById("newsletterForm");

    // =====================================
    // 3. SHOPPING CART
    // =====================================

    let cart = JSON.parse(localStorage.getItem("cozyCornerCart")) || [];

    function saveCart() {
        localStorage.setItem("cozyCornerCart", JSON.stringify(cart));
    }

    function formatPrice(price) {
        return "₱" + price.toLocaleString("en-PH", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });
    }

    // =====================================
    // 4. DISPLAY PRODUCTS
    // =====================================

    function displayProducts(productList = products) {

        if (!productContainer) return;

        productContainer.innerHTML = "";

        if (productList.length === 0) {
            productContainer.innerHTML = `
                <div class="col-12 text-center py-5">
                    <h4>No products found.</h4>
                    <p>Try searching for another product.</p>
                </div>
            `;
            return;
        }

        productList.forEach(product => {

            const productCard = document.createElement("div");
            productCard.className = "col-lg-3 col-md-4 col-sm-6 mb-4";

            productCard.innerHTML = `
                <div class="card product-card h-100 border-0 shadow-sm">

                    <img
                        src="${product.image}"
                        class="card-img-top product-image"
                        alt="${product.name}"
                        loading="lazy"
                        onerror="this.onerror=null;this.src='https://placehold.co/600x600/F8F5EF/49392D?text=The+Cozy+Corner';"
                    >

                    <div class="card-body d-flex flex-column">

                        <small class="text-muted">
                            ${product.category}
                        </small>

                        <h5 class="card-title mt-2">
                            ${product.name}
                        </h5>

                        <h5 class="product-price">
                            ${formatPrice(product.price)}
                        </h5>

                        <div class="mt-auto d-flex gap-2">

                            <button
                                class="btn btn-outline-dark btn-sm flex-fill"
                                data-action="details"
                                data-id="${product.id}">
                                View Details
                            </button>

                            <button
                                class="btn btn-dark btn-sm flex-fill"
                                data-action="add"
                                data-id="${product.id}">
                                Add to Cart
                            </button>

                        </div>

                    </div>
                </div>
            `;

            productContainer.appendChild(productCard);
        });
    }

    // =====================================
    // 5. SEARCH PRODUCTS
    // =====================================

    function filterProducts() {

        const searchTerm = searchInput
            ? searchInput.value.toLowerCase().trim()
            : "";

        const selectedCategory = categoryFilter
            ? categoryFilter.value
            : "all";

        const filteredProducts = products.filter(product => {

            const matchesSearch =
                product.name.toLowerCase().includes(searchTerm);

            const matchesCategory =
                selectedCategory === "all" ||
                product.category === selectedCategory;

            return matchesSearch && matchesCategory;
        });

        displayProducts(filteredProducts);
    }

    if (searchInput) {
        searchInput.addEventListener("input", filterProducts);
    }

    if (categoryFilter) {
        categoryFilter.addEventListener("change", filterProducts);
    }

    // =====================================
    // 6. ADD TO CART
    // =====================================

    function addToCart(productId) {

        const product = products.find(item => item.id === productId);

        if (!product) return;

        const existingItem = cart.find(item => item.id === productId);

        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({
                ...product,
                quantity: 1
            });
        }

        saveCart();
        updateCart();

        alert(`${product.name} added to your cart!`);
    }

    // =====================================
    // 7. UPDATE CART DISPLAY
    // =====================================

    function updateCart() {

        const totalItems = cart.reduce(
            (total, item) => total + item.quantity,
            0
        );

        if (cartCount) {
            cartCount.textContent = totalItems;
        }

        if (!cartItemsContainer) return;

        cartItemsContainer.innerHTML = "";

        if (cart.length === 0) {

            cartItemsContainer.innerHTML = `
                <div class="text-center py-4">
                    <p>Your shopping cart is empty.</p>
                    <p class="text-muted">Start shopping today!</p>
                </div>
            `;

        } else {

            cart.forEach(item => {

                const cartItem = document.createElement("div");

                cartItem.className =
                    "d-flex align-items-center gap-3 border-bottom py-3";

                cartItem.innerHTML = `
                    <img
                        src="${item.image}"
                        alt="${item.name}"
                        style="width:65px;height:65px;object-fit:cover;"
                    >

                    <div class="flex-grow-1">

                        <h6 class="mb-1">${item.name}</h6>

                        <small>${formatPrice(item.price)}</small>

                        <div class="d-flex align-items-center gap-2 mt-2">

                            <button
                                class="btn btn-sm btn-outline-secondary"
                                data-action="decrease"
                                data-id="${item.id}">
                                -
                            </button>

                            <span>${item.quantity}</span>

                            <button
                                class="btn btn-sm btn-outline-secondary"
                                data-action="increase"
                                data-id="${item.id}">
                                +
                            </button>

                            <button
                                class="btn btn-sm btn-outline-danger ms-auto"
                                data-action="remove"
                                data-id="${item.id}">
                                Remove
                            </button>

                        </div>
                    </div>
                `;

                cartItemsContainer.appendChild(cartItem);
            });
        }

        const total = cart.reduce(
            (sum, item) => sum + item.price * item.quantity,
            0
        );

        if (cartTotal) {
            cartTotal.textContent = formatPrice(total);
        }
    }

    // =====================================
    // 8. CART BUTTON ACTIONS
    // =====================================

    function changeQuantity(productId, amount) {

        const item = cart.find(item => item.id === productId);

        if (!item) return;

        item.quantity += amount;

        if (item.quantity <= 0) {
            cart = cart.filter(item => item.id !== productId);
        }

        saveCart();
        updateCart();
    }

    function removeFromCart(productId) {

        cart = cart.filter(item => item.id !== productId);

        saveCart();
        updateCart();
    }

    // =====================================
    // 9. VIEW PRODUCT DETAILS
    // =====================================

    function viewDetails(productId) {

        const product = products.find(item => item.id === productId);

        if (!product) return;

        const details = `
            Product: ${product.name}

            Category: ${product.category}

            Price: ${formatPrice(product.price)}

            Welcome to The Cozy Corner!
        `;

        alert(details);
    }

    // =====================================
    // 10. PRODUCT AND CART CLICK EVENTS
    // =====================================

    document.addEventListener("click", event => {

        const button = event.target.closest("[data-action]");

        if (!button) return;

        const action = button.dataset.action;
        const productId = Number(button.dataset.id);

        switch (action) {

            case "add":
                addToCart(productId);
                break;

            case "details":
                viewDetails(productId);
                break;

            case "increase":
                changeQuantity(productId, 1);
                break;

            case "decrease":
                changeQuantity(productId, -1);
                break;

            case "remove":
                removeFromCart(productId);
                break;
        }
    });

    // =====================================
    // 11. CONTACT FORM
    // =====================================

    if (contactForm) {

        contactForm.addEventListener("submit", event => {

            event.preventDefault();

            const name = document.getElementById("contactName")?.value.trim();
            const email = document.getElementById("contactEmail")?.value.trim();
            const message = document.getElementById("contactMessage")?.value.trim();

            if (!name || !email || !message) {
                alert("Please complete all contact form fields.");
                return;
            }

            alert(`Thank you, ${name}! Your message has been received in this demo.`);

            contactForm.reset();
        });
    }

    // =====================================
    // 12. NEWSLETTER SUBSCRIPTION
    // =====================================

    if (newsletterForm) {

        newsletterForm.addEventListener("submit", event => {

            event.preventDefault();

            alert("Thank you for subscribing to The Cozy Corner!");

            newsletterForm.reset();
        });
    }

    // =====================================
    // 13. SMOOTH NAVIGATION
    // =====================================

    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", event => {

            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const target = document.querySelector(targetId);

            if (target) {
                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });
    });

    // =====================================
    // 14. INITIALIZE WEBSITE
    // =====================================

    displayProducts();
    updateCart();

    console.log("The Cozy Corner website initialized successfully!");
    console.log(`Total products: ${products.length}`);
    console.log("Shopping cart is ready.");

});
