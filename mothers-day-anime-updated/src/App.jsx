import React, { useState, useEffect } from "react";

export default function MothersDayApp() {

  const [showMessage, setShowMessage] = useState(false);
  const [activeGift, setActiveGift] = useState(null);
  const [noButtonPosition, setNoButtonPosition] = useState({
    top: "0px",
    left: "0px",
  });

  const notes = [
    {
      title: "🌸 पहला गिफ्ट",
      note:
        "माँ, आपकी मुस्कान मेरे हर बुरे दिन को अच्छा बना देती है। आपने हमेशा बिना कुछ माँगे मुझे सब कुछ दिया है। आप मेरी दुनिया की सबसे खूबसूरत ताकत हो। 💖",
    },
    {
      title: "🎀 दूसरा गिफ्ट",
      note:
        "जब भी मैं टूट जाता हूँ, आपकी बातें मुझे फिर से खड़ा कर देती हैं। आपकी दुआएँ मेरी सबसे बड़ी सुपरपावर हैं। 🌷",
    },
    {
      title: "✨ तीसरा गिफ्ट",
      note:
        "अगर जिंदगी एक कहानी है, तो उसमें सबसे प्यारा किरदार आप हो माँ। आपके बिना हर खुशी अधूरी है। 💕",
    },
  ];

  useEffect(() => {

    const interval = setInterval(() => {
      createPetal();
    }, 500);

    return () => clearInterval(interval);

  }, []);

  const createPetal = () => {

    const petal = document.createElement("div");

    petal.innerHTML = ["🌸", "💖", "✨", "🌷"][
      Math.floor(Math.random() * 4)
    ];

    petal.className =
      "fixed top-0 text-2xl pointer-events-none";

    petal.style.left = Math.random() * window.innerWidth + "px";
    petal.style.top = "-20px";

    document.body.appendChild(petal);

    let pos = -20;

    const fall = setInterval(() => {

      pos += 4;

      petal.style.top = pos + "px";

      if (pos > window.innerHeight) {
        clearInterval(fall);
        petal.remove();
      }

    }, 20);

  };

  const moveNoButton = () => {

    const randomX = Math.random() * 250 - 100;
    const randomY = Math.random() * 120 - 60;

    setNoButtonPosition({
      left: `${randomX}px`,
      top: `${randomY}px`,
    });

  };

  return (

    <div className="min-h-screen overflow-hidden bg-gradient-to-br from-pink-100 via-rose-50 to-purple-100 flex items-center justify-center p-5 relative">

      <audio autoPlay loop controls className="absolute top-4 right-4 z-50 rounded-xl">
        <source src="/music.mp3" type="audio/mp3" />
      </audio>

      <div className="w-full max-w-md bg-white/50 backdrop-blur-xl rounded-[35px] shadow-2xl border border-white/40 p-6 text-center relative z-10">

        <img
          src="/mom.jpeg"
          alt="mom"
          className="w-52 h-52 object-cover rounded-3xl mx-auto shadow-xl border-4 border-white"
        />

        <h1 className="text-4xl font-bold text-pink-500 mt-5">
          Happy Mother's Day 🌸
        </h1>

        <p className="text-gray-600 mt-4 leading-7">
          Thank you for every sacrifice,
          every prayer,
          every sleepless night,
          and every hug that healed me 💖
        </p>

        <div className="relative flex justify-center gap-4 mt-8 h-16 items-center">

          <button
            onClick={() => setShowMessage(true)}
            className="bg-gradient-to-r from-pink-400 to-rose-400 text-white px-7 py-3 rounded-full font-bold shadow-lg hover:scale-105 transition duration-300"
          >
            Love You Maa 💕
          </button>

          <button
            onMouseEnter={moveNoButton}
            style={{
              position: "relative",
              left: noButtonPosition.left,
              top: noButtonPosition.top,
            }}
            className="bg-white text-pink-500 px-6 py-3 rounded-full font-bold shadow-lg transition-all duration-300"
          >
            No 🙈
          </button>

        </div>

        {showMessage && (
          <div className="mt-6 animate-pulse">

            <div className="text-2xl font-bold text-pink-500">
              🌷 World's Best Mom 🌷
            </div>

            <p className="text-gray-600 mt-3 leading-7">
              Maa,
              you are the softest corner of my life
              and the strongest person I know ✨
            </p>

            <div className="grid grid-cols-3 gap-4 mt-8">

              {notes.map((gift, index) => (

                <button
                  key={index}
                  onClick={() => setActiveGift(gift)}
                  className="bg-white rounded-2xl p-4 shadow-lg hover:scale-105 transition duration-300 text-4xl"
                >
                  🎁
                </button>

              ))}

            </div>

          </div>
        )}

        {activeGift && (

          <div className="mt-6 bg-white rounded-3xl p-5 shadow-xl border border-pink-100 animate-bounce">

            <h2 className="text-2xl font-bold text-pink-500 mb-3">
              {activeGift.title}
            </h2>

            <p className="text-gray-700 leading-8">
              {activeGift.note}
            </p>

          </div>

        )}

      </div>

    </div>

  );
}
