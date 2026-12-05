import { useState, useEffect, useRef, useContext, useCallback } from 'react';
import { createPortal } from 'react-dom';
import PropTypes from 'prop-types';
import { AuthContext } from '../../context/AuthContext';
import { sendMessageService, getConversationService } from '../../services/messageService';
import { toast } from 'react-hot-toast';
import {
    FiAlertCircle,
    FiImage,
    FiMessageSquare,
    FiSend,
    FiSmile,
    FiUser,
    FiX,
} from 'react-icons/fi';
import {
    CHAT_EMOJIS,
    CHAT_STICKERS,
    parseStickerMessage,
} from '../../utils/chatStickers';

export const ChatModal = ({ isOpen, onClose, targetUser }) => {
    const { user, token } = useContext(AuthContext);
    const isAuthenticated = Boolean(user && token);
    const targetUserId = targetUser?.register_id;

    const [messages, setMessages] = useState([]);
    const [newMessage, setNewMessage] = useState('');
    const [loading, setLoading] = useState(false);
    const [loadError, setLoadError] = useState('');
    const [sending, setSending] = useState(false);
    const [showPicker, setShowPicker] = useState(false);
    const [pickerTab, setPickerTab] = useState('emojis'); // 'emojis' | 'stickers'
    const [avatarError, setAvatarError] = useState(false);

    const messagesEndRef = useRef(null);
    const inputRef = useRef(null);
    const dialogRef = useRef(null);
    const previousFocusedRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        setAvatarError(false);
    }, [targetUser?.avatar, targetUserId]);

    const loadMessages = useCallback(
        async (silent = false, isCancelled = () => false) => {
            if (!targetUserId || !token || !user) return;
            try {
                if (!silent) {
                    setLoading(true);
                    setLoadError('');
                }
                const data = await getConversationService({
                    userId: targetUserId,
                    token,
                });
                if (!isCancelled()) {
                    setMessages(data || []);
                }
            } catch (err) {
                if (silent) {
                    console.warn('Error en polling de mensajes:', err);
                } else if (!isCancelled()) {
                    setLoadError(err?.message || 'No se pudieron cargar los mensajes');
                }
            } finally {
                if (!silent && !isCancelled()) {
                    setLoading(false);
                }
            }
        },
        [targetUserId, token, user]
    );

    useEffect(() => {
        if (!isOpen || !targetUserId || !isAuthenticated) {
            return undefined;
        }

        let cancelled = false;
        setMessages([]);
        setLoadError('');
        setShowPicker(false);

        loadMessages(false, () => cancelled);

        // Polling cada 4 segundos mientras el chat esté abierto
        const interval = setInterval(() => {
            loadMessages(true, () => cancelled);
        }, 4000);

        return () => {
            cancelled = true;
            clearInterval(interval);
        };
    }, [isOpen, targetUserId, isAuthenticated, loadMessages]);

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    useEffect(() => {
        if (!isOpen || !targetUserId || !isAuthenticated) return undefined;

        previousFocusedRef.current = document.activeElement;
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';

        const focusTimer = setTimeout(() => {
            if (inputRef.current && !inputRef.current.disabled) {
                inputRef.current.focus();
            } else {
                dialogRef.current?.focus();
            }
        }, 0);

        const handleKeyDown = (event) => {
            if (event.key === 'Escape') {
                event.preventDefault();
                onClose();
                return;
            }

            if (event.key === 'Tab' && dialogRef.current) {
                const focusable = Array.from(
                    dialogRef.current.querySelectorAll(
                        'button:not(:disabled), [href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])'
                    )
                );
                if (focusable.length === 0) return;

                const first = focusable[0];
                const last = focusable[focusable.length - 1];
                const active = document.activeElement;

                if (event.shiftKey) {
                    if (active === first || !dialogRef.current.contains(active)) {
                        event.preventDefault();
                        last.focus();
                    }
                } else if (active === last || !dialogRef.current.contains(active)) {
                    event.preventDefault();
                    first.focus();
                }
            }
        };

        document.addEventListener('keydown', handleKeyDown);
        return () => {
            clearTimeout(focusTimer);
            document.body.style.overflow = previousOverflow;
            document.removeEventListener('keydown', handleKeyDown);
            const prev = previousFocusedRef.current;
            if (prev && typeof prev.focus === 'function' && document.contains(prev)) {
                prev.focus();
            }
        };
    }, [isOpen, targetUserId, isAuthenticated, onClose]);

    if (!isOpen || !targetUser || !isAuthenticated) return null;

    const sendText = async (text, { clearInput = false } = {}) => {
        if (!isAuthenticated || !targetUserId || !text.trim() || sending) return;
        const cleanText = text.trim();
        if (clearInput) setNewMessage('');

        // Optimistic UI update
        const tempId = `temp-${Date.now()}`;
        const tempMsg = {
            message_id: tempId,
            sender_id: user.register_id,
            receiver_id: targetUserId,
            message_text: cleanText,
            created_at: new Date().toISOString(),
        };
        setMessages((prev) => [...prev, tempMsg]);

        try {
            setSending(true);
            const savedMsg = await sendMessageService({
                receiverId: targetUserId,
                messageText: cleanText,
                token,
            });
            setMessages((prev) =>
                prev.map((m) => (m.message_id === tempId ? savedMsg : m))
            );
        } catch (err) {
            toast.error(err.message || 'Error al enviar mensaje');
            setMessages((prev) => prev.filter((m) => m.message_id !== tempId));
            if (clearInput) setNewMessage(cleanText);
        } finally {
            setSending(false);
        }
    };

    const handleSend = async (e) => {
        e.preventDefault();
        setShowPicker(false);
        await sendText(newMessage, { clearInput: true });
    };

    const handleEmojiClick = (emoji) => {
        setNewMessage((prev) => `${prev}${emoji}`);
        inputRef.current?.focus();
    };

    const handleStickerClick = async (sticker) => {
        setShowPicker(false);
        await sendText(`[sticker:${sticker.id}]`);
    };

    const recipientName =
        targetUser.profile_name && targetUser.profile_lastname
            ? `${targetUser.profile_name} ${targetUser.profile_lastname}`
            : targetUser.usernameOfRegister || targetUser.email?.split('@')[0] || 'Usuario';

    return createPortal(
        <div
            onClick={onClose}
            className="fixed inset-0 z-[100] flex items-center justify-center p-2 sm:p-4 bg-black/60 backdrop-blur-sm animate-fadeIn"
            role="dialog"
            aria-modal="true"
            aria-label={`Chat con ${recipientName}`}
        >
            <div
                ref={dialogRef}
                tabIndex={-1}
                onClick={(e) => e.stopPropagation()}
                className="fk-card border-border-strong shadow-2xl w-full max-w-lg flex flex-col h-[85dvh] sm:h-[560px] max-h-[85dvh] sm:max-h-[85vh] overflow-hidden focus:outline-none"
            >
                {/* Cabecera del chat */}
                <div className="p-3.5 sm:p-4 bg-elevated flex items-center justify-between gap-3 border-b border-border-subtle shrink-0">
                    <div className="flex items-center gap-3 min-w-0">
                        {targetUser.avatar && !avatarError ? (
                            <img
                                src={`${import.meta.env.VITE_BASE_URL}/uploads/${targetUser.avatar}`}
                                alt={recipientName}
                                onError={() => setAvatarError(true)}
                                className="w-10 h-10 rounded-full object-cover border-2 border-brand-solid bg-surface shrink-0"
                            />
                        ) : (
                            <div className="w-10 h-10 rounded-full bg-surface text-ink-secondary font-bold flex items-center justify-center text-sm border border-border-subtle shrink-0">
                                {recipientName[0]?.toUpperCase() || (
                                    <FiUser size={18} aria-hidden="true" />
                                )}
                            </div>
                        )}
                        <div className="min-w-0">
                            <h3 className="font-bold text-sm text-ink-primary truncate">
                                {recipientName}
                            </h3>
                            <p className="text-xs text-ink-secondary truncate">
                                @{targetUser.profile_username || targetUser.usernameOfRegister || 'usuario'}
                            </p>
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl bg-surface hover:bg-canvas border border-border-subtle text-ink-secondary hover:text-ink-primary transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                        aria-label="Cerrar chat"
                    >
                        <FiX size={18} aria-hidden="true" />
                    </button>
                </div>

                {/* Lista de mensajes */}
                <div className="flex-grow p-4 overflow-y-auto space-y-3 bg-canvas">
                    {loading && messages.length === 0 ? (
                        <div className="flex items-center justify-center h-full text-xs text-ink-secondary">
                            Cargando mensajes...
                        </div>
                    ) : loadError && messages.length === 0 ? (
                        <div
                            role="alert"
                            className="flex flex-col items-center justify-center h-full text-center p-6"
                        >
                            <div className="w-12 h-12 rounded-2xl bg-status-danger/10 border border-status-danger/30 text-status-danger flex items-center justify-center mb-3">
                                <FiAlertCircle size={22} aria-hidden="true" />
                            </div>
                            <p className="text-sm font-semibold text-ink-primary mb-1">
                                No se pudo cargar la conversación
                            </p>
                            <p className="text-xs text-ink-secondary mb-4 max-w-xs">
                                {loadError}
                            </p>
                            <button
                                type="button"
                                onClick={() => loadMessages(false)}
                                className="fk-btn-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                            >
                                Reintentar
                            </button>
                        </div>
                    ) : messages.length === 0 ? (
                        <div className="flex flex-col items-center justify-center h-full text-center p-6">
                            <div className="w-12 h-12 rounded-2xl bg-elevated border border-border-subtle text-ink-secondary flex items-center justify-center mb-3">
                                <FiMessageSquare size={22} aria-hidden="true" />
                            </div>
                            <p className="text-sm font-semibold text-ink-primary">
                                Inicia la conversación con {recipientName}
                            </p>
                            <p className="text-xs text-ink-secondary mt-1 max-w-xs">
                                Saluda, comparte ideas sobre proyectos o haz una pregunta profesional.
                            </p>
                        </div>
                    ) : (
                        messages.map((m) => {
                            const isMe = Number(m.sender_id) === Number(user?.register_id);
                            const sticker = parseStickerMessage(m.message_text);
                            return (
                                <div
                                    key={m.message_id}
                                    className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}
                                >
                                    {sticker ? (
                                        <div
                                            className={`px-5 py-3.5 rounded-2xl bg-gradient-to-br ${sticker.bg} border ${sticker.border} shadow-sm flex flex-col items-center gap-1 select-none`}
                                        >
                                            <span className="text-5xl leading-none">{sticker.emoji}</span>
                                            <span className={`text-xs font-bold ${sticker.text}`}>
                                                {sticker.label}
                                            </span>
                                        </div>
                                    ) : (
                                        <div
                                            className={`max-w-[78%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed shadow-sm ${
                                                isMe
                                                    ? 'bg-brand-solid text-brand-on rounded-br-sm'
                                                    : 'bg-surface text-ink-primary border border-border-subtle rounded-bl-sm'
                                            }`}
                                        >
                                            <p className="whitespace-pre-wrap break-words text-inherit">
                                                {m.message_text}
                                            </p>
                                        </div>
                                    )}
                                    <span className="text-[10px] text-ink-muted mt-1 px-1 tabular-nums">
                                        {new Date(m.created_at).toLocaleTimeString([], {
                                            hour: '2-digit',
                                            minute: '2-digit',
                                        })}
                                    </span>
                                </div>
                            );
                        })
                    )}
                    <div ref={messagesEndRef} />
                </div>

                {/* Selector de emoticonos y stickers */}
                {showPicker && (
                    <div className="border-t border-border-subtle bg-surface px-3 pt-2.5 pb-3">
                        <div className="flex items-center gap-2 mb-2.5 border-b border-border-subtle pb-2">
                            <button
                                type="button"
                                onClick={() => setPickerTab('emojis')}
                                className={`min-h-[44px] px-3 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus ${
                                    pickerTab === 'emojis'
                                        ? 'bg-brand-solid text-brand-on border-transparent'
                                        : 'bg-elevated text-ink-secondary border-border-subtle hover:text-ink-primary'
                                }`}
                            >
                                <FiSmile size={14} aria-hidden="true" />
                                <span>Emoticonos</span>
                            </button>
                            <button
                                type="button"
                                onClick={() => setPickerTab('stickers')}
                                className={`min-h-[44px] px-3 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus ${
                                    pickerTab === 'stickers'
                                        ? 'bg-brand-solid text-brand-on border-transparent'
                                        : 'bg-elevated text-ink-secondary border-border-subtle hover:text-ink-primary'
                                }`}
                            >
                                <FiImage size={14} aria-hidden="true" />
                                <span>Stickers</span>
                            </button>
                        </div>

                        {pickerTab === 'emojis' ? (
                            <div className="grid grid-cols-7 sm:grid-cols-8 gap-1 max-h-36 overflow-y-auto">
                                {CHAT_EMOJIS.map((emoji) => (
                                    <button
                                        key={emoji}
                                        type="button"
                                        onClick={() => handleEmojiClick(emoji)}
                                        aria-label={`Insertar ${emoji}`}
                                        className="min-h-[44px] min-w-[44px] flex items-center justify-center text-xl rounded-lg hover:bg-elevated transition-transform hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                                    >
                                        {emoji}
                                    </button>
                                ))}
                            </div>
                        ) : (
                            <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 max-h-44 overflow-y-auto">
                                {CHAT_STICKERS.map((sticker) => (
                                    <button
                                        key={sticker.id}
                                        type="button"
                                        onClick={() => handleStickerClick(sticker)}
                                        disabled={sending}
                                        className={`min-h-[44px] p-2 rounded-xl bg-gradient-to-br ${sticker.bg} border ${sticker.border} flex flex-col items-center gap-0.5 hover:scale-[1.03] transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus`}
                                    >
                                        <span className="text-2xl">{sticker.emoji}</span>
                                        <span className={`text-[10px] font-bold ${sticker.text} truncate max-w-full`}>
                                            {sticker.label}
                                        </span>
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                )}

                {/* Formulario de envío */}
                <form
                    onSubmit={handleSend}
                    className="p-3 bg-surface border-t border-border-subtle flex items-center gap-2 shrink-0"
                >
                    <button
                        type="button"
                        onClick={() => setShowPicker((prev) => !prev)}
                        className={`min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl border transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus ${
                            showPicker
                                ? 'bg-brand-tint border-brand-tint-border text-brand-text'
                                : 'bg-elevated hover:bg-canvas border-border-subtle text-ink-secondary hover:text-ink-primary'
                        }`}
                        title="Emoticonos y Stickers"
                        aria-label="Abrir selector de emoticonos y stickers"
                        aria-expanded={showPicker}
                    >
                        <FiSmile size={18} aria-hidden="true" />
                    </button>
                    <input
                        ref={inputRef}
                        type="text"
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        placeholder={`Escribe un mensaje a ${recipientName}...`}
                        aria-label={`Escribe un mensaje a ${recipientName}`}
                        className="fk-input flex-grow min-w-0"
                        disabled={sending}
                    />
                    <button
                        type="submit"
                        disabled={sending || !newMessage.trim()}
                        className="fk-btn-primary shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                    >
                        <span>Enviar</span>
                        <FiSend size={15} aria-hidden="true" />
                    </button>
                </form>
            </div>
        </div>,
        document.body
    );
};

ChatModal.propTypes = {
    isOpen: PropTypes.bool.isRequired,
    onClose: PropTypes.func.isRequired,
    targetUser: PropTypes.object,
};
