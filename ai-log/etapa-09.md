# Stage 9 – AI Assistance

I used AI assistance (Claude) throughout the implementation of Stage 9, both for generating code and for identifying and resolving errors that appeared during development.

AI helped me with:
- generating the code for the Express backend and its configuration;
- implementing the server structure, middleware, routes and REST endpoints;
- creating the validation logic for artwork data;
- adapting the frontend API to communicate with the new backend and handle server error messages;
- removing the `json-server` dependency and updating the project configuration;
- identifying, analyzing and fixing errors encountered during implementation and testing.

I reviewed and tested the generated code myself, checking the API responses (200, 201, 400, 404, 204), the `/health` endpoint, adding, toggling and deleting artworks from the page, error handling for `/opere/999`, and the absence of CORS errors in the browser console.