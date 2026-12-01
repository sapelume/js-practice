const status = "paid";
switch (status) {
  case "pending":
    console.log("অপেক্ষায়");
  case "paid":
    console.log("টাকা পেয়েছি");
  case "sent":
    console.log("পাঠানো হয়েছে");
    break;
  default:
    console.log("অজানা");
}
