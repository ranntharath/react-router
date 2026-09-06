import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
export const productAPi = createApi({
   reducerPath: "product",
   baseQuery:fetchBaseQuery({
    baseUrl:"http://localhost:8000"
   }),
   endpoints: (builder)=>({
        getAllProduct: builder.query({
            query: ()=>({ 
                url: "/products",
                method: "GET"
            })
        })
   }),
})
export const {useGetAllProductQuery} = productAPi