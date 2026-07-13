export const menuCategories = [
  { id: 'starters', name: '🥗 Healthy Starters', key: 'starters' },
  { id: 'soups', name: '🥣 Healthy Soups', key: 'soups' },
  { id: 'salads', name: '🥬 Healthy Salads', key: 'salads' },
  { id: 'drinks', name: '🥤 Healthy Malts & Drinks', key: 'drinks' },
  { id: 'teas', name: '🍵 Herbal Teas', key: 'teas' }
];

export const menuData = {
  starters: [
    {
      id: 'st-1',
      name: 'Sprouts Chaat',
      benefit: 'Rich in protein and fiber, supports digestion and muscle health.',
      ingredients: ['Moong sprouts', 'Pomegranate seeds', 'Red onions', 'Tomatoes', 'Chaat masala', 'Mint chutney', 'Lemon juice'],
      calories: 180,
      rating: 4.8,
      price: 14.00,
      image: '/images/special_buddhabowl.png'
    },
    {
      id: 'st-2',
      name: 'Grilled Paneer Tikka',
      benefit: 'High in protein and calcium, helps build strong bones and muscles.',
      ingredients: ['Organic paneer', 'Greek yogurt marinade', 'Bell peppers', 'Red onions', 'Kashmiri chili', 'Kasoori methi'],
      calories: 260,
      rating: 4.7,
      price: 16.00,
      image: '/images/special_paneer.png'
    },
    {
      id: 'st-3',
      name: 'Grilled Tofu Bites',
      benefit: 'Plant-based protein rich in iron and supports heart health.',
      ingredients: ['Non-GMO tofu', 'Sesame-ginger glaze', 'Spring onions', 'Toasted sesame seeds', 'Garlic confit'],
      calories: 190,
      rating: 4.6,
      price: 15.00,
      image: '/images/special_tofu.png'
    },
    {
      id: 'st-4',
      name: 'Roasted Sweet Potato Bites',
      benefit: 'High in fiber and vitamin A, boosts immunity and eye health.',
      ingredients: ['Sweet potatoes', 'Extra virgin olive oil', 'Fresh rosemary', 'Himalayan pink salt', 'Smoked paprika'],
      calories: 150,
      rating: 4.9,
      price: 13.00,
      image: '/images/special_paneer.png'
    },
    {
      id: 'st-5',
      name: 'Corn & Spinach Cutlets',
      benefit: 'Provide fiber, iron, and antioxidants for overall wellness.',
      ingredients: ['Sweet corn', 'Baby spinach', 'Oat flour binder', 'Green chilies', 'Ginger paste', 'Amchur powder'],
      calories: 170,
      rating: 4.5,
      price: 14.00,
      image: '/images/special_tofu.png'
    },
    {
      id: 'st-6',
      name: 'Chickpea Patties',
      benefit: 'High in plant protein and fiber, keeps you full for longer.',
      ingredients: ['Kabuli chickpeas', 'Fresh parsley', 'Cumin seeds', 'Garlic', 'Tahini dip helper', 'Lemon zest'],
      calories: 210,
      rating: 4.7,
      price: 15.00,
      image: '/images/special_buddhabowl.png'
    },
    {
      id: 'st-7',
      name: 'Vegetable Kebabs',
      benefit: 'Packed with vitamins and minerals that support overall health.',
      ingredients: ['Zucchini slices', 'Cherry tomatoes', 'Mushrooms', 'Pineapple chunks', 'Balsamic herb glaze'],
      calories: 120,
      rating: 4.6,
      price: 13.00,
      image: '/images/special_paneer.png'
    },
    {
      id: 'st-8',
      name: 'Veg Sticks with Hummus',
      benefit: 'Low in calories and rich in vitamins, perfect for healthy snacking.',
      ingredients: ['Carrot sticks', 'Cucumber spears', 'Celery ribs', 'Bell peppers', 'House-made avocado hummus'],
      calories: 80,
      rating: 4.8,
      price: 11.00,
      image: '/images/special_tofu.png'
    }
  ],
  soups: [
    {
      id: 'sp-1',
      name: 'Tomato Soup',
      benefit: 'Rich in lycopene and vitamin C, supports heart health and immunity.',
      ingredients: ['San Marzano tomatoes', 'Basil oil', 'Roasted garlic', 'Vegetable stock', 'Micro-basil'],
      calories: 110,
      rating: 4.7,
      price: 12.00,
      image: '/images/special_tofu.png'
    },
    {
      id: 'sp-2',
      name: 'Mixed Vegetable Soup',
      benefit: 'Provides a variety of vitamins, minerals, and antioxidants.',
      ingredients: ['Carrots', 'Green beans', 'Zucchini', 'Celery', 'Fresh parsley', 'Bay leaf broth'],
      calories: 95,
      rating: 4.5,
      price: 12.00,
      image: '/images/special_paneer.png'
    },
    {
      id: 'sp-3',
      name: 'Spinach Soup',
      benefit: 'High in iron and folate, supports healthy blood and energy levels.',
      ingredients: ['Baby spinach', 'Coconut milk', 'Nutmeg dust', 'Leeks', 'Toasted pumpkin seeds'],
      calories: 120,
      rating: 4.6,
      price: 13.00,
      image: '/images/special_tofu.png'
    },
    {
      id: 'sp-4',
      name: 'Creamy Broccoli Soup',
      benefit: 'Rich in vitamin C and fiber, strengthens immunity and digestion.',
      ingredients: ['Broccoli florets', 'Cashew cream', 'Vegetable stock', 'Nutritional yeast', 'Almond flakes'],
      calories: 140,
      rating: 4.8,
      price: 14.00,
      image: '/images/special_buddhabowl.png'
    },
    {
      id: 'sp-5',
      name: 'Golden Pumpkin Soup',
      benefit: 'High in vitamin A, supports healthy vision and immune function.',
      ingredients: ['Roasted butternut squash', 'Coconut cream', 'Sage leaves', 'Pumpkin seed oil', 'Maple drizzle'],
      calories: 130,
      rating: 4.9,
      price: 13.00,
      image: '/images/special_paneer.png'
    },
    {
      id: 'sp-6',
      name: 'Wild Mushroom Soup',
      benefit: 'Contains antioxidants and vitamin D that support immunity.',
      ingredients: ['Shiitake mushrooms', 'Porcini mushrooms', 'Truffle oil', 'Thyme leaves', 'Oat milk cream'],
      calories: 160,
      rating: 4.7,
      price: 14.00,
      image: '/images/special_tofu.png'
    },
    {
      id: 'sp-7',
      name: 'Carrot Ginger Soup',
      benefit: 'Improves digestion and provides vitamin A for healthy eyes.',
      ingredients: ['Organic carrots', 'Fresh ginger root', 'Orange zest', 'Turmeric', 'Coconut cream swirl'],
      calories: 110,
      rating: 4.8,
      price: 13.00,
      image: '/images/special_paneer.png'
    },
    {
      id: 'sp-8',
      name: 'Velvety Beetroot Soup',
      benefit: 'Supports healthy blood circulation and boosts stamina.',
      ingredients: ['Red beets', 'Dill leaves', 'Sour cream alternative', 'Fennel seeds', 'Apple cider splash'],
      calories: 105,
      rating: 4.6,
      price: 13.00,
      image: '/images/special_tofu.png'
    },
    {
      id: 'sp-9',
      name: 'Sweet Corn Soup',
      benefit: 'Provides energy, fiber, and essential vitamins for daily nutrition.',
      ingredients: ['Tender sweet corn', 'Spring onion whites', 'Light soy broth', 'White pepper', 'Tofu cubes'],
      calories: 140,
      rating: 4.5,
      price: 12.00,
      image: '/images/special_paneer.png'
    }
  ],
  salads: [
    {
      id: 'sd-1',
      name: 'Garden Fresh Salad',
      benefit: 'Rich in vitamins and fiber, promotes overall health.',
      ingredients: ['Heritage mixed greens', 'English cucumber', 'Heirloom tomatoes', 'Radish slices', 'Lemon-herb vinaigrette'],
      calories: 90,
      rating: 4.8,
      price: 15.00,
      image: '/images/special_buddhabowl.png'
    },
    {
      id: 'sd-2',
      name: 'Protein Sprouts Salad',
      benefit: 'High in protein and enzymes, supports digestion and muscle growth.',
      ingredients: ['Mixed sprouts', 'Pomegranate pearls', 'Mint', 'Avocado cubes', 'Walnut crumble', 'Orange-honey dressing'],
      calories: 170,
      rating: 4.7,
      price: 16.00,
      image: '/images/special_paneer.png'
    },
    {
      id: 'sd-3',
      name: 'Brown Rice Salad Bowl',
      benefit: 'Whole grains provide lasting energy and improve digestion.',
      ingredients: ['Organic brown rice', 'Edamame', 'Shredded purple cabbage', 'Peanut-lime sauce', 'Cilantro'],
      calories: 240,
      rating: 4.6,
      price: 17.00,
      image: '/images/special_tofu.png'
    },
    {
      id: 'sd-4',
      name: 'Avocado Citrus Salad',
      benefit: 'Healthy fats support heart health and nourish the skin.',
      ingredients: ['Haas avocado slices', 'Grapefruit segments', 'Baby arugula', 'Fennel shaving', 'Extra virgin olive oil', 'Pistachios'],
      calories: 280,
      rating: 4.9,
      price: 19.00,
      image: '/images/special_buddhabowl.png'
    },
    {
      id: 'sd-5',
      name: 'Cucumber Tomato Hydrator',
      benefit: 'Hydrates the body and provides vitamins A and C.',
      ingredients: ['Persian cucumbers', 'Roma tomatoes', 'Kalamata olives', 'Red onions', 'Vegan feta cheese', 'Oregano dressing'],
      calories: 95,
      rating: 4.5,
      price: 14.00,
      image: '/images/special_tofu.png'
    },
    {
      id: 'sd-6',
      name: 'Superfood Fruit & Nut Salad',
      benefit: 'Rich in antioxidants, healthy fats, and natural energy.',
      ingredients: ['Spinach base', 'Strawberries', 'Blueberries', 'Dried cranberries', 'Slivered almonds', 'Pecan pieces', 'Raspberry vinaigrette'],
      calories: 260,
      rating: 4.8,
      price: 18.00,
      image: '/images/special_paneer.png'
    }
  ],
  drinks: [
    {
      id: 'dr-1',
      name: 'Ragi Malt (Finger Millet)',
      benefit: 'Rich in calcium and iron, strengthens bones and supports energy.',
      ingredients: ['Organic ragi flour', 'A2 milk / Almond milk', 'Organic jaggery', 'Cardamom powder', 'Almond slivers'],
      calories: 140,
      rating: 4.8,
      price: 10.00,
      image: '/images/special_paneer.png'
    },
    {
      id: 'dr-2',
      name: 'Jowar Malt (Sorghum)',
      benefit: 'High in fiber, supports digestion and helps maintain healthy blood sugar.',
      ingredients: ['Sorghum grain flour', 'Warm coconut milk', 'Jaggery syrup', 'Pistachio garnish', 'Saffron strands'],
      calories: 130,
      rating: 4.6,
      price: 10.00,
      image: '/images/special_tofu.png'
    },
    {
      id: 'dr-3',
      name: 'Bajra Malt (Pearl Millet)',
      benefit: 'Rich in magnesium and protein, supports heart and bone health.',
      ingredients: ['Bajra flour', 'Spiced buttermilk base', 'Roasted cumin powder', 'Fresh cilantro', 'Ginger hint'],
      calories: 135,
      rating: 4.5,
      price: 10.00,
      image: '/images/special_paneer.png'
    },
    {
      id: 'dr-4',
      name: 'Traditional Sattu Drink',
      benefit: 'High in protein and fiber, keeps you energized and hydrated.',
      ingredients: ['Roasted chickpea flour', 'Chilled spring water', 'Lemon juice', 'Black salt', 'Roasted cumin', 'Fresh mint leaves'],
      calories: 160,
      rating: 4.9,
      price: 9.00,
      image: '/images/special_tofu.png'
    },
    {
      id: 'dr-5',
      name: 'Multigrain Energy Malt',
      benefit: 'Provides balanced nutrition with fiber, vitamins, and minerals.',
      ingredients: ['Ragi, Bajra, Jowar, Oats & Almond powder', 'Warm almond milk', 'Dates paste sweetener', 'Nutmeg pinch'],
      calories: 150,
      rating: 4.7,
      price: 11.00,
      image: '/images/special_paneer.png'
    }
  ],
  teas: [
    {
      id: 'te-1',
      name: 'Immune Boost Tulsi Tea',
      benefit: 'Boosts immunity and helps reduce stress naturally.',
      ingredients: ['Fresh Tulsi (Holy Basil) leaves', 'Ginger slices', 'Wild honey', 'Lemongrass juice'],
      calories: 5,
      rating: 4.9,
      price: 8.00,
      image: '/images/special_paneer.png'
    },
    {
      id: 'te-2',
      name: 'Ruby Hibiscus Tea',
      benefit: 'Rich in antioxidants and supports heart health.',
      ingredients: ['Dried hibiscus petals', 'Cinnamon stick bark', 'Orange peel slice', 'Agave nectar'],
      calories: 10,
      rating: 4.8,
      price: 8.00,
      image: '/images/special_tofu.png'
    },
    {
      id: 'te-3',
      name: 'Ceylon Cinnamon Tea',
      benefit: 'Helps regulate blood sugar and supports digestion.',
      ingredients: ['True Ceylon cinnamon quill', 'Green tea leaves base', 'Lemon slice', 'Stevia drops'],
      calories: 8,
      rating: 4.7,
      price: 8.00,
      image: '/images/special_paneer.png'
    },
    {
      id: 'te-4',
      name: 'Spiced Ginger Tea',
      benefit: 'Aids digestion and helps relieve nausea and inflammation.',
      ingredients: ['Crushed fresh ginger', 'Black pepper corns', 'Cardamom pod', 'Cloves', 'Maple syrup'],
      calories: 7,
      rating: 4.8,
      price: 8.00,
      image: '/images/special_tofu.png'
    },
    {
      id: 'te-5',
      name: 'Citrus Lemon Tea',
      benefit: 'Rich in vitamin C and supports digestion and immunity.',
      ingredients: ['Freshly squeezed lemon juice', 'Mint sprigs', 'Darjeeling black tea leaves', 'Organic honey'],
      calories: 12,
      rating: 4.6,
      price: 8.00,
      image: '/images/special_paneer.png'
    }
  ]
};

export const chefSpecials = [
  {
    id: 'cs-1',
    name: 'Wellness Quinoa Buddha Bowl',
    description: 'Our signature bowl featuring tricolor organic quinoa, charred hass avocado, slow-roasted broccoli florets, fresh blueberries, skin-on toasted almonds, and sweet pomegranate seeds, finished with a cold-pressed mint-infused extra virgin olive oil drizzle.',
    calories: 420,
    rating: 5.0,
    price: 24.00,
    image: '/images/special_buddhabowl.png',
    chefNotes: 'The absolute pinnacle of luxury wellness cuisine. Every ingredient is selected for its bioactive properties and synergistic nutritional absorption.'
  },
  {
    id: 'cs-2',
    name: 'Pan-Seared Organic Herb Tofu & Asparagus',
    description: 'Locally sourced heirloom tofu seared in avocado oil with fresh thyme, served over a bed of wood-fired wild asparagus, sautéed chanterelle mushrooms, and garnished with edible violas and a light ginger-miso foam.',
    calories: 340,
    rating: 4.9,
    price: 26.00,
    image: '/images/special_tofu.png',
    chefNotes: 'Rich in plant-based proteins and adaptogenic trace minerals. The ginger-miso foam activates digestion and adds a subtle umami cloud.'
  },
  {
    id: 'cs-3',
    name: 'Himalayan Red Rice & Paneer Medallions',
    description: 'Rare red rice from high-altitude fields tossed with steamed edamame and walnuts, layered with thick medallions of tandoor-grilled artisanal paneer and a rich, creamy spinach-cashew reductions.',
    calories: 490,
    rating: 4.9,
    price: 28.00,
    image: '/images/special_paneer.png',
    chefNotes: 'Red rice provides rare anthocynanins. The house-crafted paneer is low in sodium and incredibly rich in native calcium.'
  }
];
