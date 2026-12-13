import React from 'react'
import MainLayout from '../layouts/MainLayout'

const About = () => {
    return (
        <MainLayout>

            <section className="rounded-xl
                          px-6 py-2 ">
                <h2 className="text-3xl font-bold
                       text-amber-900 md:text-4xl pb-7">
                    Welcome to Moring Bake
                </h2>
                <hr />

                <div className='flex flex-warp items-center pt-6'>
                    <img src="/images/about.jpeg" className='w-full max-w-xl rounded-2xl' />
                    <div className='text-amber-800 text-xl ml-4'>
                        <p className='font-bold'>
                            Moring Bake
                        </p>
                        <p className='text-black'>
                            loacation: Nakhon Pathom, Thailand
                        </p>
                        <p className='text-black'>
                            Opening Hours: 07:00 - 17:00
                        </p>
                        <p className='text-black'>
                            Tel: 034-XXX-XXX
                        </p>
                    </div>
                </div>
            </section>

        </MainLayout>
    )
}

export default About