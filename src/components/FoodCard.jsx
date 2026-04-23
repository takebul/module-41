import Image from "next/image";
import Link from "next/link";

const FoodCard = ({ food }) => {
  const { id, dish_name, image_link, category, price } = food;
  return (
    <div>
      <div className="card bg-base-200  shadow-sm">
        <figure>
          <Image src={image_link} alt={dish_name} width={150} height={100} />
        </figure>
        <div className="card-body">
          <h2 className="card-title">
            {dish_name}
            <div className="badge badge-secondary">NEW</div>
          </h2>
          <p>
            <small>Category: {category} </small>
          </p>
          <p>Price: ${price} </p>
          <p>
            A card component has a figure, a body part, and inside body there
            are title and actions parts
          </p>
          <div className="card-actions justify-end">
            <button className="btn btn-primary">Add To Cart</button>
            <Link href={`/foods/${id}`}>
              <button className="btn btn-ghost">Show Details</button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FoodCard;
