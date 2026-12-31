import React from 'react'
import { Button } from './ui/button'
import { ShoppingCart } from 'lucide-react'
import { Skeleton } from './ui/skeleton'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { toast } from 'sonner'
import { setCart } from '@/redux/productSlice'
import API_BASE_URL from '@/lib/api'

const ProductCard = ({ product, loading }) => {
    const { productImg, productPrice, productName } = product
    const accessToken = localStorage.getItem('accessToken')
    const dispatch = useDispatch()
    const navigate = useNavigate()

    const addToCart = async(productId)=>{
        try {
            const res = await axios.post(`${API_BASE_URL}/api/v1/cart/add`, {productId}, {
                headers:{
                    Authorization: `Bearer ${accessToken}`
                }
            })
            if(res.data.success){
                toast.success('Product added to cart')
                dispatch(setCart(res.data.cart))
            }
        } catch (error) {
            console.log(error)
        }
    }
    return (
        <div className='shadow-lg rounded-lg overflow-hidden h-max'>
            <div className='w-full h-full aspect-square overflow-hidden'>
                {
                    loading ? <Skeleton className='w-full h-full rounded-lg' /> : <img 
                    onClick={()=>navigate(`/products/${product._id}`)}
                    src={productImg[0]?.url} alt='' className='w-full h-full transition-transform duration-300 hover:scale-105 cursor-pointer' />
                }
            </div>
            {
                loading ? <div className='px-2 space-y-2 my-2'>
                    <Skeleton className='w-[200] h-4' />
                    <Skeleton className='w-[100] h-4' />
                    <Skeleton className='w-[150] h-4' />
                </div> : <div className='px-2 space-y-1'>
                    <h1 className='font-semibold h-12 line-clamp-2'>{productName}</h1>
                    <h2 className='font-bold'>₹{productPrice}</h2>
                    <Button onClick={()=>addToCart(product._id)} className="bg-pink-500 mb-3 w-full"><ShoppingCart /> Add to Cart</Button>
                </div>
            }

        </div>
    )
}

export default ProductCard