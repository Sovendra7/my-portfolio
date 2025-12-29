// Contact form → open Gmail compose
document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const form = e.target;
  const name = form.name.value;
  const email = form.email.value;
  const subject = form.subject.value;
  const message = form.message.value;

  const gmailURL =
    `https://mail.google.com/mail/?view=cm&fs=1` +
    `&to=yaduvanshisovendra@gmail.com` +
    `&su=${encodeURIComponent(subject)}` +
    `&body=${encodeURIComponent(
      "From: " + name + "\nEmail: " + email + "\n\n" + message
    )}`;

  window.open(gmailURL, "_blank");
});
