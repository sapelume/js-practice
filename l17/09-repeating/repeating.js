/* ── Sapelume · l17/09-repeating ─────────────────────────
   কাজ: রোজের কাজ
   কী করবে: উপরের Task class ঠিক আছে। তার উপর RepeatingTask বানাও: new
   RepeatingTask(title, everyDays); describe() return করে "<title>: প্রতি
   <everyDays> দিনে"।
   ধাপ:
     1. class RepeatingTask extends Task
     2. constructor-এর প্রথম লাইনে super(title);
     3. তারপর this.everyDays = everyDays;
     4. describe() method: template literal।
     5. npm run test:l17।
   কোথায় লিখবে: নিচের code থেকেই শুরু করো, README-র ধাপ মেনে বদলাও।
   যাচাই: js-practice folder থেকে terminal-এ  npm run test:l17
   পুরো নির্দেশ আর উদাহরণ: এই folder-এর README.md
── */
class Task {
  constructor(title) {
    this.title = title;
    this.done = false;
  }
}

// RepeatingTask এখানে
