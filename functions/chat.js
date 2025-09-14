require('dotenv').config();
const fetch = require('node-fetch');

exports.handler = async (event) => {
  try {
    const { message } = JSON.parse(event.body);
    const response = await fetch(
      'https://api-inference.huggingface.co/models/distilgpt2',
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${process.env.HUGGING_FACE_API_TOKEN}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ inputs: message, parameters: { max_length: 100 } }),
      }
    );
    const data = await response.json();
    const generatedText = data[0]?.generated_text || 'Sorry, I couldn’t generate a response.';
    return {
      statusCode: 200,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Headers': 'Content-Type',
      },
      body: JSON.stringify({ response: generatedText }),
    };
  } catch (error) {
    console.error(error);
    return {
      statusCode: 500,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Headers': 'Content-Type',
      },
      body: JSON.stringify({ error: 'Something went wrong' }),
    };
  }
};