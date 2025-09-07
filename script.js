// script.js (corrected)

// Dummy product data
const products = [
  // Electronics
  {
    name: "iPhone 14 Pro",
    category: "electronics",
    img: "https://www.gizmochina.com/wp-content/uploads/2022/04/Apple-iPhone-14-Pro-500x500.png?x70461",
    stores: [
      { name: "Amazon", price: 110000, link: "https://amazon.com" },
      { name: "Flipkart", price: 108000, link: "https://flipkart.com" },
      { name: "Ajio", price: 111000, link: "https://ajio.com" }
    ],
    reviews: ["Excellent camera!", "Smooth performance."]
  },
  {
    name: "Samsung Galaxy S23",
    category: "electronics",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSSyTpchiqln1Y36qXFprzJSgx3tpKb4HmWQQ&s",
    stores: [
      { name: "Amazon", price: 95000, link: "https://amazon.com" },
      { name: "Myntra", price: 94000, link: "https://myntra.com" },
      { name: "Flipkart", price: 100000, link: "https://flipkart.com" }
    ],
    reviews: ["Great display.", "Battery lasts long."]
  },
  {
    name: "Sony Headphones",
    category: "electronics",
    img: "https://imageio.forbes.com/specials-images/imageserve/668613ac110398bb47dfd452/Sony-ULT-Wear-headphones-with-their-hard-case-/960x0.jpg?format=jpg&width=960",
    stores: [
      { name: "Amazon", price: 120000, link: "https://amazon.com" },
      { name: "Flipkart", price: 115000, link: "https://flipkart.com" },
      { name: "Ajio", price: 110008, link: "https://ajio.com" }
    ],
    reviews: ["Noise cancellation is superb.", "Very comfortable."]
  },
  {
    name: "Dell Laptop",
    category: "electronics",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRYDy3NL0dsNmwTQMb4yKaH0LjJazjsSSqN4w&s",
    stores: [
      { name: "Amazon", price: 70000, link: "https://amazon.com" },
      { name: "Flipkart", price: 69000, link: "https://flipkart.com" },
      { name: "Ajio", price: 90000, link: "https://ajio.com" }
    ],
    reviews: ["Fast and reliable.", "Good for work."]
  },

  // Cosmetics
  {
    name: "Nykaa Lipstick",
    category: "cosmetics",
    img: "https://images-cdn.ubuy.co.id/6353776bc13c7f71816ca92f-nykaa-so-matte-lipstick-dirty-peach-45.jpg",
    stores: [
      { name: "Nykaa", price: 700, link: "https://nykaa.com" },
      { name: "Amazon", price: 600, link: "https://amazon.com" },
      { name: "Flipkart", price: 450, link: "https://flipkart.com" }
    ],
    reviews: ["Lovely shades.", "Smooth texture."]
  },
  {
    name: "Lakme Foundation",
    category: "cosmetics",
    img: "https://assets.myntassets.com/w_412,q_30,dpr_3,fl_progressive,f_webp/assets/images/25012698/2023/10/12/28b8b0d0-6145-4edd-ba0f-0d69a97b75441697090813553LakmeAbsoluteLuminousLong-LastingSkinTintFoundation23ml-Neut1.jpg",
    stores: [
      { name: "Nykaa", price: 300, link: "https://nykaa.com" },
      { name: "Amazon", price: 240, link: "https://amazon.com" },
      { name: "Ajio", price: 260, link: "https://ajio.com" }
    ],
    reviews: ["Blends perfectly.", "Good coverage."]
  },
  {
    name: "Maybelline Mascara",
    category: "cosmetics",
    img: "https://cdn.grofers.com/da/cms-assets/cms/product/3b51d6b7-1a2a-476e-b663-adac08340692.jpg",
    stores: [
      { name: "Nykaa", price: 150, link: "https://nykaa.com" },
      { name: "Amazon", price: 140, link: "https://amazon.com" },
      { name: "Flipkart", price: 135, link: "https://flipkart.com" }
    ],
    reviews: ["Long lashes effect.", "Affordable and great."]
  },

  {
    name: "Face Cream",
    category: "cosmetics",
    img: "https://images.mamaearth.in/catalog/product/1/_/1_45.jpg?format=auto&height=600",
    stores: [
      { name: "Nykaa", price: 299, link: "https://nykaa.com" },
      { name: "Amazon", price: 260, link: "https://amazon.com" },
      { name: "Flipkart", price: 250, link: "https://flipkart.com" }
    ],
    reviews: ["Moisturizing.", "Good for daily use."]
  },

  // Clothing
  {
    name: "T-Shirt",
    category: "clothing",
    img: "https://assets.ajio.com/medias/sys_master/root/20230728/StyD/64c3d91deebac147fc936655/-473Wx593H-466398010-black-MODEL.jpg",
    stores: [
      { name: "Myntra", price: 600, link: "https://myntra.com" },
      { name: "Ajio", price: 500, link: "https://ajio.com" },
      { name: "Amazon", price: 550, link: "https://amazon.com" }
    ],
    reviews: ["Good quality.", "Comfortable."]
  },
  {
    name: "Denim Jeans",
    category: "clothing",
    img: "https://sassafras.in/cdn/shop/files/SFPANT5118-1.jpg?v=1757069892",
    stores: [
      { name: "Myntra", price: 1100, link: "https://myntra.com" },
      { name: "Ajio", price: 1000, link: "https://ajio.com" },
      { name: "Amazon", price: 900, link: "https://amazon.com" }
    ],
    reviews: ["Perfect fit.", "Trendy style."]
  },
  {
    name: "Hoodie Jacket",
    category: "clothing",
    img: "https://www.rockit.co.in/cdn/shop/files/2240102550-1-38_1.jpg?v=1735555581",
    stores: [
      { name: "Myntra", price: 1000, link: "https://myntra.com" },
      { name: "Ajio", price: 900, link: "https://ajio.com" },
      { name: "Amazon", price: 950, link: "https://amazon.com" }
    ],
    reviews: ["Warm and cozy.", "Stylish."]
  },
  {
    name: "Ethnic Kurta",
    category: "clothing",
    img: "https://fashor.com/cdn/shop/files/22656_1.jpg?v=1695193014",
    stores: [
      { name: "Myntra", price: 800, link: "https://myntra.com" },
      { name: "Ajio", price: 750, link: "https://ajio.com" },
      { name: "Flipkart", price: 740, link: "https://flipkart.com" }
    ],
    reviews: ["Traditional look.", "Good fabric."]
  }
]; // <-- IMPORTANT: closed the products array here

const productList = document.getElementById("productList");
const searchBar = document.getElementById("searchBar");
const categoryFilter = document.getElementById("categoryFilter");
const priceFilter = document.getElementById("priceFilter");

// Display products
function displayProducts(filteredProducts) {
  productList.innerHTML = "";
  filteredProducts.forEach(product => {
    const card = document.createElement("div");
    card.className = "product-card";

    card.innerHTML = `
      <img src="${product.img}" alt="${product.name}">
      <h3>${product.name}</h3>
      ${product.stores.map(store => `
        <p class="store">${store.name} - 
          <span class="price">₹${Number(store.price).toLocaleString()}</span>
          <a href="${store.link}" target="_blank" rel="noopener noreferrer">
            <button>Buy Now</button>
          </a>
        </p>
      `).join("")}
      <div class="review">⭐ Reviews: ${product.reviews.join(", ")}</div>
    `;
    productList.appendChild(card);
  });
}

// Filtering
function filterProducts() {
  const searchValue = (searchBar?.value || "").toLowerCase();
  const categoryValue = categoryFilter?.value || "all";
  const priceValue = priceFilter?.value || "all";

  let filtered = products.filter(product =>
    product.name.toLowerCase().includes(searchValue) &&
    (categoryValue === "all" || product.category === categoryValue)
  );

  if (priceValue !== "all") {
    filtered = filtered.filter(product => {
      const minPrice = Math.min(...product.stores.map(s => s.price));
      if (priceValue === "low") return minPrice < 1000;        // low: < ₹1,000
      if (priceValue === "mid") return minPrice >= 1000 && minPrice <= 50000; // mid: ₹1,000 - ₹50,000
      if (priceValue === "high") return minPrice > 50000;     // high: > ₹50,000
      return true;
    });
  }

  displayProducts(filtered);
}

// Event listeners (guarded in case elements are missing)
if (searchBar) searchBar.addEventListener("input", filterProducts);
if (categoryFilter) categoryFilter.addEventListener("change", filterProducts);
if (priceFilter) priceFilter.addEventListener("change", filterProducts);

// Initial load
displayProducts(products);
