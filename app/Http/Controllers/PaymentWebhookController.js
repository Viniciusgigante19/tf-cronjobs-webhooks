export default function (request, response) {
    const { event } = request.body;
    console.log(`Evento recebido: ${event}`);
    response.status(200).json({ received: true });
}