function ProductCard({ name, description, price, image }) {
  return (
    <article className="rounded-lg bg-white p-6
                        shadow-sm transition-shadow
                        hover:shadow-md">


      <p>
        <img src={image} className="rounded-xl" />
      </p>

      <h3 className="text-xl font-bold">
        {name}
      </h3>


      <p className="mt-3 text-gray-600">
        {description}
      </p>

      <p className="mt-3 text-amber-800 font-bold text-xl">
        {price} บาท
      </p>

    </article>
  )
}

export default ProductCard