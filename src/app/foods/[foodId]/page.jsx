import Image from "next/image";
import React from "react";

const FoodDetailPage = async ({ params }) => {
  const { foodId } = await params;
  const res = await fetch(
    `https://phi-lab-server.vercel.app/api/v1/lab/foods/${foodId}`,
  );
  const data = await res.json();

  const foods = data.data;

  const {
    id,
    dish_name,
    image_link,
    main_ingredients,
    approximate_nutrition_per_serving,
  } = foods;

  const { calories, protein, carbohydrates, fat, fiber } =
    approximate_nutrition_per_serving;

  //   console.log("food in food detail page", foods);

  return (
    <div>
      <h2>Show details of food: {foodId} </h2>
      <h3 className="text-3xl">{dish_name} </h3>
      <Image src={image_link} alt={dish_name} width={400} height={300} />

      <h2 className="text-2xl pb-2">Ingredients: </h2>
      <ul className="list-disc mb-10">
        {main_ingredients.map((ingredient, index) => (
          <li key={index}>{ingredient} </li>
        ))}
      </ul>

      <h2 className="text-2xl pb-2">Approximate nutrition: </h2>
      <ol className="list-decimal">
        <li>Calories: {calories} </li>
        <li>Protein: {protein} </li>
        <li>Carbohydrates: {carbohydrates} </li>
        <li>Fat: {fat} </li>
        <li>Fiber: {fiber} </li>
      </ol>
    </div>
  );
};

export default FoodDetailPage;
