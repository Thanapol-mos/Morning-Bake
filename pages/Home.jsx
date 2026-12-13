import MainLayout from '../layouts/MainLayout'

function Home() {
  return (
    <MainLayout>

      <section className="rounded-xl
                          px-6 py-16 text-center">

        <h2 className="text-3xl font-bold
                       text-amber-900 md:text-4xl">
          Welcome to Moring Bake
          
        </h2>
        <p className="pt-5">
            <hr />
        </p>

        <p className="pt-6">
            <img src="/images/home.jpeg" className='w-full mx-auto max-w-2xl'/>
        </p>
        <p className='pt-2 text-gray-500'>
            Freshly baked bread and pastries, made with love every moring.
        </p>
        <a href="/products">
        <button className='bg-amber-900 p-4 mt-3 rounded text-white cursor-pointer hover:bg-amber-700 font-bold'>View Products</button>
        </a>
      </section>

    </MainLayout>
  )
}

export default Home