
function scrollToCars() {
  document.getElementById('carros').scrollIntoView({
    behavior: 'smooth'
  });

}

function showMessage() {

  alert('Mensagem enviada com sucesso!');

}

const hiddenElements = document.querySelectorAll('.hidden');

const observer = new IntersectionObserver((entries) => {

  entries.forEach((entry) => {

    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    }

  });

});

hiddenElements.forEach((el) => observer.observe(el));

const basePrice = 1000000;

const selects = document.querySelectorAll('select');
const totalPrice = document.getElementById('totalPrice');

function updatePrice() {

  let extra = 0;

  selects.forEach((select) => {
    extra += Number(select.value);
  });

  const finalPrice = basePrice + extra;

  totalPrice.innerHTML = `R$ ${finalPrice.toLocaleString('pt-BR')}`;
}

selects.forEach((select) => {
  select.addEventListener('change', updatePrice);
});