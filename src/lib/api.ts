// Archivo central para la conexión con el backend

export const API_URL = "http://localhost:8000"; // Cambia esto si tu backend usa otro puerto o dominio
// export const API_URL = "http://172.20.10.2:8000"; // Cambia esto si tu backend usa otro puerto o dominio

// Registro de usuario
export async function register(user_id: string, password: string) {
  const res = await fetch(`${API_URL}/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ user_id, password })
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

// Actualización de perfil
export async function updateProfile(profile: any) {
  const res = await fetch(`${API_URL}/profile/update`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(profile)
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

// Login de usuario
export async function login(user_id: string, password: string) {
  const res = await fetch(`${API_URL}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ user_id, password })
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

// Analizar comida
export async function analizarComida({ user_id, session_id, input_image_bytes, meal_context_description }: {
  user_id: string;
  session_id: string;
  input_image_bytes: string; // base64
  meal_context_description?: string;
}) {
  const res = await fetch(`${API_URL}/analizar_comida`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ user_id, session_id, input_image_bytes, meal_context_description })
  });
  if (!res.ok) throw new Error(await res.text());
  const data = await res.json();
  console.log('Respuesta de analizarComida:', data);
  return data;
}

// Aquí puedes agregar más funciones para otros endpoints


