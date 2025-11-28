// category.tsx
import React from 'react'
import AddCategoryForm from './add.category.form'
import FetchCategory from './fetch.category'

const Category = () => {
    return (
        <div className='w-full max-w-4xl mx-auto'>
            <AddCategoryForm />
            <FetchCategory />
        </div>
    )
}

export default Category