const express = require('express');
const axios = require('axios');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
require('dotenv').config();

const app = express();

// Define quem pode chamar o backend
app.use(cors({
    origin: process.env.NODE_ENV === 'production'
        ? 'https://gnomogarage.com.br'
        : 'http://localhost:5173'
}));


// Permite ler o JSON que o React envia
app.use(express.json());


// Máximo 5 envios por IP a cada 15 minutos
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 5,
    message: {
        ok: false,
        erro: 'Muitas tentativas. Tente novamente em 15 minutos.'
    }
});


app.post('/novo-lead', limiter, async (req, res) => {
    const { nome, telefone, email, assunto, mensagem } = req.body;

    // Validação
    if (!nome || !telefone) {
        return res.status(400).json({
            ok: false,
            erro: 'Nome e telefone são obrigatórios.'
        });
    }

    // Remove tudo que não for número do telefone
    const numeroLimpo = `55${telefone.replace(/\D/g, '')}`;

    const textoWhatsApp =
        `Olá ${nome}! 👋 Recebemos seu contato na *Gnomo Garage*.\n\n` +
        `*Assunto:* ${assunto}\n` +
        `*Mensagem:* ${mensagem}\n\n` +
        `Em breve nossa equipe vai te atender! 🏍️`;

    try {
        await axios.post(
            `https://api.z-api.io/instances/${process.env.ZAPI_INSTANCIA}/token/${process.env.ZAPI_TOKEN}/send-text`,
            {
                phone: numeroLimpo,
                message: textoWhatsApp
            }
        );

        console.log(`✅ WhatsApp enviado para ${nome} — ${numeroLimpo}`);
        res.json({ ok: true });

    } catch (error) {
        console.error('❌ Erro ao enviar WhatsApp:', error.message);
        res.status(500).json({
            ok: false,
            erro: 'Falha ao enviar mensagem. Tente novamente.'
        });
    }
});

const PORTA = process.env.PORT || 3001;
app.listen(PORTA, () => {
    console.log(`🚀 Backend rodando em http://localhost:${PORTA}`);
});