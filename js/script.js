document.addEventListener("DOMContentLoaded", () => {
  // Сохраняем последнюю посещённую страницу, чтобы можно было продолжить позже.
  const page = document.body.dataset.page;
  if (page) localStorage.setItem("yuliaGiftLastPage", page);

  // Карточки с мыслями и причинами раскрываются по нажатию.
  document.querySelectorAll(".note-card, .reason-card").forEach(card => {
    card.addEventListener("click", () => {
      card.classList.toggle("open");
      const small = card.querySelector("small");
      if (small) small.textContent = card.classList.contains("open") ? "Нажми, чтобы закрыть" : "Открыть мысль";
    });
  });

  // Открытие письма.
  const openLetter = document.getElementById("openLetter");
  const letterPaper = document.getElementById("letterPaper");
  if (openLetter && letterPaper) {
    openLetter.addEventListener("click", () => {
      letterPaper.hidden = !letterPaper.hidden;
      openLetter.setAttribute("aria-expanded", String(!letterPaper.hidden));
      openLetter.querySelector(".envelope-label").textContent = letterPaper.hidden ? "Открыть письмо" : "Письмо открыто";
      if (!letterPaper.hidden) letterPaper.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  }

  // Небольшие сообщения-сюрпризы. Их можно заменить на ваши личные фразы.
  const messages = [
    "Надеюсь, сегодня у тебя найдётся хотя бы одна причина улыбнуться.",
    "Ты важна для меня. Просто хотел, чтобы ты это помнила.",
    "Пусть у тебя всё получится, даже если путь окажется не самым простым.",
    "Сделай небольшой перерыв, солнышко. Ты заслуживаешь отдыха.",
    "Мне нравится, что в этом мире есть именно ты."
  ];
  const surpriseButton = document.getElementById("surpriseButton");
  const surpriseMessage = document.getElementById("surpriseMessage");
  if (surpriseButton && surpriseMessage) {
    surpriseButton.addEventListener("click", () => {
      const current = surpriseMessage.dataset.index;
      let next = Math.floor(Math.random() * messages.length);
      if (messages.length > 1 && String(next) === current) next = (next + 1) % messages.length;
      surpriseMessage.dataset.index = String(next);
      surpriseMessage.textContent = messages[next];
    });
  }
});
