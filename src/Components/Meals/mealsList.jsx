import classes from "./MealsList.module.css";
import Card from "../UI/Card";
import MealItem from "./MealItem";

const MEALS = [
  {
    id: "m1",
    name: "Zinger Burger",
    description: "A crispy, spicy breaded chicken fillet burger",
    price: 530,
  },
  {
    id: "m2",
    name: "Pizza",
    description: "Delicious cheese and tomato pizza",
    price: 2000,
  },
  {
    id: "m3",
    name: "Barbecue Burger",
    description: "Tasty grilled beef patty with BBQ sauce",
    price: 1300,
  },
  {
    id: "m4",
    name: "Salad",
    description: "Fresh mixed greens with a variety of vegetables",
    price: 650,
  },
];

function MealsList() {
  const mealsList = MEALS.map((meal) => (
    <MealItem
      key={meal.id}
      id={meal.id}
      name={meal.name}
      description={meal.description}
      price={meal.price}
    />
  ));
  return (
    <section className={classes.meals}>
      <Card>
        <ul>{mealsList}</ul>
      </Card>
    </section>
  );
}

export default MealsList;
