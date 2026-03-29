// ================================================================
//  SCRIPT PRINCIPAL — Ne pas modifier sauf si tu sais ce que tu fais
// ================================================================

let activeCategory = "all";
let searchQuery = "";

// Génère le HTML d'une carte produit
function createCard(product) {
    const badge = product.badge
        ? `<span class="card-badge">${product.badge}</span>`
        : "";

    const originalPrice = product.originalPrice
        ? `<span class="price-original">${product.originalPrice}</span>`
        : "";

    return `
        <div class="product-card" data-category="${product.category}">
            <div class="card-image-wrapper">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
                ${badge}
                <span class="card-store">${product.store}</span>
            </div>
            <div class="card-body">
                <p class="card-name">${product.name}</p>
                <div class="card-price">
                    <span class="price-current">${product.price}</span>
                    ${originalPrice}
                </div>
                <a href="${product.link}" class="card-btn" target="_blank" rel="nofollow noopener noreferrer">
                    Voir le produit →
                </a>
            </div>
        </div>
    `;
}

// Affiche les produits filtrés
function renderProducts() {
    const grid = document.getElementById("productsGrid");
    const noResults = document.getElementById("noResults");

    const filtered = products.filter(p => {
        const matchCategory = activeCategory === "all" || p.category === activeCategory;
        const matchSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
        return matchCategory && matchSearch;
    });

    if (filtered.length === 0) {
        grid.innerHTML = "";
        noResults.style.display = "block";
    } else {
        noResults.style.display = "none";
        grid.innerHTML = filtered.map(createCard).join("");
    }
}

// Filtres par catégorie
document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        activeCategory = btn.dataset.category;
        renderProducts();
    });
});

// Recherche
document.getElementById("search").addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderProducts();
});

// Chargement initial
renderProducts();
