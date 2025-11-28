// add.category.form.tsx
"use client"
import { AddCategoryAction, CategoryError } from '@/actions/admin/category/add.category.action'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import React, { useActionState } from 'react'

const InitialState: CategoryError = {
    errors: {},
    success: false   
}

const AddCategoryForm = () => {
    const [state, formAction] = useActionState(AddCategoryAction, InitialState);
     
    return (
        <section className='w-full bg-white rounded-lg border p-6 mb-6'>
            <h1 className='text-2xl font-bold mb-4'>Create Category</h1>
            
            {state.success && (
                <p className='text-green-500 mb-4 p-3 bg-green-50 rounded'>
                    Category Created Successfully
                </p>
            )}
            {state.errors.formErrors && (
                <p className='text-red-500 mb-4 p-3 bg-red-50 rounded'>
                    {state.errors.formErrors[0]}
                </p>
            )}
            
            <form action={formAction} className='space-y-4'>
                <div>
                    <Input 
                        name="name" 
                        placeholder="Category Name"
                        className='w-full'
                    />
                    {state.errors.name && (
                        <p className='text-red-500 text-sm mt-1'>{state.errors.name[0]}</p>
                    )}
                </div>

                <div>
                    <Input 
                        name="slug" 
                        placeholder="Category Slug"
                        className='w-full'
                    />
                    {state.errors.slug && (
                        <p className='text-red-500 text-sm mt-1'>{state.errors.slug[0]}</p>
                    )}
                </div>

                <div className='flex justify-end'>
                    <Button type="submit">Add Category</Button>
                </div>
            </form>
        </section>
    )
}

export default AddCategoryForm