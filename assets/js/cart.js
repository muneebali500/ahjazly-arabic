document.addEventListener("DOMContentLoaded", function () {
  // Convert Arabic numerals to Western numerals
  function arabicToWestern(str) {
    const arabicNumerals = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];
    const westernNumerals = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];

    for (let i = 0; i < arabicNumerals.length; i++) {
      str = str
        .toString()
        .replace(new RegExp(arabicNumerals[i], "g"), westernNumerals[i]);
    }
    return str;
  }

  // Convert Western numerals to Arabic numerals
  function westernToArabic(num) {
    const arabicNumerals = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];
    return num
      .toString()
      .split("")
      .map((digit) => arabicNumerals[parseInt(digit)] || digit)
      .join("");
  }

  // Format number with Arabic thousands separator
  function formatArabicNumber(num) {
    return num
      .toLocaleString("en-US")
      .split("")
      .map((char) => {
        if (char >= "0" && char <= "9") {
          return westernToArabic(char);
        }
        return char === "," ? "٬" : char;
      })
      .join("");
  }

  // Use event delegation for dynamic handling
  document.querySelector("tbody").addEventListener("click", function (e) {
    const target = e.target;

    // Handle plus button
    if (target.classList.contains("btn-plus")) {
      const row = target.closest("tr");
      const quantityDisplay = row.querySelector(".quantity-display");
      const totalCell = row.querySelector(".total-price");
      const priceCell = row.querySelector("[data-unit-price]");
      const unitPrice = parseInt(priceCell.dataset.unitPrice);

      let quantity = parseInt(arabicToWestern(quantityDisplay.textContent));
      quantity++;
      quantityDisplay.textContent = westernToArabic(quantity);

      const total = unitPrice * quantity;
      totalCell.textContent = `ر.س ${formatArabicNumber(total)}`;
    }

    // Handle minus button
    if (target.classList.contains("btn-minus")) {
      const row = target.closest("tr");
      const quantityDisplay = row.querySelector(".quantity-display");
      const totalCell = row.querySelector(".total-price");
      const priceCell = row.querySelector("[data-unit-price]");
      const unitPrice = parseInt(priceCell.dataset.unitPrice);

      let quantity = parseInt(arabicToWestern(quantityDisplay.textContent));
      if (quantity > 1) {
        quantity--;
        quantityDisplay.textContent = westernToArabic(quantity);

        const total = unitPrice * quantity;
        totalCell.textContent = `ر.س ${formatArabicNumber(total)}`;
      }
    }

    // Handle remove button
    if (target.classList.contains("btn-remove")) {
      const row = target.closest("tr");
      row.style.transition = "opacity 0.3s";
      row.style.opacity = "0";
      setTimeout(() => row.remove(), 300);
    }
  });
});
