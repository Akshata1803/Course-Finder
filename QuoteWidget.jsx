import { useState, useEffect } from 'react';

const QuoteWidget = () => {
    const [quote, setQuote] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('https://api.quotable.io/random?tags=technology,inspirational')
            .then((res) => res.json())
            .then((data) => {
                setQuote(data);
                setLoading(false);
            })
            .catch((err) => {
                console.error("Failed to fetch quote", err);
                setLoading(false);
            });
    }, []);

    return (
        <div className="max-w-xl mx-auto mt-8 text-center animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            {loading ? (
                <div className="flex flex-col items-center gap-2 animate-pulse">
                    <div className="h-4 bg-brand-muted/20 rounded-full w-3/4"></div>
                    <div className="h-3 bg-brand-muted/20 rounded-full w-1/4"></div>
                </div>
            ) : (
                <div className="group cursor-default">
                    <p className="text-lg font-medium text-brand-muted italic relative inline-block px-8">
                        <span className="text-brand-accent/40 absolute left-0 top-0 text-4xl leading-none font-serif">"</span>
                        {quote ? quote.content : "Innovation never sleeps. Build the future."}
                        <span className="text-brand-accent/40 absolute right-0 bottom-[-10px] text-4xl leading-none font-serif">"</span>
                    </p>
                    {quote && (
                        <div className="mt-2 text-sm text-brand-accent font-semibold tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-2 group-hover:translate-y-0">
                            — {quote.author}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default QuoteWidget;
