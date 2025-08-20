document.addEventListener("DOMContentLoaded", function () {
  let bot = new RiveScript();
  const script = document.getElementById("atm-bot").textContent;
  bot.stream(script);
  bot.sortReplies();

  bot.setUservar("local-user", "balance", 0);


  bot.setSubroutine("depositMoney", async function (rs, args) {
  const user = "local-user";
  const amount = parseInt(args[0]);
  if (isNaN(amount) || amount <= 0) {
    return "Invalid deposit amount.";
  }

  let currentBalance = parseInt(await rs.getUservar(user, "balance")) || 0;
  const newBalance = currentBalance + amount;

  await rs.setUservar(user, "balance", newBalance);
  await rs.setUservar(user, "balance", newBalance.toString()); // ensure RiveScript sees it

  return `You have deposited $${amount}. Your new balance is $${newBalance}.`;
});

bot.setSubroutine("withdrawMoney", async function (rs, args) {
  const user = "local-user";
  const amount = parseInt(args[0]);
  if (isNaN(amount) || amount <= 0) {
    return "Invalid withdrawal amount.";
  }

  let currentBalance = parseInt(await rs.getUservar(user, "balance")) || 0;

  if (amount <= currentBalance) {
    const newBalance = currentBalance - amount;
    await rs.setUservar(user, "balance", newBalance);
    await rs.setUservar(user, "balance", newBalance.toString()); // for RiveScript <get>
    return `You have withdrawn $${amount}. Your new balance is $${newBalance}.`;
  } else {
    return `Insufficient funds. Your current balance is $${currentBalance}.`;
  }
});


  const inputField = document.getElementById("input");
  const messageBox = document.getElementById("messages");

  window.login = function () {
    const username = document.getElementById("username").value;
    const pin = document.getElementById("pin").value;

    if (username === "user" && pin === "1234") {
      document.getElementById("login-screen").style.display = "none";
      document.getElementById("chatbot-screen").style.display = "block";
    } else {
      alert("Invalid credentials. Try user / 1234");
    }
  };

  window.sendMessage = async function () {
    const input = inputField.value.trim();
    if (!input) return;

    messageBox.innerHTML += `<div class='user'>> ${input}</div>`;
    inputField.value = "";
    messageBox.scrollTop = messageBox.scrollHeight;

    const reply = await bot.reply("local-user", input);
    messageBox.innerHTML += `<div class='bot'>${reply}</div>`;
    messageBox.scrollTop = messageBox.scrollHeight;
  };

  inputField.addEventListener("keypress", function (e) {
    if (e.key === "Enter") sendMessage();
  });

});
