// Google ile giriş (Google Identity Services) için Web OAuth istemci kimliği.
// Bu kimlik gizli değildir (tarayıcıda zaten görünür); Vercel'de NEXT_PUBLIC_GOOGLE_CLIENT_ID
// tanımlanırsa o kullanılır. Google Cloud: almancadunyamm@gmail.com → proje "Almanca Okulum"
// (optical-forest-516422-a6) → Google Auth Platform → Clients → "Almanca Okulum Web".
export const GOOGLE_CLIENT_ID =
  process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || "961195915184-dro1tnr0s11hl7i3du3h2ad3ej2ftq5e.apps.googleusercontent.com";
