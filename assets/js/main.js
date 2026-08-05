/* ==========================================================================
   BM FURNITURES - CORE JAVASCRIPT & PRODUCT CATALOG LOGIC
   ========================================================================== */

const WHATSAPP_PHONE = "923055611428";

// Product Database
const PRODUCTS_DATA = [
  // Beds Category
  {
    id: "bed-01",
    name: "Royal Velvet Tufted Master Bed",
    category: "beds",
    categoryLabel: "Bedrooms",
    image: "Bed/IMG-20260804-WA0016.jpg.jpeg",
    description: "Premium velvet fabric tufting with hand-finished mahogany frame, reinforced support system, and luxury ergonomics.",
    material: "Mahogany Wood & High-Density Velvet",
    dimensions: "King (6ft x 6.5ft)",
    featured: true
  },
  {
    id: "bed-02",
    name: "Imperial Gold Master Bed Set",
    category: "beds",
    categoryLabel: "Bedrooms",
    image: "Bed/IMG-20260804-WA0024.jpg.jpeg",
    description: "Intricately hand-carved solid wood frame finished in vintage champagne gold leafing with matching side stands.",
    material: "Teak Wood & Antique Gold Finish",
    dimensions: "King Size",
    featured: true
  },
  {
    id: "bed-03",
    name: "Modern Minimalist Platform Bed",
    category: "beds",
    categoryLabel: "Bedrooms",
    image: "Bed/IMG-20260804-WA0027.jpg.jpeg",
    description: "Clean aesthetic low-profile bed structure with padded suede headboard and integrated LED mood lighting ambient base.",
    material: "Engineered Hardwood & Premium Suede",
    dimensions: "King / Queen Available",
    featured: false
  },
  {
    id: "bed-04",
    name: "Bespoke Upholstered King Bed",
    category: "beds",
    categoryLabel: "Bedrooms",
    image: "Bed/IMG-20260804-WA0028.jpg.jpeg",
    description: "Contemporary plush padded headboard upholstered in stain-resistant Italian linen with reinforced solid oak slatted base.",
    material: "Solid Oak & Stain-Proof Fabric",
    dimensions: "King (6ft x 6.5ft)",
    featured: true
  },
  {
    id: "bed-05",
    name: "Classic Crown Carved Wooden Bed",
    category: "beds",
    categoryLabel: "Bedrooms",
    image: "Bed/IMG-20260804-WA0030.jpg.jpeg",
    description: "Heritage craftsmanship featuring regal crown carvings, rich walnut polish, and timeless durability.",
    material: "Pure Sheesham Wood",
    dimensions: "King Size",
    featured: false
  },
  {
    id: "bed-06",
    name: "Elegance Wingback Luxury Bed",
    category: "beds",
    categoryLabel: "Bedrooms",
    image: "Bed/IMG-20260804-WA0031.jpg.jpeg",
    description: "Sophisticated wingback design with diamond stitch tufting and plush memory foam backing.",
    material: "Solid Teak & Microfiber Velvet",
    dimensions: "King Size",
    featured: false
  },
  {
    id: "bed-07",
    name: "Luxury Leatherette Headboard Bed",
    category: "beds",
    categoryLabel: "Bedrooms",
    image: "Bed/IMG-20260804-WA0032.jpg.jpeg",
    description: "Ultra modern genuine leatherette padded backrest paired with dark ebony polished side panels.",
    material: "Ebony Wood & Premium Leatherette",
    dimensions: "King Size",
    featured: false
  },
  {
    id: "bed-08",
    name: "Vintage Solid Sheesham Bed",
    category: "beds",
    categoryLabel: "Bedrooms",
    image: "Bed/IMG-20260804-WA0033.jpg.jpeg",
    description: "Natural wood grain texture preserved under lacquer finish, highlighting pure Pakistani woodworking artistry.",
    material: "100% Seasoned Sheesham",
    dimensions: "King Size",
    featured: false
  },
  {
    id: "bed-09",
    name: "Contemporary Low-Profile Bed",
    category: "beds",
    categoryLabel: "Bedrooms",
    image: "Bed/IMG-20260804-WA0034.jpg.jpeg",
    description: "Sleek architectural design engineered for modern luxury apartments and master suites.",
    material: "Hardwood & Linen Blend",
    dimensions: "Queen / King",
    featured: false
  },
  {
    id: "bed-10",
    name: "Sultan Gold Inlay Bed Structure",
    category: "beds",
    categoryLabel: "Bedrooms",
    image: "Bed/IMG-20260804-WA0036.jpg.jpeg",
    description: "Royal royal design adorned with brass metal trim inlays and plush champagne fabric inserts.",
    material: "Teak Wood & Brass Inlays",
    dimensions: "King Size",
    featured: true
  },
  {
    id: "bed-11",
    name: "Modern Geometric Tufted Bed",
    category: "beds",
    categoryLabel: "Bedrooms",
    image: "Bed/IMG-20260804-WA0038.jpg.jpeg",
    description: "Eye-catching geometric panel layout headboard with soft ambient backlighting support.",
    material: "Polished Walnut & Chenille Fabric",
    dimensions: "King Size",
    featured: false
  },
  {
    id: "bed-12",
    name: "Luxury Bedroom Suite Master Bed",
    category: "beds",
    categoryLabel: "Bedrooms",
    image: "Bed/IMG-20260804-WA0039.jpg.jpeg",
    description: "Complete master bedroom centerpiece crafted with dual nightstands and matching dresser frame option.",
    material: "Mahogany & Velvet Upholstery",
    dimensions: "King Size",
    featured: false
  },
  {
    id: "bed-13",
    name: "Regency Emerald Velvet Bed",
    category: "beds",
    categoryLabel: "Bedrooms",
    image: "Bed/IMG-20260804-WA0041.jpg.jpeg",
    description: "Rich emerald jewel-toned velvet headboard accented with golden brass metallic feet.",
    material: "Jewel Velvet & Gold Legs",
    dimensions: "King Size",
    featured: false
  },
  {
    id: "bed-14",
    name: "Nordic Comfort Cushion Bed",
    category: "beds",
    categoryLabel: "Bedrooms",
    image: "Bed/IMG-20260804-WA0043.jpg.jpeg",
    description: "Scandi-inspired light oak frame equipped with removable dual cushion headboard pillows.",
    material: "White Oak & Textured Cotton",
    dimensions: "King Size",
    featured: false
  },
  {
    id: "bed-15",
    name: "Signature BM Heritage Master Bed",
    category: "beds",
    categoryLabel: "Bedrooms",
    image: "Bed/IMG-20260804-WA0044.jpg.jpeg",
    description: "Flagship master bed model featuring hand-worked wood details, custom stain options, and supreme comfort.",
    material: "Hand-Selected Solid Wood",
    dimensions: "Bespoke / Custom Sizes",
    featured: true
  },

  // Chairs Category
  {
    id: "chair-01",
    name: "Executive Ergonomic Leather Armchair",
    category: "chairs",
    categoryLabel: "Seating",
    image: "Chairs/IMG-20260804-WA0017.jpg.jpeg",
    description: "Ergonomically sculpted high-back armchair wrapped in full-grain genuine leather with swivel metal base.",
    material: "Genuine Leather & Steel Frame",
    dimensions: "Standard Executive",
    featured: true
  },
  {
    id: "chair-02",
    name: "Modern Accent Lounge Armchair",
    category: "chairs",
    categoryLabel: "Seating",
    image: "Chairs/IMG-20260804-WA0018.jpg.jpeg",
    description: "Sculpted minimalist armchair with curved wooden arms and cozy textured upholstery.",
    material: "Solid Beechwood & Bouclé",
    dimensions: "Single Accent Chair",
    featured: true
  },
  {
    id: "chair-03",
    name: "Royal Velvet Gold-Base Chair",
    category: "chairs",
    categoryLabel: "Seating",
    image: "Chairs/IMG-20260804-WA0019.jpg.jpeg",
    description: "Glamorous vanity or lounge accent chair with electroplated gold stainless steel pedestal.",
    material: "Plush Velvet & Gold Stainless Steel",
    dimensions: "Lounge Size",
    featured: false
  },
  {
    id: "chair-04",
    name: "Designer Dining Chair Set",
    category: "chairs",
    categoryLabel: "Seating",
    image: "Chairs/IMG-20260804-WA0020.jpg.jpeg",
    description: "Sophisticated dining chairs with contoured supportive backs and scratch-resistant matte polish.",
    material: "Teak Wood Frame & Linen Seat",
    dimensions: "Set of 6 / Individual",
    featured: false
  },
  {
    id: "chair-05",
    name: "Luxury Bouclé Shell Armchair",
    category: "chairs",
    categoryLabel: "Seating",
    image: "Chairs/IMG-20260804-WA0026.jpg.jpeg",
    description: "Trendy shell-shaped silhouette in ultra-soft off-white bouclé fabric.",
    material: "Premium Bouclé Fabric",
    dimensions: "Accent Lounge",
    featured: true
  },
  {
    id: "chair-06",
    name: "Classic Teak Wood Reading Chair",
    category: "chairs",
    categoryLabel: "Seating",
    image: "Chairs/IMG-20260804-WA0037.jpg.jpeg",
    description: "Handcrafted heirloom reading chair with deep cushioning and matching footstool option.",
    material: "Solid Teak Wood",
    dimensions: "Comfort Armchair",
    featured: false
  },
  {
    id: "chair-07",
    name: "Bespoke High-Back Accent Chair",
    category: "chairs",
    categoryLabel: "Seating",
    image: "Chairs/IMG-20260804-WA0042.jpg.jpeg",
    description: "Dramatic high backrest chair styled for luxury foyer or fireplace reading nooks.",
    material: "Hardwood & Velvet",
    dimensions: "High Back",
    featured: false
  },

  // Sofas Category
  {
    id: "sofa-01",
    name: "Premium L-Shape Corner Sectional Sofa",
    category: "sofas",
    categoryLabel: "Living Room",
    image: "Sofas/IMG-20260804-WA0021.jpg.jpeg",
    description: "Spacious L-shaped modular sectional sofa engineered with high-resilience foam and stain-shield fabric.",
    material: "High-Density Foam & Linen Blend",
    dimensions: "10ft x 7ft Modular",
    featured: true
  },
  {
    id: "sofa-02",
    name: "Chesterfield Royal Leatherette Sofa",
    category: "sofas",
    categoryLabel: "Living Room",
    image: "Sofas/IMG-20260804-WA0022.jpg.jpeg",
    description: "Classic British Chesterfield design featuring hand-applied button tufting and deep buttoned arms.",
    material: "Vintage Leatherette & Mahogany",
    dimensions: "3-Seater (84 inches)",
    featured: true
  },
  {
    id: "sofa-03",
    name: "Modern Velvet Cloud Living Sofa",
    category: "sofas",
    categoryLabel: "Living Room",
    image: "Sofas/IMG-20260804-WA0023.jpg.jpeg",
    description: "Ultra-plush cloud seating experience with down-alternative filling and super soft performance velvet.",
    material: "Performance Velvet & Metal Base",
    dimensions: "3-Seater + Ottoman",
    featured: true
  },
  {
    id: "sofa-04",
    name: "Luxury Italian Style Curved Sofa",
    category: "sofas",
    categoryLabel: "Living Room",
    image: "Sofas/IMG-20260804-WA0025.jpg.jpeg",
    description: "Avant-garde organic curved silhouette that acts as a centerpiece in high-end living spaces.",
    material: "Structured Hardwood & Velvet",
    dimensions: "Curved 4-Seater",
    featured: false
  },
  {
    id: "sofa-05",
    name: "Signature 7-Piece Living Suite",
    category: "sofas",
    categoryLabel: "Living Room",
    image: "Sofas/IMG-20260804-WA0029.jpg.jpeg",
    description: "Complete formal drawing room set including 3-seater, 2-seater, single armchairs and matching center table.",
    material: "Pure Sheesham Wood & Brocade",
    dimensions: "Full Drawing Room Suite",
    featured: true
  }
];

// WhatsApp Inquiry Trigger
function openWhatsAppInquiry(productName, categoryName) {
  const message = `Hello BM Furnitures! I am interested in inquiring about the price and details for: *${productName}* (${categoryName || 'Furniture'}). Please provide availability and quote.`;
  const encodedMsg = encodeURIComponent(message);
  const whatsappUrl = `https://wa.me/${WHATSAPP_PHONE}?text=${encodedMsg}`;
  window.open(whatsappUrl, "_blank");
}

// Global WhatsApp direct contact
function openGeneralWhatsApp() {
  const message = `Hello BM Furnitures! I would like to consult regarding your custom furniture collections and pricing.`;
  const encodedMsg = encodeURIComponent(message);
  window.open(`https://wa.me/${WHATSAPP_PHONE}?text=${encodedMsg}`, "_blank");
}

// UI Controllers
document.addEventListener("DOMContentLoaded", () => {
  // Mobile Nav Toggle & Backdrop Overlay
  const mobileToggle = document.getElementById("mobileToggle");
  const navMenu = document.getElementById("navMenu");
  
  if (mobileToggle && navMenu) {
    // Create backdrop overlay for mobile menu
    let navOverlay = document.createElement("div");
    navOverlay.className = "nav-overlay";
    document.body.appendChild(navOverlay);

    function toggleMenu(open) {
      const shouldOpen = open !== undefined ? open : !navMenu.classList.contains("active");
      if (shouldOpen) {
        navMenu.classList.add("active");
        navOverlay.classList.add("active");
        document.body.style.overflow = "hidden";
        const icon = mobileToggle.querySelector("i");
        if (icon) icon.className = "fas fa-times";
      } else {
        navMenu.classList.remove("active");
        navOverlay.classList.remove("active");
        document.body.style.overflow = "";
        const icon = mobileToggle.querySelector("i");
        if (icon) icon.className = "fas fa-bars";
      }
    }

    mobileToggle.addEventListener("click", () => toggleMenu());
    navOverlay.addEventListener("click", () => toggleMenu(false));

    // Close menu when tapping any nav link
    const navLinks = navMenu.querySelectorAll(".nav-link");
    navLinks.forEach(link => {
      link.addEventListener("click", () => toggleMenu(false));
    });
  }

  // Catalog Renderer (if container exists)
  const catalogGrid = document.getElementById("catalogGrid");
  const featuredGrid = document.getElementById("featuredGrid");
  const searchInput = document.getElementById("catalogSearch");
  const filterBtns = document.querySelectorAll(".filter-btn");

  let currentCategory = "all";
  let searchQuery = "";

  function renderProducts() {
    if (!catalogGrid) return;

    const filtered = PRODUCTS_DATA.filter(item => {
      const matchesCat = currentCategory === "all" || item.category === currentCategory;
      const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            item.material.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCat && matchesSearch;
    });

    if (filtered.length === 0) {
      catalogGrid.innerHTML = `
        <div style="grid-column: 1/-1; text-align: center; padding: 4rem 1rem;">
          <i class="fas fa-search" style="font-size: 3rem; color: var(--gold-primary); margin-bottom: 1rem;"></i>
          <h3>No items matched your search</h3>
          <p style="color: var(--text-muted); margin-top: 0.5rem;">Try selecting a different category or search term.</p>
        </div>
      `;
      return;
    }

    catalogGrid.innerHTML = filtered.map(item => `
      <div class="product-card" data-id="${item.id}" onclick="openProductModal('${item.id}')" style="cursor: pointer;">
        <div class="product-thumb">
          <span class="product-badge">${item.categoryLabel}</span>
          <img src="${item.image}" alt="${item.name}" loading="lazy" />
          <button class="quick-view-btn" onclick="event.stopPropagation(); openProductModal('${item.id}')" title="Quick View">
            <i class="fas fa-eye"></i>
          </button>
        </div>
        <div class="product-info">
          <span class="product-cat">${item.categoryLabel}</span>
          <h3 class="product-name">${item.name}</h3>
          <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 1rem;">${item.material}</p>
          <div class="product-price-tag">
            <div>
              <span class="price-text">Price:</span>
              <div class="price-value">Inquire via WhatsApp</div>
            </div>
            <button class="btn btn-whatsapp" style="padding: 0.5rem 1rem; font-size: 0.85rem;" onclick="event.stopPropagation(); openWhatsAppInquiry('${item.name.replace(/'/g, "\\'")}', '${item.categoryLabel}')">
              <i class="fab fa-whatsapp"></i> Inquire
            </button>
          </div>
        </div>
      </div>
    `).join("");
  }

  // Render Featured Items on Homepage
  if (featuredGrid) {
    const featuredItems = PRODUCTS_DATA.filter(p => p.featured).slice(0, 6);
    featuredGrid.innerHTML = featuredItems.map(item => `
      <div class="product-card" onclick="openProductModal('${item.id}')" style="cursor: pointer;">
        <div class="product-thumb">
          <span class="product-badge">${item.categoryLabel}</span>
          <img src="${item.image}" alt="${item.name}" loading="lazy" />
          <button class="quick-view-btn" onclick="event.stopPropagation(); openProductModal('${item.id}')" title="Quick View">
            <i class="fas fa-eye"></i>
          </button>
        </div>
        <div class="product-info">
          <span class="product-cat">${item.categoryLabel}</span>
          <h3 class="product-name">${item.name}</h3>
          <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 1rem;">${item.material}</p>
          <div class="product-price-tag">
            <div>
              <span class="price-text">Pricing:</span>
              <div class="price-value">On Request</div>
            </div>
            <button class="btn btn-whatsapp" style="padding: 0.5rem 1rem; font-size: 0.85rem;" onclick="event.stopPropagation(); openWhatsAppInquiry('${item.name.replace(/'/g, "\\'")}', '${item.categoryLabel}')">
              <i class="fab fa-whatsapp"></i> Inquire
            </button>
          </div>
        </div>
      </div>
    `).join("");
  }

  // Filter Listeners
  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      filterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      currentCategory = btn.getAttribute("data-category");
      renderProducts();
    });
  });

  // Search Listener
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      searchQuery = e.target.value;
      renderProducts();
    });
  }

  // Initial catalog render
  renderProducts();
});

// Modal Controller
function openProductModal(productId) {
  const item = PRODUCTS_DATA.find(p => p.id === productId);
  if (!item) return;

  const modalOverlay = document.getElementById("productModal");
  if (!modalOverlay) return;

  document.getElementById("modalImg").src = item.image;
  document.getElementById("modalImg").alt = item.name;
  document.getElementById("modalCat").innerText = item.categoryLabel;
  document.getElementById("modalTitle").innerText = item.name;
  document.getElementById("modalDesc").innerText = item.description;
  document.getElementById("modalMaterial").innerText = item.material;
  document.getElementById("modalDimensions").innerText = item.dimensions;

  const modalWaBtn = document.getElementById("modalWaBtn");
  if (modalWaBtn) {
    modalWaBtn.onclick = () => openWhatsAppInquiry(item.name, item.categoryLabel);
  }

  modalOverlay.classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeProductModal() {
  const modalOverlay = document.getElementById("productModal");
  if (modalOverlay) {
    modalOverlay.classList.remove("active");
    document.body.style.overflow = "";
  }
}
