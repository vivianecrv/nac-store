// api/webhook.js
// Recebe as notificações do Mercado Pago quando um pagamento muda de status
// (aprovado, pendente, rejeitado). Configure esta URL como notification_url
// no painel do Mercado Pago (já é feito automaticamente em create-preference.js).
//
// Este arquivo apenas confirma o pagamento e imprime no log (visível em
// Vercel > seu projeto > Logs). Para automatizar o pós-venda (enviar e-mail,
// liberar acesso, registrar em planilha), é aqui que você vai plugar isso —
// veja sugestões no fim do arquivo.

module.exports = async (req, res) => {
  if (req.method !== "POST" && req.method !== "GET") {
    res.status(405).end();
    return;
  }

  const accessToken = process.env.MP_ACCESS_TOKEN;
  const paymentId = req.query?.["data.id"] || req.body?.data?.id || req.body?.id;
  const topic = req.query?.type || req.body?.type;

  // O Mercado Pago envia várias notificações de teste/handshake — respondemos
  // 200 rápido para todas, mas só processamos pagamentos de fato.
  if (topic !== "payment" || !paymentId) {
    res.status(200).json({ received: true });
    return;
  }

  try {
    const mpRes = await fetch(`https://api.mercadopago.com/v1/payments/${paymentId}`, {
      headers: { Authorization: `Bearer ${accessToken}` },
    });
    const payment = await mpRes.json();

    console.log("[webhook] pagamento:", {
      id: payment.id,
      status: payment.status, // approved | pending | rejected | in_process | refunded...
      valor: payment.transaction_amount,
      email_pagador: payment.payer?.email,
      metodo: payment.payment_method_id,
    });

    // 👉 Próximos passos possíveis a partir daqui (não implementados por padrão):
    // - if (payment.status === "approved") { enviar e-mail de confirmação }
    // - registrar o pedido em uma planilha/Airtable/Google Sheets
    // - liberar acesso a uma área de membros

    res.status(200).json({ received: true });
  } catch (err) {
    console.error("[webhook] erro:", err);
    res.status(200).json({ received: true }); // sempre 200 pro MP não ficar reenviando
  }
};
