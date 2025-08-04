import swaggerJsdoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';

const options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'Geo Economics API',
            version: '1.0.0',
            description: 'API documentation for the application',
        }
    },
    apis: ['./routes/*.tsx', './controller/*.tsx'],
}

const specs = swaggerJsdoc(options);

export default (app: any) => {
    app.use ('/api/docs', swaggerUi.serve, swaggerUi.setup(specs));
}