import axios from 'axios';

export const TAX_API_URL = 'https://685013d7e7c42cfd17974a33.mockapi.io/taxes';
export const COUNTRY_API_URL = 'https://685013d7e7c42cfd17974a33.mockapi.io/countries';

export const api = axios.create({
    headers: {
        'Content-Type': 'application/json',
    },
});
