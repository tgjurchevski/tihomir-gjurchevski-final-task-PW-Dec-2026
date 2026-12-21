import { APIRequestContext } from '@playwright/test';

export type Product = {
    id: number;
    name: string;
    price: string;
    brand: string;
    category: object;
}

export type ProductsResponse = {
    responseCode: number;
    products: Product[];
}

export class ShopApiClient {
    readonly request: APIRequestContext;

    constructor(request: APIRequestContext) {
        this.request = request;
    }

    async getProducts(): Promise<ProductsResponse> {
        const response = await this.request.get('/api/productsList');
        return response.json();
    }
}