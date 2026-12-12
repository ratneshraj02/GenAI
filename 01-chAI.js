import dotenv from 'dotenv';
import openai from 'openai';

dotenv.config();

const API_KEY = process.env.OPENAI_API_KEY;

export const apiCheck = () => {
    if (!API_KEY) {
        console.error('Error while')
        process.exit(0);
    }
}

export const checkOpenAi = async () => {
    const client = new openai.OpenAI({
        apiKey : API_KEY
    })

    if (!client) {
        console.error('Error : Failed to initialize OpenAI client!');
        process.exit(1);
    }   
    console.log('OpenAI client initialized successfully');

    return client;
}
