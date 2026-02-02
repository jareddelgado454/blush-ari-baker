import { Component, OnInit, OnDestroy } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from '../../components/header/header';
import { FooterComponent } from '../../components/footer/footer';
import { ProductCardComponent } from '../../components/product-card/product-card';

interface HeroSlide {
  title: string;
  subtitle: string;
  description: string;
  buttonText: string;
  buttonLink: string;
  backgroundImage: string;
  overlayColor: string;
}

@Component({
  selector: 'app-home',
  imports: [RouterLink, CommonModule, HeaderComponent, FooterComponent, ProductCardComponent],
  templateUrl: './home.html'
})
export class HomeComponent implements OnInit, OnDestroy {
  currentSlide = 0;
  private slideInterval: any;

  heroSlides: HeroSlide[] = [
    {
      title: 'Happy Valentine\'s day',
      subtitle: 'El amor sabe mejor cuando se comparte.',
      description: 'Celébralo con nuestros productos diseñados para enamorar',
      buttonText: 'VER MÁS',
      buttonLink: '/catalogo',
      backgroundImage: 'https://images.unsplash.com/photo-1519869325930-281383150c4a?w=1920&h=1080&fit=crop',
      overlayColor: 'from-pink-400/70'
    },
    {
      title: 'Dulces Momentos',
      subtitle: 'Cada ocasión merece algo especial',
      description: 'Descubre nuestras creaciones únicas y deliciosas',
      buttonText: 'EXPLORAR',
      buttonLink: '/catalogo',
      backgroundImage: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=1920&h=1080&fit=crop',
      overlayColor: 'from-rose-400/70'
    },
    {
      title: 'Celebra con Estilo',
      subtitle: 'Tortas artesanales de lujo',
      description: 'Diseñadas especialmente para hacer tus momentos inolvidables',
      buttonText: 'VER CATÁLOGO',
      buttonLink: '/catalogo',
      backgroundImage: 'https://images.unsplash.com/photo-1614707267537-b85aaf00c4b7?w=1920&h=1080&fit=crop',
      overlayColor: 'from-lavender-500/80'
    }
  ];

  mostRequestedProducts = [
    {
      name: 'Mariposa Junior Rosa',
      description: 'Torta elegante decorada con mariposas y rosas',
      price: 180.00,
      image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&h=600&fit=crop',
      category: 'Tortas'
    },
    {
      name: 'Corazon Aesthetic 01',
      description: 'Torta en forma de corazón con diseño vintage',
      price: 250.00,
      image: 'https://images.unsplash.com/photo-1519869325930-281383150c4a?w=600&h=600&fit=crop',
      category: 'Tortas'
    },
    {
      name: 'Butterfly 04',
      description: 'Delicada torta con decoración de mariposas',
      price: 120.00,
      image: 'https://images.unsplash.com/photo-1614707267537-b85aaf00c4b7?w=600&h=600&fit=crop',
      category: 'Tortas'
    },
    {
      name: 'Chocolate Lover 02',
      description: 'Para los amantes del chocolate, con toppings especiales',
      price: 200.00,
      image: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=600&h=600&fit=crop',
      category: 'Tortas'
    }
  ];

  featuredProducts = [
    {
      name: 'Torta de Chocolate Premium',
      description: 'Deliciosa torta de chocolate con crema suiza y decoración elegante',
      price: 450.00,
      image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&h=600&fit=crop',
      category: 'Tortas'
    },
    {
      name: 'Cupcakes de Vainilla',
      description: 'Exquisitos cupcakes con frosting de vainilla y decoración floral',
      price: 35.00,
      image: 'https://images.unsplash.com/photo-1614707267537-b85aaf00c4b7?w=800&h=600&fit=crop',
      category: 'Cupcakes'
    },
    {
      name: 'Macarons Surprise',
      description: 'Delicados macarons franceses en sabores variados',
      price: 25.00,
      image: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=800&h=600&fit=crop',
      category: 'Macarons'
    },
    {
      name: 'Torta Red Velvet',
      description: 'Clásica torta red velvet con queso crema y frutos rojos',
      price: 480.00,
      image: 'https://images.unsplash.com/photo-1614707267537-b85aaf00c4b7?w=800&h=600&fit=crop',
      category: 'Tortas'
    }
  ];

  ngOnInit() {
    this.startCarousel();
  }

  ngOnDestroy() {
    if (this.slideInterval) {
      clearInterval(this.slideInterval);
    }
  }

  startCarousel() {
    this.slideInterval = setInterval(() => {
      this.nextSlide();
    }, 5000); // Cambia cada 5 segundos
  }

  nextSlide() {
    this.currentSlide = (this.currentSlide + 1) % this.heroSlides.length;
  }

  prevSlide() {
    this.currentSlide = (this.currentSlide - 1 + this.heroSlides.length) % this.heroSlides.length;
  }

  goToSlide(index: number) {
    this.currentSlide = index;
    // Reiniciar el intervalo cuando se cambia manualmente
    if (this.slideInterval) {
      clearInterval(this.slideInterval);
    }
    this.startCarousel();
  }
}

