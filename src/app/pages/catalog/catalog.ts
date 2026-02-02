import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from '../../components/header/header';
import { FooterComponent } from '../../components/footer/footer';
import { ProductCardComponent } from '../../components/product-card/product-card';

@Component({
  selector: 'app-catalog',
  imports: [CommonModule, HeaderComponent, FooterComponent, ProductCardComponent],
  templateUrl: './catalog.html'
})
export class CatalogComponent {
  selectedCategory = 'all';
  
  categories = [
    { id: 'all', name: 'Todos' },
    { id: 'tortas', name: 'Tortas' },
    { id: 'cupcakes', name: 'Cupcakes' },
    { id: 'macarons', name: 'Macarons' },
    { id: 'galletas', name: 'Galletas' },
    { id: 'postres', name: 'Postres' }
  ];

  allProducts = [
    {
      name: 'Torta de Chocolate Premium',
      description: 'Deliciosa torta de chocolate con crema suiza y decoración elegante',
      price: 45000,
      image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&h=600&fit=crop',
      category: 'Tortas'
    },
    {
      name: 'Cupcakes de Vainilla',
      description: 'Exquisitos cupcakes con frosting de vainilla y decoración floral',
      price: 3500,
      image: 'https://images.unsplash.com/photo-1614707267537-b85aaf00c4b7?w=800&h=600&fit=crop',
      category: 'Cupcakes'
    },
    {
      name: 'Macarons Surprise',
      description: 'Delicados macarons franceses en sabores variados',
      price: 2500,
      image: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=800&h=600&fit=crop',
      category: 'Macarons'
    },
    {
      name: 'Torta Red Velvet',
      description: 'Clásica torta red velvet con queso crema y frutos rojos',
      price: 48000,
      image: 'https://images.unsplash.com/photo-1614707267537-b85aaf00c4b7?w=800&h=600&fit=crop',
      category: 'Tortas'
    },
    {
      name: 'Torta de Fresa',
      description: 'Fresca torta de fresa con crema batida y frutas frescas',
      price: 42000,
      image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=800&h=600&fit=crop',
      category: 'Tortas'
    },
    {
      name: 'Cupcakes de Chocolate',
      description: 'Irresistibles cupcakes de chocolate con ganache',
      price: 3800,
      image: 'https://images.unsplash.com/photo-1587668178277-295251f900ce?w=800&h=600&fit=crop',
      category: 'Cupcakes'
    },
    {
      name: 'Galletas Decoradas',
      description: 'Hermosas galletas decoradas a mano con diseños personalizados',
      price: 2000,
      image: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=800&h=600&fit=crop',
      category: 'Galletas'
    },
    {
      name: 'Tiramisú Clásico',
      description: 'Auténtico tiramisú italiano con café y cacao',
      price: 15000,
      image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=800&h=600&fit=crop',
      category: 'Postres'
    },
    {
      name: 'Macarons de Lavanda',
      description: 'Delicados macarons con sabor a lavanda y miel',
      price: 2800,
      image: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=800&h=600&fit=crop',
      category: 'Macarons'
    },
    {
      name: 'Torta de Limón',
      description: 'Refrescante torta de limón con merengue italiano',
      price: 40000,
      image: 'https://images.unsplash.com/photo-1621303837174-89787a7d4729?w=800&h=600&fit=crop',
      category: 'Tortas'
    },
    {
      name: 'Cupcakes de Red Velvet',
      description: 'Cupcakes red velvet con queso crema y decoración elegante',
      price: 4000,
      image: 'https://images.unsplash.com/photo-1614707267537-b85aaf00c4b7?w=800&h=600&fit=crop',
      category: 'Cupcakes'
    },
    {
      name: 'Cheesecake de Fresa',
      description: 'Cremoso cheesecake con compota de fresa casera',
      price: 18000,
      image: 'https://images.unsplash.com/photo-1524351199678-941a58a3df50?w=800&h=600&fit=crop',
      category: 'Postres'
    }
  ];

  get filteredProducts() {
    if (this.selectedCategory === 'all') {
      return this.allProducts;
    }
    return this.allProducts.filter(p => 
      p.category.toLowerCase() === this.selectedCategory
    );
  }

  selectCategory(categoryId: string) {
    this.selectedCategory = categoryId;
  }
}

