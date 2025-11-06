document.addEventListener("DOMContentLoaded", function () {
  const cards = document.querySelectorAll(".card");

  function updateTotal() {
    let total = 0;
    cards.forEach(card => {
      const priceText = card.querySelector(".unit-price").textContent;
      const price = parseFloat(priceText.replace("$", "").trim());
      const quantity = parseInt(card.querySelector(".quantity").textContent);
      total += price * quantity;
    });
    document.querySelector(".total").textContent = `${total} $`;
  }

  cards.forEach(card => {
    const plusBtn = card.querySelector(".fa-plus-circle");
    const minusBtn = card.querySelector(".fa-minus-circle");
    const quantityDisplay = card.querySelector(".quantity");
    const deleteBtn = card.querySelector(".fa-trash-alt");
    const heartBtn = card.querySelector(".fa-heart");

    // Increase quantity
    plusBtn.addEventListener("click", () => {
      let qty = parseInt(quantityDisplay.textContent);
      quantityDisplay.textContent = qty + 1;
      updateTotal();
    });

    // Decrease quantity
    minusBtn.addEventListener("click", () => {
      let qty = parseInt(quantityDisplay.textContent);
      if (qty > 0) {
        quantityDisplay.textContent = qty - 1;
        updateTotal();
      }
    });

    // Delete item
    deleteBtn.addEventListener("click", () => {
      card.parentElement.remove(); // Remove the .card-body wrapper
      updateTotal();
    });

    // Like item
    heartBtn.addEventListener("click", () => {
      heartBtn.classList.toggle("liked");
      heartBtn.style.color = heartBtn.classList.contains("liked") ? "red" : "black";
    });
  });

  updateTotal();
});
