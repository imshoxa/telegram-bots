const { Telegraf } = require('telegraf');
const axios = require('axios');

const TELEGRAM_BOT_TOKEN = '8285902303:AAGFlsyJM-SKVlNgOSGBM4PP7Gq67JZUXy0';
const bot = new Telegraf(TELEGRAM_BOT_TOKEN);

bot.start((ctx) => ctx.reply('Welcome to Currency bot!'));

bot.hears('yo', (ctx) => {
    axios.get('https://cbu.uz/ru/arkhiv-kursov-valyut/json/')
        .then((res) => {
            const data = res.data;
            const usd = data.find(item => item.Ccy === "USD");
            const eur = data.find(item => item.Ccy === "EUR");
            const rub = data.find(item => item.Ccy === "RUB");

            const date = usd.Date;

            const usdBuyRate = (parseFloat(usd.Rate) - parseFloat(usd.Diff)).toFixed(2);
            const usdSellRate = (parseFloat(usd.Rate) + parseFloat(usd.Diff)).toFixed(2);

            const eurBuyRate = (parseFloat(eur.Rate) - parseFloat(eur.Diff)).toFixed(2);
            const eurSellRate = (parseFloat(eur.Rate) + parseFloat(eur.Diff)).toFixed(2);

            const rubBuyRate = (parseFloat(rub.Rate) - parseFloat(rub.Diff)).toFixed(2);
            const rubSellRate = (parseFloat(rub.Rate) + parseFloat(rub.Diff)).toFixed(2);

            const replyMessage = `Курсы валют на дату ${date}:\n
            1 USD = ${usd.Rate} UZS (Реальный курс)\n
            Курс покупки: ${usdBuyRate} UZS\n
            Курс продажи: ${usdSellRate} UZS\n\n
            1 EUR = ${eur.Rate} UZS (Реальный курс)\n
            Курс покупки: ${eurBuyRate} UZS\n
            Курс продажи: ${eurSellRate} UZS\n\n
            1 RUB = ${rub.Rate} UZS (Реальный курс)\n
            Курс покупки: ${rubBuyRate} UZS\n
            Курс продажи: ${rubSellRate} UZS`;

            return ctx.reply(replyMessage);
        })
        .catch((err) => {
            return ctx.reply(`Произошла ошибка: ${err.message}`);
        });
});

bot.launch();
