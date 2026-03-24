import { Router } from 'express';

import JsonHelloController from '../app/Http/Controllers/JsonHelloController.js';
import WebhookHelloController from '../app/Http/Controllers/WebhookController.js';
import PaymentWebhookController from '../app/Http/Controllers/PaymentWebhookController.js';

export default (function () {

    const router = Router();

    router.post('/webhook', WebhookHelloController);

    router.post('/webhook/payment',PaymentWebhookController)

    router.get('/', JsonHelloController);




    return router;

})();
