interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
}

// Interfaz para los datos que vienen de la API de Jumpseller
interface JumpsellerApiItem {
  product?: {
    id?: number;
    name?: string;
    price?: number;
    description?: string;
  };
  id?: number;
  name?: string;
  price?: number;
  description?: string;
}

export async function getJumpsellerProducts(): Promise<Product[]> {
  const { JUMPSELLER_API_LOGIN, JUMPSELLER_AUTH_TOKEN, JUMPSELLER_STORE_URL } = process.env;

  if (!JUMPSELLER_API_LOGIN || !JUMPSELLER_AUTH_TOKEN || !JUMPSELLER_STORE_URL) {
    throw new Error('Jumpseller API credentials are not set in the environment variables.');
  }

  // Usar directamente la URL completa proporcionada
  const url = JUMPSELLER_STORE_URL;
  const credentials = btoa(`${JUMPSELLER_API_LOGIN}:${JUMPSELLER_AUTH_TOKEN}`);

  console.log(`Attempting to connect to: ${url}`);

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 30000);

    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Authorization': `Basic ${credentials}`,
        'Content-Type': 'application/json',
        'User-Agent': 'Shop-AI-Bot/1.0',
      },
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      throw new Error(`Failed to fetch products from Jumpseller: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();

    if (!Array.isArray(data)) {
      console.warn('Unexpected response format from Jumpseller API:', data);
      return [];
    }

    return data.map((item: JumpsellerApiItem) => {
      const product = item.product || item;
      return {
        id: product.id || 0,
        name: product.name || 'Sin nombre',
        price: product.price || 0,
        description: product.description || 'Sin descripción',
      };
    }) as Product[];
  } catch (error) {
    console.error('Error fetching Jumpseller products:', error);
    console.log('Returning fallback products due to API error');
    
    // Retornar productos de ejemplo para que el chat siga funcionando
    return [
      {
        id: 1,
        name: 'Producto de ejemplo',
        price: 100,
        description: 'Este es un producto de ejemplo mientras se resuelve la conexión con Jumpseller',
      },
    ];
  }
}
