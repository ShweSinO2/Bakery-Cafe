import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  badge?: string; // Optional tag like "House Favorite", "Popular", "Vegan", etc.
  tag?: string;   // Minor detail tag like "Oat milk +$0.75" or "Available from 7am"
}

export interface MenuCategory {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  items: MenuItem[];
}

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-root',
  imports: [CommonModule, MatIconModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  // =========================================================================
  // ☕ BAKERY & CAFÉ CONFIGURATION (Easily edit business details below)
  // =========================================================================
  readonly bakeryName = signal('Hearth & Crumb');
  readonly bakeryTagline = signal('Artisanal Sourdough & Specialty Coffee');
  readonly bakeryDescription = signal(
    'Slow-fermented sourdough, handcrafted viennoiserie, and thoughtfully sourced coffee in the heart of the neighborhood. Baked before sunrise every single morning.'
  );

  // Address & Hours snippet shown in Hero and Footer
  readonly address = signal('412 Maplewood Avenue, Portland, OR');
  readonly hoursShort = signal('Tue – Sun: 6:30 AM – 4:00 PM');
  readonly phone = signal('(503) 555-0194');
  readonly email = signal('hello@hearthandcrumb.com');
  readonly instagram = signal('@hearthandcrumb');

  // Hero image placeholder (High quality, cozy bakery aesthetic via Unsplash)
  readonly heroImage = signal(
    'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1200&q=80'
  );

  // Active section tracking for smooth navigation
  readonly activeCategory = signal<string>('coffee');

  // =========================================================================
  // 📋 MENU DATA (Easily edit items, descriptions, and prices below)
  // =========================================================================

  // 1. Coffee Menu Items (4-6 items)
  readonly coffeeItems: MenuItem[] = [
    {
      id: 'coffee-espresso',
      name: 'Espresso Doppio',
      description: 'Balanced extraction of our house roasted Colombian beans with notes of stone fruit and brown sugar.',
      price: '$3.75',
      badge: 'House Roast',
    },
    {
      id: 'coffee-flat-white',
      name: 'Flat White',
      description: 'Double ristretto with silky microfoam milk served in a warm 8oz ceramic cup.',
      price: '$4.75',
      badge: 'Staff Pick',
    },
    {
      id: 'coffee-cortado',
      name: 'Cortado',
      description: 'Equal parts rich espresso and warm textured milk for a bold, balanced sip.',
      price: '$4.25',
    },
    {
      id: 'coffee-pour-over',
      name: 'Single Origin Pour Over',
      description: 'Rotating single-estate beans hand-dripped to highlight bright floral and citrus notes.',
      price: '$5.50',
      tag: 'Ethiopian Guji / Washed',
    },
    {
      id: 'coffee-cardamom-latte',
      name: 'Cardamom Vanilla Latte',
      description: 'House-made green cardamom spiced syrup with whole milk and double espresso.',
      price: '$5.75',
      badge: 'Seasonal',
    },
    {
      id: 'coffee-cold-brew',
      name: 'Slow Steep Cold Brew',
      description: 'Steeped for 20 hours in cold filtered water, poured over ice with optional vanilla sweet cream.',
      price: '$5.00',
    },
  ];

  // 2. Bread Menu Items (4-6 items)
  readonly breadItems: MenuItem[] = [
    {
      id: 'bread-country-sourdough',
      name: 'Country Sourdough Loaf',
      description: '36-hour cold fermentation with stoneground organic flour, deep caramelized crust, and open crumb.',
      price: '$8.50',
      badge: 'Signature',
    },
    {
      id: 'bread-focaccia',
      name: 'Rosemary & Sea Salt Focaccia',
      description: 'Extra virgin olive oil dough generously dimpled with fresh garden rosemary and Maldon sea salt flakes.',
      price: '$7.00',
    },
    {
      id: 'bread-seeded-batard',
      name: 'Seeded Multigrain Batard',
      description: 'Infused with toasted sesame, flaxseed, sunflower kernels, and whole oats.',
      price: '$9.00',
      badge: 'High Hydration',
    },
    {
      id: 'bread-brioche',
      name: 'Brioche Feuilletée Loaf',
      description: 'Laminated French butter brioche with a crisp caramelized shell and pillowy pull-apart interior.',
      price: '$10.00',
    },
    {
      id: 'bread-olive-thyme',
      name: 'Kalamata Olive & Thyme Sourdough',
      description: 'Loaded with pitted Kalamata olives, fresh lemon thyme, and cold-pressed olive oil.',
      price: '$9.50',
      badge: 'Popular',
    },
    {
      id: 'bread-baguette',
      name: 'Baguette de Tradition',
      description: 'Classic slow-ferment French baguette with a blistered crust and delicate honeycomb crumb.',
      price: '$4.50',
    },
  ];

  // 3. Pastries / Small Extras (3-5 items)
  readonly pastryItems: MenuItem[] = [
    {
      id: 'pastry-butter-croissant',
      name: 'Classic Butter Croissant',
      description: '81 delicate flaky layers made with pure French butter, baked golden brown.',
      price: '$4.25',
      badge: 'Baked at 6 AM',
    },
    {
      id: 'pastry-almond-croissant',
      name: 'Twice-Baked Almond Croissant',
      description: 'Filled with rich homemade almond frangipane cream and topped with toasted sliced almonds.',
      price: '$5.50',
      badge: 'Favorite',
    },
    {
      id: 'pastry-pain-chocolat',
      name: 'Valrhona Pain au Chocolat',
      description: 'Double batons of 64% Valrhona French dark chocolate wrapped in crisp, buttery pastry.',
      price: '$4.75',
    },
    {
      id: 'pastry-cardamom-bun',
      name: 'Swedish Cardamom Cinnamon Bun',
      description: 'Spiced dough twisted with cracked cardamom, dark cinnamon butter, and pearl sugar crystals.',
      price: '$4.50',
    },
    {
      id: 'pastry-berry-danish',
      name: 'Seasonal Berry & Custard Danish',
      description: 'Vanilla bean pastry cream nestled in flaky laminated dough topped with fresh market berries.',
      price: '$5.25',
      badge: 'Seasonal',
    },
  ];

  // Smooth scroll helper
  scrollToSection(id: string): void {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
}

