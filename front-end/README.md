This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

### Configuration des variables d'environnement

Avant de lancer le front-end, créez un fichier `.env` à la racine du projet Next.js (au même niveau que `package.json`) avec le contenu suivant :

```dotenv
BACKEND_URL=http://localhost:8000
GEMINI_API_KEY="mettez votre clé Gemini"
```

| Variable | Rôle |
| --- | --- |
| `BACKEND_URL` | Adresse de l'API back-end (Express). Par défaut, le back tourne sur le port 8000. |
| `GEMINI_API_KEY` | Clé de l'API Gemini, utilisée pour générer des tâches avec l'IA. Vous pouvez en créer une sur [Google AI Studio](https://aistudio.google.com/apikey). |

> ⚠️ Ne publiez jamais ce fichier : il contient une clé secrète. Vérifiez que `.env` figure bien dans le `.gitignore`.
>
> Ces variables ne sont lues que côté serveur (pas de préfixe `NEXT_PUBLIC_`) : la clé Gemini n'est jamais envoyée au navigateur.

Si vous modifiez le fichier `.env` alors que le serveur tourne, redémarrez-le pour que les changements soient pris en compte.

### Lancer le serveur de développement

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
