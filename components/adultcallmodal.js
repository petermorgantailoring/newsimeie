import { r as t, j as e } from "../files/file.js";

const filesRoot = new URL("../files/", import.meta.url).href;
const videoPosters = [
    new URL("porn/pornstars/1280x720.17412861.jpg", filesRoot).href,
    new URL("porn/pornstars/15752.jpg", filesRoot).href,
    new URL("porn/pornstars/milf-handjob-phone-big-tits-cumshot.jpg", filesRoot).href,
];
const modalBackground = new URL("porn/back.png", filesRoot).href;

export function AgeModal({ isVisible, onDismiss }) {
    if (!isVisible) return null;
    const [videoStarted, setVideoStarted] = t.useState(false);
    const [posterIndex, setPosterIndex] = t.useState(0);
    const startVideo = () => setVideoStarted(true);
    const currentPoster = videoPosters[posterIndex];

    return e.jsx("div", {
        id: "adult-call-modal",
        style: {
            position: "fixed", inset: 0, zIndex: 999999999, display: "flex",
            alignItems: "center", justifyContent: "center", padding: "20px",
            background: `linear-gradient(rgba(0, 0, 0, 0.72), rgba(0, 0, 0, 0.82)), url('${modalBackground}') center / cover no-repeat`,
            backdropFilter: "blur(8px)",
            cursor: "default",
            fontFamily: "Arial, Helvetica, sans-serif",
        },
        children: e.jsxs("div", {
            style: {
                position: "relative", width: "540px", maxWidth: "100%", overflow: "hidden",
                background: "linear-gradient(160deg, #1d1714, #070707 65%)",
                border: "1px solid rgba(255,163,26,0.4)", borderRadius: "14px",
                boxShadow: "0 28px 90px rgba(0,0,0,0.9), 0 0 45px rgba(255,163,26,0.18)",
            },
            children: [
                e.jsx("style", { children: "@keyframes adultCallPulse{0%,100%{box-shadow:0 0 0 0 rgba(255,163,26,.45)}50%{box-shadow:0 0 0 14px rgba(255,163,26,0)}}@keyframes adultVideoMotion{0%,100%{transform:scale(1)}50%{transform:scale(1.025)}}@keyframes adultPlayGlow{0%,100%{box-shadow:0 8px 26px rgba(0,0,0,.45),0 0 0 0 rgba(255,163,26,.35)}50%{box-shadow:0 8px 26px rgba(0,0,0,.45),0 0 0 12px rgba(255,163,26,0)}}#adult-call-modal .adult-preview:hover img{transform:scale(1.04)}#adult-call-modal .adult-preview img{transition:transform .45s ease}#adult-call-modal .adult-thumb:hover{opacity:1!important;transform:translateY(-2px)}#adult-call-modal .adult-cta:hover{filter:brightness(1.08);transform:translateY(-1px)}#adult-call-modal .adult-cta:focus-visible,#adult-call-modal .adult-preview:focus-visible,#adult-call-modal .adult-thumb:focus-visible{outline:3px solid #fff;outline-offset:3px}" }),
                e.jsx("button", {
                    type: "button",
                    onClick: onDismiss,
                    style: {
                        position: "absolute", zIndex: 4, top: "10px", right: "10px",
                        width: "36px", height: "36px", padding: 0, border: "1px solid rgba(255,255,255,0.25)",
                        borderRadius: "50%", background: "rgba(0,0,0,0.58)", cursor: "pointer",
                    },
                    children: e.jsx("svg", { width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", stroke: "#fff", strokeWidth: "2", strokeLinecap: "round", "aria-hidden": "true", children: e.jsxs("g", { children: [e.jsx("path", { d: "M6 6l12 12" }), e.jsx("path", { d: "M18 6L6 18" })] }) }),
                }),
                e.jsxs("button", {
                    className: "adult-preview",
                    type: "button",
                    onClick: startVideo,
                    style: {
                        position: "relative", width: "100%", aspectRatio: "16 / 9", maxHeight: "min(58vh, 360px)",
                        display: "block", padding: 0, overflow: "hidden",
                        border: "0", background: "#000", cursor: "pointer",
                    },
                    children: [
                        e.jsx("img", {
                            src: currentPoster,
                            alt: "Vidéo premium",
                            loading: "eager",
                            fetchPriority: "high",
                            draggable: "false",
                            style: {
                                width: "100%", height: "100%", display: "block", objectFit: "cover",
                                objectPosition: "center",
                                filter: videoStarted ? "none" : "brightness(0.72)",
                                animation: videoStarted ? "adultVideoMotion 5s ease-in-out infinite" : "none",
                            },
                        }),
                        e.jsx("div", {
                            style: {
                                position: "absolute", top: "12px", left: "12px",
                                padding: "7px 10px", borderRadius: "4px",
                                color: "#111", background: "rgba(255,255,255,0.94)",
                                fontSize: "12px", fontWeight: 900, letterSpacing: "0.2px",
                                boxShadow: "0 4px 12px rgba(0,0,0,0.25)",
                            },
                            children: "VIDÉO PREMIUM GRATUITE",
                        }),
                        !videoStarted && e.jsx("span", {
                        style: {
                            position: "absolute", inset: "50% auto auto 50%",
                            transform: "translate(-50%, -50%)",
                            width: "82px", height: "82px", borderRadius: "50%",
                            display: "flex", alignItems: "center", justifyContent: "center",
                            color: "#201006",
                            background: "#ffa31a",
                            boxShadow: "0 12px 34px rgba(0,0,0,0.58)",
                            animation: "adultPlayGlow 2s infinite",
                        },
                            children: e.jsx("svg", { width: "38", height: "38", viewBox: "0 0 24 24", fill: "currentColor", children: e.jsx("path", { d: "M8 5v14l11-7z" }) }),
                        }),
                    ],
                }),
                e.jsx("div", {
                    style: {
                        display: "flex", gap: "6px", padding: "8px",
                        background: "#080808",
                    },
                    children: videoPosters.map((poster, index) =>
                        e.jsx("button", {
                            className: "adult-thumb",
                            key: poster,
                            type: "button",
                            onClick: () => setPosterIndex(index),
                            style: {
                                flex: 1, height: "76px", padding: 0, overflow: "hidden",
                                border: index === posterIndex ? "2px solid #ffa31a" : "2px solid rgba(255,255,255,0.12)",
                                borderRadius: "7px", background: "#111", cursor: "pointer",
                                opacity: index === posterIndex ? 1 : 0.68,
                                transition: "opacity .2s ease, transform .2s ease",
                            },
                            children: e.jsx("img", {
                                src: poster,
                                alt: "",
                                loading: "lazy",
                                draggable: "false",
                                style: { width: "100%", height: "100%", display: "block", objectFit: "cover" },
                            }),
                        })
                    ),
                }),
                e.jsx("button", {
                    className: "adult-cta",
                    type: "button",
                    onClick: startVideo,
                    style: {
                        width: "calc(100% - 32px)", minHeight: "54px", margin: "4px 16px 16px",
                        display: "flex", alignItems: "center", justifyContent: "center", gap: "10px",
                        border: "1px solid rgba(255,232,189,0.75)", borderRadius: "9px",
                        color: "#241205", background: "#ffa31a",
                        boxShadow: "0 8px 24px rgba(255,163,26,0.3)",
                        fontSize: "16px", fontWeight: 900, letterSpacing: "0.3px",
                        cursor: "pointer", transition: "filter .2s ease, transform .2s ease",
                    },
                    children: [
                        e.jsx("svg", { width: "20", height: "20", viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": "true", children: e.jsx("path", { d: "M8 5v14l11-7z" }) }),
                        videoStarted ? "RELAUNCH PREVIEW" : "LAUNCH FREE PREVIEW",
                    ],
                }),
            ],
        }),
    });
}
