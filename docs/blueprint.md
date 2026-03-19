# **App Name**: SecureFlow Connect

## Core Features:

- Google Sign-In UI: Provides a user interface button to initiate Google login through Firebase, integrated into index.html.
- Client-Side Firebase Auth: Handles the Firebase SDK initialization in app.js for Google authentication, processing the sign-in response and extracting the Firebase ID Token.
- Token Transmission to PHP: JavaScript in app.js securely sends the obtained Firebase ID Token to the PHP backend (verificar.php) via a POST request.
- PHP Firebase Token Validation: The verificar.php script receives the Firebase ID Token, validates its authenticity, integrity, and expiry using Firebase Admin SDK logic to confirm the user's identity.
- Backend User Data Confirmation: After successful token validation, the PHP backend sends a confirmation or authorized data back to the client-side.
- Authenticated Content Display: Updates the index.html to display authenticated content or a success message only after the PHP backend confirms valid user login.
- Logout Functionality: A user interface element in index.html and corresponding JavaScript in app.js to allow users to sign out from Firebase.

## Style Guidelines:

- Primary color: A trusting, professional blue (#2962FF) to convey security and reliability.
- Background color: A very light, desaturated blue (#F2F4F8) that promotes clarity and calmness, consistent with the primary hue.
- Accent color: A vibrant, analogous aqua-green (#4CE0B0) to highlight key actions and provide a touch of modern dynamism.
- Body and headline font: 'Inter' (sans-serif) for its modern, clean, and highly readable appearance, suitable for all textual content.
- Utilize simple, clean outline-style icons to maintain a minimalist and user-friendly interface.
- Adopt a centered, minimalist layout on a clean canvas to keep the focus on the authentication process and user content.
- Incorporate subtle hover effects on interactive elements and smooth transitions for state changes to enhance user experience without distraction.