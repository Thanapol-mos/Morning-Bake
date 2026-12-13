import MainLayout from '../layouts/MainLayout'
import PageTitle from '../components/PageTitle'
import ProductCard from '../components/ProductCard'

function Products() {
    const products = [
        {
            id: 1,
            name: "Croissant",
            description: "Buttery and flaky French pastry.",
            price: 55,
            image: "/images/croissant.jpeg"
        },
        {
            id: 2,
            name: "Chocolate Muffin",
            description: "Soft muffin with rich chocolate.",
            price: 45,
            image: "/images/muffin.jpeg"
        },
        {
            id: 3,
            name: "Sourdough",
            description: "Traditional artisan sourdough bread.",
            price: 120,
            image: "/images/sourdough.jpeg"
        }
    ];



    return (
        <MainLayout>

            <PageTitle
                title="Our Products"
            />

            <div className="grid grid-cols-1 gap-6
                      sm:grid-cols-2 lg:grid-cols-3">

                {products.map((product) => (
                    <ProductCard
                        key={product.id}
                        name={product.name}
                        description={product.description}
                        price={product.price}
                        image={product.image}
                    />
                ))}

            </div>

        </MainLayout>
    )
}

export default Products;