import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import "./style.css";

import review1 from "../../assets/Reviews/review1.avif";
import review2 from "../../assets/Reviews/review2.avif";
import review3 from "../../assets/Reviews/review3.avif";
import review4 from "../../assets/Reviews/review4.avif";
import review5 from "../../assets/Reviews/review5.avif";
import review6 from "../../assets/Reviews/review6.avif";
import review7 from "../../assets/Reviews/review7.avif";
import review8 from "../../assets/Reviews/review8.avif";
import review9 from "../../assets/Reviews/review9.avif";
import review10 from "../../assets/Reviews/review10.avif";
import review11 from "../../assets/Reviews/review11.avif";
import review12 from "../../assets/Reviews/review12.avif";
import review13 from "../../assets/Reviews/review13.avif";
import review14 from "../../assets/Reviews/review14.avif";
import review15 from "../../assets/Reviews/review15.avif";
import review16 from "../../assets/Reviews/review16.avif";
import review17 from "../../assets/Reviews/review17.avif";
import review18 from "../../assets/Reviews/review18.avif";
import review19 from "../../assets/Reviews/review19.avif";

const reviews = [
    {
        id: "01",
        name: "X / TWITTER",
        title: "Exceptional Work and Attention to Detail",
        description: "Your testimonial description goes here...",
        image: review1,
    },
    {
        id: "02",
        name: "X / TWITTER",
        title: "Exceptional Worasdk and Attention to Detail",
        description: "Your testimonial description goes here...",
        image: review2,
    },
];

const getIndex = (index) => {
    if (index < 0) return reviews.length - 1;
    if (index >= reviews.length) return 0;
    return index;
};

const getDirection = (current, next) => {
    if (
        current === reviews.length - 1 &&
        next === 0
    ) {
        return 1;
    }

    if (
        current === 0 &&
        next === reviews.length - 1
    ) {
        return -1;
    }

    return next > current ? 1 : -1;
};

const slideVariants = {
    enter: (direction) => ({
        opacity: 0,
        x: direction > 0 ? 60 : -60,
        scale: 0.97,
    }),

    center: {
        opacity: 1,
        x: 0,
        scale: 1,
    },

    exit: (direction) => ({
        opacity: 0,
        x: direction > 0 ? -60 : 60,
        scale: 0.97,
    }),
};

function Reviews() {
    const [active, setActive] = useState(0);
    const [direction, setDirection] = useState(1);

    const nextReview = () => {
        const next = getIndex(active + 1);

        setDirection(getDirection(active, next));
        setActive(next);
    };

    const previousReview = () => {
        const previous = getIndex(active - 1);

        setDirection(getDirection(active, previous));
        setActive(previous);
    };

    useEffect(() => {
        const interval = setInterval(() => {
            setActive((current) => {
                const next = getIndex(current + 1);

                setDirection(getDirection(current, next));

                return next;
            });
        }, 5500);

        return () => clearInterval(interval);
    }, []);

    const currentReview = reviews[active];


    return (
        <section className="reviews-section" id="reviews">
            <div className="reviews-container">

                {/* HEADER */}
                <div className="reviews-header">
                    <div className="reviews-header-left">
                        <div className="reviews-eyebrow">
                            <span className="reviews-dot" />
                            08 — CLIENT REVIEWS
                        </div>

                        <h2>
                            WORDS THAT
                            <br />
                            <span>MATTER.</span>
                        </h2>
                    </div>

                    <div className="reviews-header-right">
                        <span className="reviews-index">
                            SELECTED FEEDBACK / 2026
                        </span>

                        <p>
                            A collection of experiences, conversations and
                            feedback from people who trusted us to bring
                            their ideas to life.
                        </p>
                    </div>
                </div>

                {/* TESTIMONIAL SHOWCASE */}
                <div className="reviews-showcase">

                    {/* LEFT CONTENT */}
                    <div className="reviews-content">

                        <div className="reviews-content-top">
                            <span className="reviews-content-label">
                                TESTIMONIAL
                            </span>

                            <span className="reviews-content-number">
                                {currentReview.id}
                            </span>
                        </div>

                        <div className="reviews-content-main">
                            <span className="reviews-quote-mark">“</span>

                            <h3>{currentReview.title}</h3>

                            <p>{currentReview.description}</p>
                        </div>

                        <div className="reviews-content-bottom">
                            <span>{currentReview.name}</span>

                            <div className="reviews-arrows">
                                <button
                                    className="reviews-arrow"
                                    onClick={previousReview}
                                    aria-label="Previous review"
                                >
                                    <ArrowLeft size={18} />
                                </button>

                                <button
                                    className="reviews-arrow"
                                    onClick={nextReview}
                                    aria-label="Next review"
                                >
                                    <ArrowRight size={18} />
                                </button>
                            </div>
                        </div>

                    </div>

                    {/* RIGHT IMAGE */}
                    <div className="reviews-image-area">

                        <div className="reviews-image-frame">
                            <AnimatePresence mode="wait" custom={direction}>
                                <motion.div
                                    key={currentReview.id}
                                    className="reviews-image-inner"
                                    custom={direction}
                                    variants={slideVariants}
                                    initial="enter"
                                    animate="center"
                                    exit="exit"
                                    transition={{
                                        duration: 0.5,
                                        ease: [0.22, 1, 0.36, 1],
                                    }}
                                >
                                    <img
                                        src={currentReview.image}
                                        alt={`Client testimonial ${currentReview.id}`}
                                    />
                                </motion.div>
                            </AnimatePresence>

                            <div className="reviews-image-overlay">
                                <span>CLIENT FEEDBACK</span>
                                <span>/{currentReview.id}</span>
                            </div>
                        </div>

                        <div className="reviews-image-decoration" />

                    </div>

                </div>

                {/* BOTTOM CONTROLS */}
                <div className="reviews-controls">

                    <div className="reviews-counter">
                        <span>{currentReview.id}</span>
                        <i>/</i>
                        <span>{String(reviews.length).padStart(2, "0")}</span>
                    </div>

                    <div className="reviews-progress">
                        <motion.div
                            className="reviews-progress-fill"
                            animate={{
                                width: `${((active + 1) / reviews.length) * 100}%`,
                            }}
                            transition={{ duration: 0.4 }}
                        />
                    </div>

                    <span className="reviews-navigation-label">
                        EXPLORE REVIEWS
                    </span>

                </div>

            </div>
        </section>
    );

}

export default Reviews;