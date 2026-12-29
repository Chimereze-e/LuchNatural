// Names and descriptions come from the product labels. Add each price in naira;
// a product cannot be added to the cart until it has one.
const photo = (name) => `${import.meta.env.BASE_URL}images/${name}.jpg`;

export const products = [
  {
    id: 101,
    name: "Botanical Clarifying Cleanser",
    category: "cleansers",
    price: null,
    description: "Black soap cleanser in a jar.",
    image: photo("botanical-clarifying-cleanser")
  },
  {
    id: 102,
    name: "Clarifying Renewal Toner",
    category: "toners",
    price: null,
    description: "Gentle exfoliating botanical toner.",
    image: photo("clarifying-renewal-toner")
  },
  {
    id: 103,
    name: "Radiance Repair Cream",
    category: "moisturizers",
    price: null,
    description: "Botanical treatment moisturiser, 50g.",
    image: photo("radiance-repair-cream")
  },
  {
    id: 104,
    name: "Radiance Renewal Oil",
    category: "oils",
    price: null,
    description: "Body oil in a pump bottle.",
    image: photo("radiance-renewal-oil")
  }
];

const count = (id) => products.filter(product => product.category === id).length;

export const categories = [
  { id: "all", name: "All Products", count: products.length },
  { id: "cleansers", name: "Cleansers", count: count("cleansers") },
  { id: "toners", name: "Toners", count: count("toners") },
  { id: "moisturizers", name: "Moisturizers", count: count("moisturizers") },
  { id: "oils", name: "Oils", count: count("oils") }
];
