document.addEventListener("DOMContentLoaded", () => {
  const headings = document.querySelectorAll(".hero-heading");
  if (!headings.length) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduceMotion || headings.length === 1) {
    headings.forEach((heading, i) => {
      heading.style.position = i === 0 ? "relative" : "absolute";
      heading.style.opacity = i === 0 ? "1" : "0";
      heading.style.visibility = i === 0 ? "visible" : "hidden";
      heading.style.transform = "none";
      if (i === 0) heading.classList.add("active");
      else heading.classList.remove("active");
    });
    return;
  }

  let current = 0;

  headings.forEach((heading) => {
    heading.style.transition = "opacity 0.8s ease, transform 0.8s ease";
    heading.style.position = "absolute";
    heading.style.opacity = "0";
    heading.style.visibility = "hidden";
    heading.style.transform = "translateY(24px)";
  });

  function showHeading(index) {
    const heading = headings[index];
    heading.classList.add("active");
    heading.style.visibility = "visible";
    heading.style.opacity = "1";
    heading.style.transform = "translateY(0)";
  }

  function hideHeading(index) {
    const heading = headings[index];
    heading.classList.remove("active");
    heading.style.opacity = "0";
    heading.style.transform = "translateY(-16px)";
    setTimeout(() => {
      heading.style.visibility = "hidden";
      heading.style.transform = "translateY(24px)";
    }, 800);
  }

  setTimeout(() => {
    showHeading(current);
    setInterval(() => {
      hideHeading(current);
      current = (current + 1) % headings.length;
      setTimeout(() => showHeading(current), 400);
    }, 4800);
  }, 200);
});
