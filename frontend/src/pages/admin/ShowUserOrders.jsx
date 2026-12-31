import OrderCard from '@/components/OrderCard'
import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import API_BASE_URL from '@/lib/api'

const ShowUserOrders = () => {
  const params = useParams()
  const [userOrder, setUserOrder] = useState(null)

  const getUserOrders = async() => {
    const accessToken = localStorage.getItem("accessToken")
    const res = await axios.get(`${API_BASE_URL}/api/v1/orders/user-order/${params.userId}`,{
      headers:{
        Authorization: `Bearer ${accessToken}`
      }
    })
    if(res.data.success){
      setUserOrder(res.data.orders)
    }
  }
  useEffect(()=>{
    getUserOrders()
  },[])
  console.log(userOrder)
  return (
    <div className='pl-[350px] pt-40'>
    <OrderCard userOrder={userOrder}/>
    </div>
  )
}

export default ShowUserOrders
