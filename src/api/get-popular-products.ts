import { api } from "@/lib/axios";

export type GetPopularProductsResponse = {
    product: string
    amount: number
}[]

// export interface PopularProduct {
//   product: string
//   amount: number
// }

// export type GetPopularProductsResponse = PopularProduct[]

export async function getPopularProducts() {
    const response = await api.get<GetPopularProductsResponse>(
        '/metrics/popular-products',
    )

    return response.data
}