const express = require('express');
const { createClient } = require('@supabase/supabase-js');
const bodyParser = require('body-parser');

const app = express();
app.use(bodyParser.json());

// Usando variáveis de ambiente do Easypanel
const supabaseUrl = process.env.https://pjroljmocwcehtachvri.supabase.co;
const supabaseServiceKey = process.env.sb_publishable_NisQIoSLMdcGHjawwm56WA_jKWTTMQP;
const supabase = createClient(supabaseUrl, supabaseServiceKey);

app.post('/webhook/cakto', async (req, res) => {
    const { status, customer, amount } = req.body;
    const email = customer?.email;

    if ((status === 'approved' || status === 'paid') && email) {
        let fotos = 0;
        if (amount >= 49.90) fotos = 30;
        else if (amount >= 19.90) fotos = 10;
        else if (amount >= 9.90) fotos = 3;

        if (fotos > 0) {
            const { data: profile } = await supabase.from('profiles').select('id, credits').eq('email', email).single();
            if (profile) {
                await supabase.from('profiles').update({ credits: profile.credits + fotos }).eq('id', profile.id);
            }
        }
    }
    res.status(200).send('OK');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Webhook rodando na porta ${PORT}`));
