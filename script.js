document.addEventListener("DOMContentLoaded", () => {

  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");

  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const opened = nav.classList.toggle("show");

      menuButton.setAttribute("aria-expanded", String(opened));
      menuButton.textContent = opened ? "✕" : "☰";
    });

    nav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        nav.classList.remove("show");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.textContent = "☰";
      });
    });
  }

  const year = document.getElementById("year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  const clock = document.getElementById("clock");

  function updateClock() {
    if (!clock) return;

    const now = new Date();

    const date = now.toLocaleDateString("id-ID", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "Asia/Jakarta"
    });

    const time = now.toLocaleTimeString("id-ID", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
      timeZone: "Asia/Jakarta"
    });

    clock.textContent = `${date} • ${time} WIB`;
  }

  updateClock();

  if (clock) {
    setInterval(updateClock, 1000);
  }

  const searchInput = document.getElementById("searchBook");
  const categoryFilter = document.getElementById("filterCategory");
  const bookCards = [...document.querySelectorAll(".book-card")];
  const resultInfo = document.getElementById("resultInfo");

  function filterBooks() {
    const search = (searchInput?.value || "").toLowerCase().trim();
    const category = categoryFilter?.value || "all";

    let count = 0;

    bookCards.forEach(card => {
      const title = (card.dataset.title || "").toLowerCase();

      const matchesText = title.includes(search);

      const matchesCategory =
        category === "all" ||
        card.dataset.category === category;

      const visible = matchesText && matchesCategory;

      card.hidden = !visible;

      if (visible) {
        count++;
      }
    });

    if (resultInfo) {
      resultInfo.textContent = `${count} koleksi ditemukan`;
    }
  }

  searchInput?.addEventListener("input", filterBooks);
  categoryFilter?.addEventListener("change", filterBooks);

  document.querySelectorAll(".borrow-btn").forEach(button => {
    button.addEventListener("click", () => {
      const bookInput = document.getElementById("borrowBook");
      const formSection = document.getElementById("form-peminjaman");

      if (bookInput) {
        bookInput.value = button.dataset.book || "";
      }

      formSection?.scrollIntoView({
        behavior: "smooth"
      });

      bookInput?.focus({
        preventScroll: true
      });
    });
  });

  const borrowForm = document.getElementById("borrowForm");
  const borrowMessage = document.getElementById("borrowMessage");

  borrowForm?.addEventListener("submit", event => {
    event.preventDefault();

    if (!borrowForm.checkValidity()) {
      borrowForm.reportValidity();
      return;
    }

    const name = document.getElementById("borrowName").value.trim();
    const title = document.getElementById("borrowBook").value.trim();

    if (borrowMessage) {
      borrowMessage.textContent =
        `Terima kasih, ${name}. Pengajuan simulasi untuk buku "${title}" berhasil ditampilkan. Data ini tidak dikirim ke perpustakaan.`;
    }

    borrowForm.reset();
  });

  const backToTop = document.getElementById("backToTop");

  if (backToTop) {
    window.addEventListener("scroll", () => {
      backToTop.classList.toggle("show", window.scrollY > 300);
    });

    backToTop.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    });
  }

});