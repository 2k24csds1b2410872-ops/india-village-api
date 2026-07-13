const swaggerJsdoc = require("swagger-jsdoc");

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "All India Villages API",
      version: "1.0.0",
      description: "Production Ready REST API for Indian Address Data"
    },
    servers: [
      {
        url: "http://localhost:5000",
        description: "Local server"
      }
    ],
components: {
  securitySchemes: {
    ApiKeyAuth: {
      type: "apiKey",
      in: "header",
      name: "X-API-Key"
    },

    bearerAuth: {
      type: "http",
      scheme: "bearer",
      bearerFormat: "JWT"
    }
  }
},

    security: [
      {
        ApiKeyAuth: []
      }
    ]
  },
  apis: [__dirname + "/routes/*.js"]
};

const specs = swaggerJsdoc(options);

module.exports = specs;