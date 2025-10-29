// 📁 config/swagger.js
// ---------------------------------------------------
// ✅ Swagger Configuration (ESM + Named Export)
// ---------------------------------------------------

import swaggerJsdoc from "swagger-jsdoc";

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "POSTMAN Clone API",
      version: "1.0.0",
      description: "API documentation for the Postman Clone project",
      contact: {
        name: "Ritik Pardhi",
        email: "ritik@example.com",
      },
    },
    servers: [
      {
        url: "http://localhost:3000",
        description: "Local development server",
      },
    ],
  },
  apis: ["./routes/*.js"], // ✅ Make sure this path is correct
};

export const swaggerSpec = swaggerJsdoc(options);
