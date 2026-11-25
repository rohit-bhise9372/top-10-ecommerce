
const products = [
  // STORAGE
  {
    id: 9,
    title: "WD 2TB Elements Portable External Hard Drive",
    price: 64,
    description: "Portable external hard drive with USB 3.0 connectivity and 2TB storage capacity.",
    category: "Electronics",
    subCategory: "Storage",
    image: "https://fakestoreapi.com/img/61IBBVJvSDL._AC_SY879_t.png",
    rating: { rate: 3.3, count: 203 }
  },
  {
    id: 10,
    title: "SanDisk SSD PLUS 1TB Internal SSD",
    price: 109,
    description: "1TB internal SATA SSD designed for faster booting and improved computer performance.",
    category: "Electronics",
    subCategory: "Storage",
    image: "https://fakestoreapi.com/img/61U7T1koQqL._AC_SX679_t.png",
    rating: { rate: 2.9, count: 470 }
  },
  {
    id: 11,
    title: "Silicon Power 256GB SSD A55",
    price: 109,
    description: "256GB SATA III SSD with 3D NAND technology and SLC cache performance.",
    category: "Electronics",
    subCategory: "Storage",
    image: "https://fakestoreapi.com/img/71kWymZ+c+L._AC_SX679_t.png",
    rating: { rate: 4.8, count: 319 }
  },
  {
    id: 23,
    title: "Samsung 1TB Portable SSD T7",
    price: 129,
    description: "Compact portable SSD with fast transfer speeds and durable metal design.",
    category: "Electronics",
    subCategory: "Storage",
    image: "https://imgs.search.brave.com/KOelO6VySj5c0NJPPp627gYso67Oj9oYqDl6yUxn5uA/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWFn/ZXMuc2Ftc3VuZy5j/b20vaXMvaW1hZ2Uv/c2Ftc3VuZy9wNnBp/bS9pbi9tdS1wZTF0/MHMtd3cvZ2FsbGVy/eS9pbi1wb3J0YWJs/ZS1zc2QtdDctc2hp/ZWxkLW11LXBlMXQw/cy13dy01MzIxOTI3/Mjk_JFE5MF8yMDUy/XzE2NDFfSlBHJA",
    rating: { rate: 4.4, count: 180 }
  },

  // GAMING
  {
    id: 12,
    title: "WD 4TB Gaming Drive",
    price: 114,
    description: "Portable 4TB external gaming drive designed for PlayStation 4.",
    category: "Electronics",
    subCategory: "Gaming",
    image: "https://fakestoreapi.com/img/61mtL65D4cL._AC_SX679_t.png",
    rating: { rate: 4.8, count: 400 }
  },
  {
    id: 24,
    title: "Logitech G Gaming Mouse",
    price: 2999,
    description: "High precision gaming mouse with customizable buttons.",
    category: "Electronics",
    subCategory: "Gaming",
    image: "https://imgs.search.brave.com/R3Dj67Xm8Nb_pr4D63_9-GxF-AnubdBv03ZiI5tM6M4/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9ydWtt/aW5pbTIuZmxpeGNh/cnQuY29tL2ltYWdl/LzYxMi82MTIva3Ax/aW1xODAvbW91c2Uv/Yi9tL3QvZzUwMi1s/aWdodHNwZWVkLWxv/Z2l0ZWNoLWctb3Jp/Z2luYWwtaW1hZzNk/NHFlcW12Z2g0aC5q/cGVnP3E9NzA",
    rating: { rate: 4.3, count: 150 }
  },
  {
    id: 25,
    title: "RGB Gaming Headset",
    price: 3499,
    description: "Gaming headset with comfortable ear cushions and immersive audio.",
    category: "Electronics",
    subCategory: "Gaming",
    image: "https://imgs.search.brave.com/2yGNqNrueW5sKY11Y6L2GK7MyCDAAfYlKvap00Quiz8/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tLm1l/ZGlhLWFtYXpvbi5j/b20vaW1hZ2VzL0kv/NDFpUXYwb2kySEwu/anBn",
    rating: { rate: 2.8, count: 95 }
  },
  {
    id: 26,
    title: "Wireless Gaming Controller",
    price: 2499,
    description: "Wireless controller with ergonomic design for gaming.",
    category: "Electronics",
    subCategory: "Gaming",
    image: "https://imgs.search.brave.com/sjZgL4vJW84PpnVt3IV4wa7iW2jMXEX11eFCPRhoTEI/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tLm1l/ZGlhLWFtYXpvbi5j/b20vaW1hZ2VzL0kv/NjFaTVF5NGxuMUwu/anBn",
    rating: { rate: 3.9, count: 120 }
  },

  // MONITORS
  {
    id: 13,
    title: "Acer SB220Q 21.5-inch Full HD Monitor",
    price: 599,
    description: "21.5-inch Full HD IPS monitor with 75Hz refresh rate and ultra-thin design.",
    category: "Electronics",
    subCategory: "Monitors",
    image: "https://fakestoreapi.com/img/81QpkIctqPL._AC_SX679_t.png",
    rating: { rate: 2.9, count: 250 }
  },
  {
    id: 14,
    title: "Samsung 49-inch Curved Gaming Monitor",
    price: 999.99,
    description: "49-inch QLED curved gaming monitor with 144Hz refresh rate and 1ms response time.",
    category: "Electronics",
    subCategory: "Monitors",
    image: "https://fakestoreapi.com/img/81Zt42ioCgL._AC_SX679_t.png",
    rating: { rate: 2.2, count: 140 }
  },
  {
    id: 27,
    title: "LG 24-inch Full HD Monitor",
    price: 8999,
    description: "24-inch Full HD IPS monitor suitable for office and entertainment.",
    category: "Electronics",
    subCategory: "Monitors",
    image: "https://imgs.search.brave.com/AKrKXO3EwHnkT8NLNFBDQVb7jpv0QB9wkDwJDyQoLks/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWFn/ZXMtbmEuc3NsLWlt/YWdlcy1hbWF6b24u/Y29tL2ltYWdlcy9J/LzcxMHlraFZIbU5M/LmpwZw",
    rating: { rate: 4.5, count: 210 }
  },
  {
    id: 28,
    title: "Dell 27-inch LED Monitor",
    price: 12999,
    description: "27-inch LED monitor with sharp visuals and modern slim design.",
    category: "Electronics",
    subCategory: "Monitors",
    image: "https://imgs.search.brave.com/-IDcBiIt3a4a7Cg0YBwP3vWTAAhvJO_eSxWHEP7i1vE/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tLm1l/ZGlhLWFtYXpvbi5j/b20vaW1hZ2VzL0kv/NzFaRFg2aEx2UUwu/anBn",
    rating: { rate: 3.0, count: 175 }
  },

  // SMARTPHONES
  {
    id: 15,
    title: "Samsung Galaxy S24 Ultra 5G",
    price: 24999,
    description: "Samsung Galaxy S24 Ultra 5G (Titanium Gray, 256 GB) (12 GB RAM)",
    category: "Electronics",
    subCategory: "Smartphones",
    image: "https://rukminim2.flixcart.com/image/1336/1336/xif0q/mobile/q/v/8/-original-imahggexsnwzfzcb.jpeg?q=90",
    rating: { rate: 4.5, count: 120 }
  },
  {
    id: 16,
    title: "Apple iPhone",
    price: 59999,
    description: "Apple smartphone with a premium design and advanced camera.",
    category: "Electronics",
    subCategory: "Smartphones",
    image: "https://rukminim2.flixcart.com/image/1336/1336/xif0q/mobile/n/v/a/-resized-original-imahft5nxmyqndhf.jpeg?q=90",
    rating: { rate: 4.7, count: 250 }
  },
  {
    id: 29,
    title: "OnePlus Nord Smartphone",
    price: 22999,
    description: "Smartphone with AMOLED display and fast charging support.",
    category: "Electronics",
    subCategory: "Smartphones",
    image: "https://imgs.search.brave.com/JCPEErcuFIf_ziKo0xoUQo75xoP0DpHVYAPJxiZ6NTA/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9mZG4y/LmdzbWFyZW5hLmNv/bS92di9waWNzL29u/ZXBsdXMvb25lcGx1/cy1ub3JkLWNlLTVn/LTEuanBn",
    rating: { rate: 2.7, count: 110 }
  },
  {
    id: 30,
    title: "Google Pixel Smartphone",
    price: 39999,
    description: "Google smartphone with advanced camera and clean Android experience.",
    category: "Electronics",
    subCategory: "Smartphones",
    image: "https://imgs.search.brave.com/AZtryDQ84YXdEES0ITw9vyJjL8cauauEZKmzQyfLaMs/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jZG4u/amlvc3RvcmUub25s/aW5lL3YyL2ptZC1h/c3AvamRwcm9kL3dy/a3IvcHJvZHVjdHMv/cGljdHVyZXMvaXRl/bS9mcmVlL29yaWdp/bmFsL2dvb2dsZS80/OTQ4MzI1ODIvMC8x/bG5VRUN2R1pxLWs4/WXFFaWlKS3AtR29v/Z2xlLVBpeGVsLTEx/LVByby1YTC1DYW55/b24tNDk0ODMyNTgy/LWktMS5qcGc",
    rating: { rate: 4.6, count: 190 }
  },

  // LAPTOPS
  {
    id: 17,
    title: "HP Pavilion Laptop",
    price: 54999,
    description: "HP laptop suitable for productivity, learning and entertainment.",
    category: "Electronics",
    subCategory: "Laptops",
    image: "https://rukminim2.flixcart.com/image/1336/1336/xif0q/computer/i/c/b/15-eh1101au-thin-and-light-laptop-hp-original-imah26j3pkuza7sh.jpeg?q=90",
    rating: { rate: 4.3, count: 180 }
  },
  {
    id: 18,
    title: "Dell Inspiron Laptop",
    price: 62999,
    description: "Dell laptop with a modern design for everyday computing.",
    category: "Electronics",
    subCategory: "Laptops",
    image: "https://rukminim2.flixcart.com/image/1336/1336/xif0q/computer/j/b/k/inspiron-15-thin-and-light-laptop-dell-original-imagrgyf8px89mhp.jpeg?q=90",
    rating: { rate: 4.4, count: 150 }
  },
  {
    id: 31,
    title: "Lenovo IdeaPad Laptop",
    price: 45999,
    description: "Everyday laptop suitable for students and office work.",
    category: "Electronics",
    subCategory: "Laptops",
    image: "https://imgs.search.brave.com/zkEVPEhz8UE7zIISVwPu4a-f841gt6xenR0BsfQGeZ0/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tLm1l/ZGlhLWFtYXpvbi5j/b20vaW1hZ2VzL0kv/NjEzNXl0Y1FkWEwu/anBn",
    rating: { rate: 3.0, count: 130 }
  },
  {
    id: 32,
    title: "ASUS VivoBook Laptop",
    price: 57999,
    description: "Lightweight laptop with modern design and reliable performance.",
    category: "Electronics",
    subCategory: "Laptops",
    image: "https://imgs.search.brave.com/V5szFZG-AADTkGXQivJagZsbfvSzO7m-cQQVqPT_Oyw/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9ydWtt/aW5pbTIuZmxpeGNh/cnQuY29tL2ltYWdl/LzMxMi8zMTIveGlm/MHEvY29tcHV0ZXIv/Zy9wL2IvLW9yaWdp/bmFsLWltYWhtYmY4/ejNzOTR4eHQuanBl/Zz9xPTcw",
    rating: { rate: 4.5, count: 200 }
  },

  // AUDIO
  {
    id: 19,
    title: "boAt Wireless Headphones",
    price: 1999,
    description: "Wireless headphones with comfortable ear cushions and rich sound.",
    category: "Electronics",
    subCategory: "Audio",
    image: "https://rukminim2.flixcart.com/image/1336/1336/xif0q/headphone/i/p/m/-original-imahzv2efzddzse8.jpeg?q=90",
    rating: { rate: 4.2, count: 320 }
  },
  {
    id: 20,
    title: "Sony Wireless Earbuds",
    price: 4999,
    description: "Compact wireless earbuds with quality audio and comfortable fit.",
    category: "Electronics",
    subCategory: "Audio",
    image: "https://rukminim2.flixcart.com/image/1336/1336/xif0q/headphone/7/r/o/wf-c510-sony-enriched-transparent-original-imah4gkssgxguhyn.png?q=90",
    rating: { rate: 4.6, count: 210 }
  },
  {
    id: 33,
    title: "JBL Bluetooth Speaker",
    price: 2999,
    description: "Portable Bluetooth speaker with powerful sound and compact design.",
    category: "Electronics",
    subCategory: "Audio",
    image: "https://imgs.search.brave.com/9YLWLl4q6ZJFF65xCDoq7ARnjiDqbVPf7L0RhXwGMIA/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9ydWtt/aW5pbTIuZmxpeGNh/cnQuY29tL2ltYWdl/LzYxMi82MTIveGlm/MHEvc3BlYWtlci9h/L2MveS8tb3JpZ2lu/YWwtaW1haGpodHlq/dXk3c3l2dC5qcGVn/P3E9NzA",
    rating: { rate: 2.6, count: 100 }
  },
  {
    id: 34,
    title: "Wireless Neckband Earphones",
    price: 1499,
    description: "Comfortable wireless neckband earphones for daily listening.",
    category: "Electronics",
    subCategory: "Audio",
    image: "https://imgs.search.brave.com/H9jKaCZ6iB7aUDoR7Q0XarJfeWXOsrKPd91-TBZbWNw/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly91Ym9u/aW5kaWEuY29tL2Nk/bi9zaG9wL2ZpbGVz/L3U2Ymx1ZXRvb3Ro/bmVja2JhbmRzdWJv/bl8yLmpwZz92PTE3/Nzg1ODA1MDQmd2lk/dGg9NjAw",
    rating: { rate: 4.1, count: 165 }
  },

  // ACCESSORIES
  {
    id: 21,
    title: "Logitech Wireless Mouse",
    price: 899,
    description: "Ergonomic wireless mouse for everyday computer use.",
    category: "Electronics",
    subCategory: "Accessories",
    image: "https://rukminim2.flixcart.com/image/1336/1336/xif0q/mouse/d/d/2/-enriched-transparent-original-imahbg3mcksqv9pq.png?q=90",
    rating: { rate: 4.3, count: 190 }
  },
  {
    id: 22,
    title: "Mechanical Gaming Keyboard",
    price: 2499,
    description: "Mechanical keyboard designed for gaming and typing.",
    category: "Electronics",
    subCategory: "Accessories",
    image: "https://rukminim2.flixcart.com/image/1336/1336/xif0q/keyboard/gaming-keyboard/6/o/l/katana-x2-mechanical-dynamic-backlighting-evofox-original-imahjsw9avppbg6g.jpeg?q=90",
    rating: { rate: 4.5, count: 160 }
  },
  {
    id: 35,
    title: "USB-C Fast Charging Cable",
    price: 499,
    description: "Durable USB-C charging cable with fast charging support.",
    category: "Electronics",
    subCategory: "Accessories",
    image: "https://imgs.search.brave.com/n9O4qeTq4AJ2NeZorl1oxmj5J4UsOPwv5RrRA82FhOE/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tLm1l/ZGlhLWFtYXpvbi5j/b20vaW1hZ2VzL0kv/NDFKNm9HVTh3NUwu/X0FDLl9TUjE4MCwy/MzAuanBn",
    rating: { rate: 2.8, count: 85 }
  },
  {
    id: 36,
    title: "Laptop Cooling Pad",
    price: 1299,
    description: "Laptop cooling pad designed for improved airflow and cooling.",
    category: "Electronics",
    subCategory: "Accessories",
    image: "https://imgs.search.brave.com/nq9J-nDueEyikZNNa24-2aWr25s5dPGiJlJLXNGor9E/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWFn/ZXMtZXUuc3NsLWlt/YWdlcy1hbWF6b24u/Y29tL2ltYWdlcy9J/LzYxS0lEUW45RWVM/Ll9BQ19VTDMwMF9T/UjMwMCwyMDBfLmpw/Zw",
    rating: { rate: 4.2, count: 145 }
  }
];

export default products;
