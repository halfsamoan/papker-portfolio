const findings = Array.from(document.querySelectorAll(".finding"));
const status = document.querySelector("#review-status");

for (const finding of findings) {
  finding.addEventListener("click", (event) => {
    for (const item of findings) {
      const selected = item === finding;
      item.setAttribute("aria-pressed", String(selected));

      const excerpt = document.getElementById(item.dataset.target);
      excerpt.classList.toggle("is-active", selected);
    }

    const excerpt = document.getElementById(finding.dataset.target);
    if (event.detail && matchMedia("(max-width: 740px)").matches) {
      excerpt.scrollIntoView({ block: "nearest" });
    }
    status.textContent = `문서에서 ${excerpt.textContent} 부분이 강조되었습니다.`;
  });
}
