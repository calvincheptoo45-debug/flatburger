// GLOBAL SCOPE
const burgers = ["Hamburger", "Cheeseburger"];
global.burgers = burgers;

let featuredDrink = "Strawberry Milkshake";
global.featuredDrink = featuredDrink;

// FUNCTION: addBurger
function addBurger() {
  const newBurger = "Flatburger";
  burgers.push(newBurger);
}
global.addBurger = addBurger;

// IF BLOCK
if (true) {
  const anotherNewBurger = "Maple Bacon Burger";
  burgers.push(anotherNewBurger);
}

// FUNCTION: changeFeaturedDrink (FIX IS HERE)
function changeFeaturedDrink() {
  featuredDrink = "The JavaShake";
  global.featuredDrink = featuredDrink;
}
global.changeFeaturedDrink = changeFeaturedDrink;

// EXPORT (IMPORTANT)
module.exports = {
  burgers,
  get featuredDrink() { return featuredDrink; },
  addBurger,
  changeFeaturedDrink
};