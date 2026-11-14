import 'dotenv/config';
import { Bot, InlineKeyboardBuilder, ReplyKeyboardBuilder, EntityBuilder } from "node-telegram-bot-api";

const bot = new Bot(process.env.BOT_TOKEN)

// 🎛️ inline keyboard as reply_markup
// await bot.api.sendMessage({
//     chat_id: 6209283073,
//     text: "Choose:",
//     reply_markup: new InlineKeyboardBuilder()
//         .text("A", "a")
//         .url("Docs", "https://core.telegram.org/bots/api")
//         .row()
//         .text("B", "b")
//         .build(),
// });

// ⌨️ reply keyboard as reply_markup
await bot.api.sendMessage({
    chat_id: 6209283073,
    text: "Yes or no?",
    reply_markup: new ReplyKeyboardBuilder()
        .text("Yes")
        .text("No")
        .build({ resize_keyboard: true }),
});

// ✍️ rich text - EntityBuilder computes UTF-16 offsets for you
// const { text, entities } = new EntityBuilder()
//     .plain("Hello ")
//     .bold("world")
//     .link("docs", "https://github.com/yagop/node-telegram-bot-api")
//     .build();
// await bot.api.sendMessage({ chat_id: 6209283073, text, entities });

// any structured field is just a plain object - no wrapper needed
// await bot.api.sendMessage({ chat_id: 6209283073, text: "hi", link_preview_options: { is_disabled: true } });