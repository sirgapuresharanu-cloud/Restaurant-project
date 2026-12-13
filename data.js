// This file stores the restaurant menu.
// Each object represent one food item.
// Keep each id unique.


const menu = [{
    id: 1,
    name: "Classic Burger",
    description: "Crispy patty, lettuce and house sauce",
    price: 129,
    category: "Snacks",
    image: "https://images.unsplash.com/photo-1603064752734-4c48eff53d05?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
},
{
    id: 2,
    name: "Cheese Pizza",
    description: "Cheese, tomato sauce and fresh herbs",
    price:229,
    category: "Main Course",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
},
{
    id: 3,
    name: "Creamy Pasta",
    description: "Pasta tossed in a creamy white sauce",
    price:179,
    category: "Main Course",
    image: "https://images.unsplash.com/photo-1612152328178-4a6c83d96429?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
},
{
    id: 4,
    name: "French Fries",
    description: "Golden, crispy potato fries",
    price:89,
    category: "Sides",
    image: "https://images.unsplash.com/photo-1768215610440-fcb9631c7ee2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
},
{
    id: 5,
    name: "Cold coffee",
    description: "Chilled coffee blended with milk",
    price:99,
    category: "Drinks",
    image: "https://images.unsplash.com/photo-1592663527359-cf6642f54cff?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
},
{
    id: 6,
    name: "Paneer Wrap",
    description: "Spiced paneer with crunchy vegetables",
    price:149,
    category: "Snacks",
    image: "https://images.unsplash.com/photo-1666001120694-3ebe8fd207be?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
},
{
    id: 7,
    name: "Veg Burger",
    description: "Fresh vegetable burger",
    price:120,
    category: "Snacks",
    image: "https://images.unsplash.com/photo-1520073201527-6b044ba2ca9f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
},
];
// Export the menu so server.js can use it.
module.exports = menu;