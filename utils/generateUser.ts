export type ShopUser = {
    email: string;
};

function randomNumber(max: number): number {
    return Math.floor(Math.random() * max);
}

export function generateUser(): ShopUser {
    const random = randomNumber(10000);
    return {
        email: `user${random}@example.com`
    };
}

