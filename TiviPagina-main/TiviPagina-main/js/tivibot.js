document.addEventListener("DOMContentLoaded", function () {
  const botButton = document.getElementById("chatbot-button");
  const botBox = document.getElementById("chatbot-box");
  const closeBot = document.getElementById("close-bot");
  const chatlog = document.getElementById("chatlog");
  const userInput = document.getElementById("user-msg");

  let greeted = false;

  botButton.onclick = () => {
    botBox.classList.remove("hidden");
    if (!greeted) {
      showVideoGreeting();
      greeted = true;
    }
  };

  closeBot.onclick = () => botBox.classList.add("hidden");

  // Mostrar saludo en video
  function showVideoGreeting() {
    const wrapper = document.createElement("div");
    wrapper.className = "bot-message";
    wrapper.innerHTML = `
      <video width="100%" autoplay muted playsinline onended="traceyFollowUp()">
        <source src="video/bienvenida.mp4" type="video/mp4">
        Tu navegador no soporta video HTML5.
      </video>
    `;
    chatlog.appendChild(wrapper);
    wrapper.scrollIntoView({ behavior: "smooth" });
  }

  // Mostrar mensaje luego del video
  window.traceyFollowUp = function () {
    showTyping(() => {
      appendMessage("¡Hola soy Tracey!, ¿Como puedo ayudarte hoy?", "bot");
      showBotOptions();
    });
  }

  function showTyping(callback) {
    const dots = document.createElement("div");
    dots.className = "bot-message typing";
    dots.innerHTML = `<span class="dot"></span><span class="dot"></span><span class="dot"></span>`;
    chatlog.appendChild(dots);
    dots.scrollIntoView({ behavior: "smooth" });
    setTimeout(() => {
      dots.remove();
      callback();
    }, 1000);
  }

  function appendMessage(text, type) {
    const div = document.createElement("div");
    div.className = type + "-message";
    div.innerText = text;
    chatlog.appendChild(div);
    div.scrollIntoView({ behavior: "smooth" });
  }

function showBotOptions() {
  const wrapper = document.createElement("div");
  wrapper.className = "buttons-wrapper"; //clase nueva para layout

  const options = [
    { text: "Consultar precios", key: "precios" },
    { text: "Soporte técnico", key: "soporte" },
    { text: "Información GPS", key: "gps" },
    { text: "Facturación", key: "facturacion" },
    { text: "Sistemas", key: "sistemas" },
    { text: "Apps Móviles", key: "apps" }
  ];

  options.forEach(opt => {
    const btn = document.createElement("button");
    btn.textContent = opt.text;
    btn.onclick = () => {
      appendMessage(opt.text, "user");
      showTyping(() => appendMessage(getBotReply(opt.key), "bot"));
      wrapper.remove();
    };
    wrapper.appendChild(btn);
  });

  chatlog.appendChild(wrapper);
  wrapper.scrollIntoView({ behavior: "smooth" });
}

  function getBotReply(type) {
    const responses = {
      precios: "Nuestros precios varían según el servicio. ¿Qué deseas cotizar?",
      soporte: "Claro, ¿con qué dispositivo necesitas ayuda?",
      gps: "Nuestros GPS permiten rastreo en tiempo real y reportes detallados.",
      facturacion: "Ofrecemos sistemas de facturación electrónica personalizados.",
      sistemas: "Te ayudamos a construir tu sistema en base a tus necesidades y requerimientos de tu negocio o empresa.",
      apps: "Contamos con 2 aplicaciones móviles, monitoreo GPS y Censo de ventas."
    };
    return responses[type] || "¿Podrías ser más específico?";
  }

  window.sendMessage = function () {
    const msg = userInput.value.trim();
    if (!msg) return;
    appendMessage(msg, "user");
    userInput.value = "";

    setTimeout(() => {
      const lower = msg.toLowerCase();
      if (lower.includes("hola")) showTyping(() => appendMessage("¡Hola! ¿Cómo estás?", "bot"));
      else if (lower.includes("gracias")) showTyping(() => appendMessage("¡Con gusto! 😊", "bot"));
      else if (lower.includes("adiós")) showTyping(() => appendMessage("¡Hasta luego! 👋", "bot"));
      else if (lower.includes("información") || lower.includes("servicios"))
        showTyping(() => appendMessage("Ofrecemos GPS, sistemas y desarrollo web. ¿Qué deseas conocer?", "bot"));
      else if (lower.includes("gps")) showTyping(() => appendMessage(getBotReply("gps"), "bot"));
      else if (lower.includes("precios")) showTyping(() => appendMessage(getBotReply("precios"), "bot"));
      else if (lower.includes("soporte")) showTyping(() => appendMessage(getBotReply("soporte"), "bot"));
      else if (lower.includes("factura")) showTyping(() => appendMessage(getBotReply("facturacion"), "bot"));
      else if (lower.includes("sistemas")) showTyping(() => appendMessage(getBotReply("sistemas"), "bot"));
      else if (lower.includes("apps")) showTyping(() => appendMessage(getBotReply("apps"), "bot"));
      else showTyping(() => appendMessage("Lo siento, ¿puedes repetirlo?", "bot"));
    }, 800);
  }

  userInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
      sendMessage();
    }
  });

  // Botón scroll al inicio del chat
  const scrollTopBtn = document.createElement("button");
  scrollTopBtn.innerText = "🔼";
  scrollTopBtn.style.position = "absolute";
  scrollTopBtn.style.right = "10px";
  scrollTopBtn.style.bottom = "50px";
  scrollTopBtn.style.background = "#092a55";
  scrollTopBtn.style.color = "white";
  scrollTopBtn.style.border = "none";
  scrollTopBtn.style.borderRadius = "50%";
  scrollTopBtn.style.width = "30px";
  scrollTopBtn.style.height = "30px";
  scrollTopBtn.style.cursor = "pointer";
  scrollTopBtn.style.zIndex = "1001";
  scrollTopBtn.style.display = "none";

  document.body.appendChild(scrollTopBtn);

  scrollTopBtn.onclick = () => {
    chatlog.scrollTo({ top: 0, behavior: "smooth" });
  };

  chatlog.addEventListener("scroll", () => {
    scrollTopBtn.style.display = chatlog.scrollTop > 150 ? "block" : "none";
  });
});
