// src/components/ChatWidget.jsx
import { useState } from "react";

export default function ChatWidget() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        {
            sender: "bot",
            text: "Привіт! Я — жабеня Фроггі. Допоможу вам із замовленнями, оплатою, доставкою, поверненням товару та іншими питаннями. Що вас цікавить?",
            time: "10:30"
        }
    ]);
    const [inputText, setInputText] = useState("");
    const [showOptions, setShowOptions] = useState(true);

    const getTime = () => {
        return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };

    const handleSend = (e) => {
        e.preventDefault();
        if (!inputText.trim()) return;

        const userMsg = {
            sender: "user",
            text: inputText,
            time: getTime()
        };

        setMessages((prev) => [...prev, userMsg]);
        setInputText("");

        setTimeout(() => {
            const botMsg = {
                sender: "bot",
                text: "Дякую за повідомлення! Мій оператор підключиться найближчим часом, щоб детально допомогти вам.",
                time: getTime()
            };
            setMessages((prev) => [...prev, botMsg]);
        }, 1000);
    };

    const handleQuickAction = (text) => {
        const userMsg = {
            sender: "user",
            text: text,
            time: getTime()
        };
        setMessages((prev) => [...prev, userMsg]);
        setShowOptions(false);

        setTimeout(() => {
            let reply = "";
            if (text.includes('Статус')) {
                reply = "Для перевірки статусу замовлення, будь ласка, вкажіть його номер (наприклад, #12345).";
            } else if (text.includes('Доставка')) {
                reply = "Ми доставляємо замовлення Новою Поштою та Укрпоштою по всій Україні. Оплатити можна онлайн або при отриманні.";
            } else {
                reply = "Ви можете повернути товар належної якості протягом 14 днів, якщо збережено товарний вигляд та пакування.";
            }
            const botMsg = {
                sender: "bot",
                text: reply,
                time: getTime()
            };
            setMessages((prev) => [...prev, botMsg]);
        }, 1000);
    };

    const handleReset = () => {
        setMessages([
            {
                sender: "bot",
                text: "Привіт! Я — жабеня Фроггі. Допоможу вам із замовленнями, оплатою, доставкою, поверненням товару та іншими питаннями. Що вас цікавить?",
                time: "10:30"
            }
        ]);
        setShowOptions(true);
    };

    return (
        <div className="fixed bottom-6 right-6 z-[99999] font-sans">
            {/* ВІКНО ЧАТУ */}
            <div className={`absolute bottom-16 right-0 w-[380px] bg-white rounded-3xl shadow-2xl border border-gray-100 flex flex-col overflow-hidden transition-all duration-300 origin-bottom-right ${isOpen ? "opacity-100 pointer-events-auto translate-y-0 scale-100" : "opacity-0 pointer-events-none translate-y-5 scale-95"
                }`}>

                {/* Шапка чату */}
                <div className="bg-white border-b border-gray-100 px-4 py-3 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-full bg-[#e6f4ea] flex items-center justify-center overflow-hidden border border-gray-200 shrink-0">
                            <span className="text-base">🐸</span>
                        </div>
                        <div>
                            <div className="flex items-center gap-1.5">
                                <span className="font-bold text-[14px] text-gray-900 leading-tight">froggy<span className="text-[#42b44d]">place</span></span>
                            </div>
                            <div className="flex items-center gap-1.5 mt-0.5">
                                <span className="w-2 h-2 rounded-full bg-[#22c55e] inline-block"></span>
                                <span className="text-[11px] text-gray-400">Підтримка онлайн</span>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center gap-1 text-gray-400">
                        <button onClick={handleReset} title="Оновити" className="hover:text-gray-600 transition p-1.5 rounded-lg hover:bg-gray-50">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
                        </button>
                        <button onClick={() => setIsOpen(false)} title="Закрити" className="hover:text-gray-600 transition p-1.5 rounded-lg hover:bg-gray-50">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                        </button>
                    </div>
                </div>

                {/* Тіло повідомлень */}
                <div className="p-4 bg-white flex-1 overflow-y-auto max-h-[380px] min-h-[300px] flex flex-col gap-3">
                    {messages.map((msg, index) => (
                        <div key={index} className={`flex gap-2 max-w-[85%] ${msg.sender === 'user' ? 'self-end flex-row-reverse' : 'self-start'}`}>
                            {msg.sender === 'bot' && <div className="text-xl self-start shrink-0">🐸</div>}
                            <div className={`p-3 rounded-2xl text-sm leading-relaxed relative ${msg.sender === 'user'
                                    ? 'bg-[#8b5cf6] text-white rounded-br-none shadow-sm'
                                    : 'bg-slate-100 text-slate-800 rounded-bl-none'
                                }`}>
                                {msg.text}
                                <span className={`block text-[10px] text-right mt-1 ${msg.sender === 'user' ? 'text-purple-200' : 'text-slate-400'}`}>
                                    {msg.time}
                                </span>
                            </div>
                        </div>
                    ))}

                    {/* Швидкі опції */}
                    {showOptions && (
                        <div className="flex flex-col gap-2 pl-7 mt-1">
                            <button
                                onClick={() => handleQuickAction("Статус мого замовлення")}
                                className="bg-white border border-gray-100 hover:border-purple-200 hover:bg-purple-50/30 text-slate-800 py-3 px-4 rounded-full text-sm text-left font-medium transition-all duration-200 shadow-sm flex items-center gap-3"
                            >
                                <span className="text-base">🛍️</span> Статус мого замовлення
                            </button>
                            <button
                                onClick={() => handleQuickAction("Доставка та оплата")}
                                className="bg-white border border-gray-100 hover:border-purple-200 hover:bg-purple-50/30 text-slate-800 py-3 px-4 rounded-full text-sm text-left font-medium transition-all duration-200 shadow-sm flex items-center gap-3"
                            >
                                <span className="text-base">🚚</span> Доставка та оплата
                            </button>
                            <button
                                onClick={() => handleQuickAction("Повернення товару")}
                                className="bg-white border border-gray-100 hover:border-purple-200 hover:bg-purple-50/30 text-slate-800 py-3 px-4 rounded-full text-sm text-left font-medium transition-all duration-200 shadow-sm flex items-center gap-3"
                            >
                                <span className="text-base">🔄</span> Повернення товару
                            </button>
                        </div>
                    )}
                </div>

                {/* Інпут введення з персонажем-скріпкою та новою іконкою відправки */}
                <form onSubmit={handleSend} className="bg-white border-t border-gray-100 p-3 flex items-center gap-2">
                    <button type="button" className="text-gray-500 hover:text-gray-700 transition p-1 flex items-center justify-center" title="Прикріпити файл">
                        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M7 13.5V8.5a3.5 3.5 0 0 1 7 0v7a2 2 0 0 1-4 0v-6.5" />
                            <path d="M8 6.8c.4-.4 1.2-.4 1.6 0" />
                            <path d="M11.5 6.8c.4-.4 1.2-.4 1.6 0" />
                            <circle cx="8.8" cy="8" r="0.7" fill="#334155" />
                            <circle cx="12.3" cy="8" r="0.7" fill="#334155" />
                        </svg>
                    </button>

                    <div className="flex-1 border border-gray-200 rounded-full px-4 py-2 flex items-center bg-white focus-within:border-[#22c55e] transition">
                        <input
                            type="text"
                            placeholder="Напишіть ваше повідомлення..."
                            value={inputText}
                            onChange={(e) => setInputText(e.target.value)}
                            className="w-full text-[13px] outline-none text-gray-700 placeholder-gray-400 bg-transparent"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-10 h-10 bg-[#22c55e] hover:bg-[#16a34a] text-white rounded-full flex items-center justify-center transition shadow-sm shrink-0"
                        title="Надіслати"
                    >
                        {/* Оновлена іконка стрілки відправки (як на другому фото) */}
                        <svg className="w-4 h-4 translate-x-[1px]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M22 2L11 13" />
                            <path d="M22 2L15 22L11 13L2 9L22 2Z" />
                        </svg>
                    </button>
                </form>
            </div>

            {/* ПЛАВАЮЧА КНОПКА ПІДТРИМКИ (з іконкою "i" у бульбашці) */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-14 h-14 bg-[#22c55e] hover:bg-[#16a34a] text-white rounded-full shadow-lg flex items-center justify-center transition-transform hover:scale-105 active:scale-95 relative"
                title="Служба підтримки"
            >
                {isOpen ? (
                    <svg className="w-6 h-6 stroke-[2.5]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                ) : (
                    /* Іконка Info у бульбашці чату */
                    <svg className="w-7 h-7 fill-white" viewBox="0 0 24 24">
                        <path d="M12 2C6.48 2 2 6.48 2 12c0 1.92.54 3.71 1.48 5.23L2 22l4.9-1.39C8.36 21.43 10.14 22 12 22c5.52 0 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z" />
                    </svg>
                )}
            </button>
        </div>
    );
}