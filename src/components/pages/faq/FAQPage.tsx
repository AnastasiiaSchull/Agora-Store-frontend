"use client";

import React, { useEffect, useState } from "react";
import "@/styles/faq.css";

interface FAQ {
    id: number;
    question: string;
    answer: string;
    faqCategoryId: number;
}

interface FAQCategory {
    id: number;
    name: string;
}

export default function FAQPage() {
    const [faqs, setFaqs] = useState<FAQ[]>([]);
    const [categories, setCategories] = useState<FAQCategory[]>([]);
    const [expandedFAQ, setExpandedFAQ] = useState<number | null>(null);

    useEffect(() => {
        const fetchData = async () => {
            const [faqRes, catRes] = await Promise.all([
                fetch("http://localhost:5193/api/faq/faqs"),
                fetch("http://localhost:5193/api/faq/categories")
            ]);
            const faqsData = await faqRes.json();
            const catsData = await catRes.json();
            setFaqs(faqsData);
            setCategories(catsData);
        };
        fetchData();
    }, []);

    const toggleFAQ = (id: number) => {
        setExpandedFAQ(prev => (prev === id ? null : id));
    };

    return (
        <div className="faq-page">
            <h1 className="faq-title">FAQ</h1>
            {faqs.map((faq) => (
                <div key={faq.id} className="faq-item">
                    <div className="faq-question" onClick={() => toggleFAQ(faq.id)}>
                        {faq.question}
                        <span className="faq-arrow">{expandedFAQ === faq.id ? "\u25B2" : "\u25BC"}</span>
                    </div>
                    {expandedFAQ === faq.id && <div className="faq-answer">{faq.answer}</div>}
                </div>
            ))}
            <div className="faq-contact-box">
                <div className="info-box">
                    <h3 className="faq-contact-title">Didn't find the question you were looking for?</h3>
                    <p style={{ marginTop: "10px" }}>If none of the suggested answers helped, send us your question and we will get back to you</p>
                </div>
                <div className="input-box">
                    <input type="text" placeholder="Your name" className="faq-input" style={{ marginBottom: "20px" }} />
                    <input type="text" placeholder="Your question" className="faq-input" />
                </div>
            </div>
            <h3 className="faq-pagination">1 OF 1</h3>
        </div>
    );
}
