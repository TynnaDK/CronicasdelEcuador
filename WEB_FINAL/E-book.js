
const sidebarItems = document.querySelectorAll(".sidebar-item");

sidebarItems.forEach(item => {
  item.addEventListener("mousemove", (e) => {
    const rect = item.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    item.style.transform = `translate(${x * 0.08}px, ${y * 0.08}px)`;
  });

  item.addEventListener("mouseleave", () => {
    item.style.transform = "translate(0px, 0px)";
  });
});

const downloadBtn = document.querySelector(".download-btn");
const inputs = document.querySelectorAll(".form-card input");

downloadBtn.addEventListener("click", () => {
  const nombre = inputs[0].value.trim();
  const correo = inputs[1].value.trim();
  const institucion = inputs[2].value.trim();

  if (nombre === "") { alert("Ingresa tu nombre completo"); return; }
  if (correo === "") { alert("Ingresa tu correo electrónico"); return; }
  if (!correo.includes("@") || !correo.includes(".")) { alert("Ingresa un correo válido"); return; }
  if (institucion === "") { alert("Ingresa tu institución educativa"); return; }

  const link = document.createElement("a");
  link.href = "Ebook/ManuelaSaenz.pdf";
  link.download = "ManuelaSaenz.pdf";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
});
