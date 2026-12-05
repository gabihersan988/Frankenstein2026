export const CHAT_EMOJIS = [
    '😀', '😂', '🥹', '😍', '🤩', '😎', '🥳', '🤯',
    '🤔', '😅', '😭', '🙌', '👏', '👍', '👎', '🤝',
    '🙏', '💪', '🔥', '✨', '🚀', '💡', '💻', '🐛',
    '🎉', '❤️', '💚', '⚡', '☕', '🎯', '👀', '👾',
];

export const CHAT_STICKERS = [
    { id: 'rocket', emoji: '🚀', label: '¡Despegamos!', bg: 'from-indigo-500/15 to-sky-500/15', border: 'border-indigo-200 dark:border-indigo-500/30', text: 'text-indigo-700 dark:text-indigo-300' },
    { id: 'fire', emoji: '🔥', label: '¡Brutal!', bg: 'from-orange-500/15 to-rose-500/15', border: 'border-orange-200 dark:border-orange-500/30', text: 'text-orange-700 dark:text-orange-300' },
    { id: 'coding', emoji: '💻', label: 'Coding...', bg: 'from-emerald-500/15 to-teal-500/15', border: 'border-emerald-200 dark:border-emerald-500/30', text: 'text-emerald-700 dark:text-emerald-300' },
    { id: 'party', emoji: '🎉', label: '¡Genial!', bg: 'from-amber-500/15 to-yellow-500/15', border: 'border-amber-200 dark:border-amber-500/30', text: 'text-amber-700 dark:text-amber-300' },
    { id: 'thanks', emoji: '❤️', label: '¡Gracias!', bg: 'from-rose-500/15 to-pink-500/15', border: 'border-rose-200 dark:border-rose-500/30', text: 'text-rose-700 dark:text-rose-300' },
    { id: 'mindblown', emoji: '🤯', label: 'Mind Blown', bg: 'from-purple-500/15 to-fuchsia-500/15', border: 'border-purple-200 dark:border-purple-500/30', text: 'text-purple-700 dark:text-purple-300' },
    { id: 'bug', emoji: '🐛', label: 'Bug cazado', bg: 'from-lime-500/15 to-green-500/15', border: 'border-lime-200 dark:border-lime-500/30', text: 'text-lime-800 dark:text-lime-300' },
    { id: 'coffee', emoji: '☕', label: 'Café time', bg: 'from-amber-700/15 to-orange-700/15', border: 'border-amber-300 dark:border-amber-500/30', text: 'text-amber-900 dark:text-amber-300' },
    { id: 'frankenstein', emoji: '👾', label: 'Frankenstein', bg: 'from-[#829821]/20 to-emerald-500/15', border: 'border-brand-tint-border', text: 'text-brand-text' },
    { id: 'done', emoji: '👍', label: '¡Hecho!', bg: 'from-sky-500/15 to-cyan-500/15', border: 'border-sky-200 dark:border-sky-500/30', text: 'text-sky-700 dark:text-sky-300' },
    { id: 'deal', emoji: '🤝', label: '¡Trato hecho!', bg: 'from-teal-500/15 to-emerald-500/15', border: 'border-teal-200 dark:border-teal-500/30', text: 'text-teal-700 dark:text-teal-300' },
    { id: 'top', emoji: '✨', label: '¡Top!', bg: 'from-yellow-500/15 to-amber-500/15', border: 'border-yellow-300 dark:border-yellow-500/30', text: 'text-yellow-800 dark:text-yellow-300' },
];

const STICKER_REGEX = /^\[sticker:([a-z0-9_-]+)\]$/i;

export const parseStickerMessage = (text) => {
    if (!text || typeof text !== 'string') return null;
    const match = text.trim().match(STICKER_REGEX);
    if (!match) return null;
    const stickerId = match[1].toLowerCase();
    return CHAT_STICKERS.find((s) => s.id === stickerId) || null;
};

export const formatMessagePreview = (text) => {
    const sticker = parseStickerMessage(text);
    if (sticker) {
        return `${sticker.emoji} Sticker: ${sticker.label}`;
    }
    return text;
};
