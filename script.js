function openBooking() {
      document.getElementById("bookingModal").style.display = "flex";
    }

    function closeBooking() {
      document.getElementById("bookingModal").style.display = "none";
    }

    function submitBooking() {
      alert("Your table has been booked successfully!");
      closeBooking();
    }

    function viewMenu() {
      alert("Menu coming soon! 🍕🍔🍝");
    }