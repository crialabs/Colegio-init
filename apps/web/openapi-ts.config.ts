import { defineConfig } from "@hey-api/openapi-ts";

export default defineConfig({
  input: './openapi.json', // sign up at app.heyapi.dev
  output: './http',
  plugins: [
    'zod',

    '@hey-api/client-next',
    // ...other plugins
    {
      name: '@tanstack/react-query',
      mutationOptions: true,
      queryKeys: true,
    },
  ],
});
