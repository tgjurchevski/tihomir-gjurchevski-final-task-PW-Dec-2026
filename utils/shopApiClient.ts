import { APIRequestContext } from '@playwright/test';

export type Product = {
    id: number;
    name: string;
    price: string;
    brand: string;
    category: {
        category: string;
    };
}

export type ProductsResponse = {
    responseCode: number;
    products: Product[];
}

export type ErrorResponse = {
    responseCode: number;
    message: string;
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

    async searchProducts(keyword: string): Promise<ProductsResponse> {
        const response = await this.request.post('/api/searchProduct', {
            form: {
                search_product: keyword
            }
        });
        return response.json();
    }

    async searchProductsWithoutKeyword(): Promise<ErrorResponse> {
        const response = await this.request.post('/api/searchProduct');
        return response.json();
    }

    async deleteAccount(email: string, password: string): Promise<void> {
        await this.request.delete('/api/deleteAccount', {
            form: {
                email,
                password
            }
        });
    }
}