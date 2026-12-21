export type ShopUser = {
    name: string;
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    address: string;
    country: string;
    state: string;
    city: string;
    zipcode: string;
    mobileNumber: string;
};

export type ShopCard = {
    nameOnCard: string;
    cardNumber: string;
    cvc: string;
    expiryMonth: string;
    expiryYear: string;
};

function randomNumber(max: number): number {
    return Math.floor(Math.random() * max);
}

export function generateUser(): ShopUser {
    const id = `${Date.now()}${randomNumber(10000)}`;
    return {
        name: `user${id}`,
        email: `user${id}@example.com`,
        password: `password${id}`,
        firstName: `FirstName${id}`,
        lastName: `LastName${id}`,
        address: `Street${id}`,
        country: `Canada`,
        state: `State${id}`,
        city: `City${id}`,
        zipcode: `Zipcode${id}`,
        mobileNumber: `Mobile${id}`
    };
}


export function generateCard(user: ShopUser): ShopCard {
    return {
        nameOnCard: `${user.firstName} ${user.lastName}`,
        cardNumber: '4111111111111111',
        cvc: '123',
        expiryMonth: '12',
        expiryYear: '2030'
    };
}



