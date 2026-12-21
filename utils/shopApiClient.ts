import { APIRequestContext } from '@playwright/test';
import { ShopUser } from './generateUser';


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

    async createAccount(user: ShopUser): Promise<void> {
        await this.request.post('/api/createAccount', {
            form: {
                name: user.name,
                email: user.email,
                password: user.password,
                firstname: user.firstName,
                lastname: user.lastName,
                address1: user.address,
                country: user.country,
                state: user.state,
                city: user.city,
                zipcode: user.zipcode,
                mobile_number: user.mobileNumber,
            }
        });
    }

    async verifyLogin(email: string, password: string): Promise<boolean> {
        const response = await this.request.post('/api/verifyLogin', {
            form: {
                email,
                password
            }
        });
        const body = await response.json();
        return body.responseCode === 200;
    }
}