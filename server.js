const express = require("express");
const app = express();
app.use(express.urlencoded({ extended: false }));

app.post("/twilio/webhook", (req, res) => {
  const text = (req.body.Body || "").trim().toLowerCase();
  let reply = "Hi! Type MENU";

  if (text === "menu") reply = "1) Hours\n2) Support\n3) Order status";
  else if (text === "1") reply = "We are open 9am-6pm IST";
  else if (text === "2") reply = "Describe your problem";
  else if (text === "3") reply = "Send your order ID";

  res.set("Content-Type", "text/xml");
  res.send(`<Response><Message>${reply}</Message></Response>`);
});

app.listen(10000, () => console.log("bot running on 10000"));
