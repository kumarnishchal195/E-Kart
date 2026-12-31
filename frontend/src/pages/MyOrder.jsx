import OrderCard from '@/components/OrderCard'
import axios from 'axios'
import React, { useEffect, useState } from 'react'
import API_BASE_URL from '@/lib/api'


const MyOrder = () => {
    const [userOrder, setUserOrder] = useState(null)

    const getUserOrder = async () => {
        const accessToken = localStorage.getItem("accessToken")
        const res = await axios.get(`${API_BASE_URL}/api/v1/orders/myorder`, {
            headers: {
                Authorization: `Bearer ${accessToken}`
            }
        })
        if (res.data.success) {
            setUserOrder(res.data.orders)
        }
    }

    useEffect(() => {
        getUserOrder()
    }, [])
    return (
       <>
        <OrderCard userOrder={userOrder}/>
       </>
    )
}

export default MyOrder