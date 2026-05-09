const products = [
  {
    id: 1,
    name: 'البقلاوة التونسية ',
    description: 'Baklava tunisien authentique aux couches d\'amandes, pistaches et miel pur.',
    price: '24.99',
    image: '/assets/baklava.png',
    tag: 'Best-seller'
  },
  {
    id: 2,
    name: 'Makroudh Traditionnel',
    description: 'Gâteau de semoule en forme de losange fourré à la pâte de dattes.',
    price: '18.50',
    image: '/assets/makroudh.png',
    tag: 'Classique'
  },


  {
    id: 5,
    name: 'Sélection Zrir',
    description: 'Pâte riche faite de graines de sésame grillées, noix et miel.',
    price: '22.00',
    image: '/assets/zrir.png', // Fallback for now
    tag: 'Nutritif'
  },
  {
    id: 6,
    name: 'Kaak Warka',
    description: '',
    price: '26.00',
    image: '/assets/kaak_warka.png',
    tag: 'Premium'
  },
  {
    id: 7,
    name: 'الصمصة (Samsa)',
    description: 'Pâtisseries triangulaires croustillantes fourrées aux noix grillées et au miel.',
    price: '19.50',
    image: '/assets/samsa11.png',
    tag: 'Croustillant'
  }
];

let cartCount = 0; // Keeping this if needed for other logic, or I'll just remove it if it's unused

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  renderProducts();
  setupHeaderScroll();
});

function renderProducts() {
  const grid = document.getElementById('product-grid');
  if (!grid) return;

  grid.innerHTML = products.map(product => `
    <div class="product-card">
      <div class="product-img-container">
        <img src="${product.image}" alt="${product.name}" loading="lazy">
      </div>
      <div class="product-info">
        <h3>${product.name}</h3>
        <p class="product-desc">${product.description}</p>
        <div class="product-footer">
          <span class="price">${product.price} TND</span>
        </div>
      </div>
    </div>
  `).join('');
}

function setupHeaderScroll() {
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });
}


