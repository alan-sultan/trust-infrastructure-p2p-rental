const bookingSection = document.querySelector("#booking");
const bookingForm = document.querySelector("#booking-form");
const bookingItemName = document.querySelector("#booking-item-name");
const startDateInput = document.querySelector("#start-date");
const endDateInput = document.querySelector("#end-date");
const bookingMessage = document.querySelector("#booking-message");

let selectedItem = null;

const showBookingMessage = (text, isError) => {
  bookingMessage.textContent = text;
  bookingMessage.className = isError ? "message error" : "message success";
};

document.querySelectorAll("[data-item-id]").forEach((button) => {
  button.addEventListener("click", () => {
    selectedItem = {
      id: button.dataset.itemId,
      name: button.dataset.itemName
    };

    bookingItemName.textContent = selectedItem.name;
    bookingForm.reset();
    showBookingMessage("", false);
    bookingSection.hidden = false;
    document.querySelector("#booking-heading").focus();
  });
});

bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!selectedItem) {
    showBookingMessage("Choose an item with Request rental first.", true);
    return;
  }

  const startDate = startDateInput.value;
  const endDate = endDateInput.value;

  if (!startDate || !endDate) {
    showBookingMessage("Enter both a start date and an end date.", true);
    return;
  }

  if (endDate < startDate) {
    showBookingMessage("The end date cannot be before the start date.", true);
    return;
  }

  showBookingMessage(
    `Booking request sent for ${selectedItem.name} from ${startDate} to ${endDate}.`,
    false
  );
});
