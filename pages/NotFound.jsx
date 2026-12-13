import React from 'react'
import MainLayout from '../layouts/MainLayout'
import PageTitle from '../components/PageTitle'

const NotFound = () => {
    return (
        <MainLayout>
            <PageTitle title="Not Found" />
            <p className='text-center text-2xl text-amber-700 font-bold pb-5'>
                ไม่พบเจอ Url
            </p>
            <p className='text-center'>
                <a href="/">
                    <button className='bg-amber-900 p-4 mt-3 rounded text-white cursor-pointer hover:bg-amber-700 font-bold'>กลับไปหน้า Home</button>
                </a>
            </p>
        </MainLayout>
    )
}

export default NotFound