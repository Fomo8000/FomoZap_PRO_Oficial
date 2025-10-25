const $ = (id) => document.getElementById(id);
const priceMap = { "30": 49.99, "60": 89.99, "90": 129.99 };
const pixSection = $("pixSection");
const priceLabel = $("priceLabel");
const planSelect = $("plan");
const copyPixBtn = $("copyPix");
const pixKeyInput = $("pixKey");
const btnPaid = $("btnPaid");

function updatePrice() {
  const value = planSelect.value;
  priceLabel.textContent = "R$ " + priceMap[value].toFixed(2).replace(".", ",");
}
planSelect.addEventListener("change", updatePrice);

$("buyForm").addEventListener("submit", (e) => {
  e.preventDefault();
  pixSection.classList.remove("hidden");
  window.scrollTo({ top: pixSection.offsetTop - 50, behavior: "smooth" });
});

copyPixBtn.addEventListener("click", () => {
  navigator.clipboard.writeText(pixKeyInput.value);
  copyPixBtn.textContent = "✅ Copiado!";
  setTimeout(() => (copyPixBtn.textContent = "📋 Copiar chave"), 2000);
});

btnPaid.addEventListener("click", () => {
  const name = $("name").value;
  const phone = $("phone").value;
  const plan = planSelect.options[planSelect.selectedIndex].text;

  const msg = `Olá! Já realizei o pagamento do FomoZap Pro.\n\n👤 Nome: ${name}\n📱 WhatsApp: ${phone}\n💳 Plano: ${plan}\n\nSegue o comprovante!`;
  const link = `https://wa.me/5521991665351?text=${encodeURIComponent(msg)}`;
  window.open(link, "_blank");
});
