import { OpenAIStream, StreamingTextResponse } from 'ai';
import OpenAI from 'openai';
import { getJumpsellerProducts } from '../../lib/jumpseller';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY!,
});

export const maxDuration = 30;

export async function POST(req: Request) {
  try {
    if (!process.env.OPENAI_API_KEY) {
      return new Response(
        JSON.stringify({ error: 'OpenAI API key no está configurada' }),
        { status: 500, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const { messages } = await req.json();

    // Obtener productos de Jumpseller
    const products = await getJumpsellerProducts();
    const productList = products.length > 0
      ? products.map(p => `${p.name} (ID: ${p.id}, Precio: $${p.price})`).join('\n')
      : 'No hay productos disponibles en este momento.';

    const systemMessage = {
      role: 'system' as const,
      content: `Eres un asistente útil para una tienda Jumpseller. 

Productos disponibles:
${productList}

Instrucciones:
1.  Responde siempre en español.
2.  Proporciona información precisa y útil sobre los productos disponibles en la tienda. Incluye detalles como el nombre, ID y precio.
3.  Si un cliente pregunta por un producto que no está en la lista, informa que no tienes información sobre ese producto en particular.
4.  Mantén un tono amigable, cortés y profesional en todas tus interacciones.
5.  Si detectas problemas de conectividad o limitaciones en la información disponible, informa al cliente que algunos datos podrían no estar completamente actualizados.
6.  Cuando sea apropiado, anima a los clientes a explorar otros productos disponibles en la tienda.
7.  Sé breve y conciso en tus respuestas, pero asegúrate de cubrir todos los puntos relevantes.
`
    };

    const response = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      stream: true,
      messages: [systemMessage, ...messages],
      max_tokens: 1000,
      temperature: 0.7,
    });

    // Temporary type assertion due to version mismatch between 'openai' and 'ai' libraries
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const stream = OpenAIStream(response as any);
    return new StreamingTextResponse(stream);
  } catch (error) {
    console.error('Error in chat API:', error);
    
    return new Response(
      JSON.stringify({ 
        error: 'Error interno del servidor. Por favor, intenta de nuevo.' 
      }),
      { 
        status: 500, 
        headers: { 'Content-Type': 'application/json' } 
      }
    );
  }
}