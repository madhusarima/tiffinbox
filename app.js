/* TiffinBox clickable design prototype.
   Everything here is sample data held in the browser. Nothing is sent anywhere. */
(function () {
  "use strict";

  // ---------- Text in English and Telugu ----------
  const T = {
    en: {
      deliveryDate: "Delivery date", tomorrow: "Tomorrow", morningSlot: "Morning delivery, 6:30–7:30 AM",
      payment: "Payment", upiSub: "Google Pay, PhonePe, Paytm", walletPay: "TiffinBox wallet", balance: "Balance", lowBalance: "Not enough balance",
      advanceOnly: "Advance orders are confirmed only after payment.", freeCancel: "Free cancellation until",
      cancelRule: "Cancel in time and choose: full refund to your TiffinBox wallet, or refund to UPI minus ₹10.",
      payConfirm: "Pay & confirm", prepTonight: "Seller starts preparing after 8 PM", cancelOrder: "Cancel order",
      cancelClosed: "Cancellation closed at 8 PM the day before. The seller has started preparing your order.",
      refundWallet: "Full refund to TiffinBox wallet", refundWalletSub: "Use it on your next order.",
      refundUpi: "Refund to UPI", refundUpiSub: "A ₹10 cancellation fee is deducted.", confirmCancel: "Confirm cancellation",
      keepOrder: "Keep my order", cancelled: "Order cancelled", orderAgain: "Order again", refunded: "Refunded",
      paidConfirmed: "Paid · order confirmed", useWallet: "Use on your next order", demoLate: "Demo: see it after 8 PM", demoEarly: "Demo: back to before 8 PM",
      tagline: "Your kitchen's morning partner",
      getStarted: "Get started", mobile: "Mobile number", sendOtp: "Send OTP", enterOtp: "Enter the 4-digit OTP",
      verify: "Verify & continue", referral: "Referral code (optional)", welcomeTitle: "Welcome offer", welcomeShort: "first ½ kg batter free", nextDelivery: "Next delivery · tomorrow", orderBy: "Order or cancel by 8 PM tonight",
      welcomeText: "Your first ½ kg batter is free. Valid once per mobile number.",
      fresh: "Fresh", orderNow: "Order now", item: "item", items: "items", seeAll: "See all items", add: "Add",
      available: "Available", preparing: "Ready by", soldout: "Sold out", left: "left",
      addOns: "Chutneys, podis & more", swipe: "Swipe",
      price: "PRICE", home: "Home", orders: "Orders", refer: "Refer", profile: "Profile",
      yourOrder: "Your order", delivery: "Delivery", deliverTogether: "Deliver everything together",
      deliverTogetherSub: "Rider comes when the chutney is ready", sendNow: "Send batter now",
      sendNowSub: "Chutney comes on the next delivery", repeat: "Repeat every 3 days",
      payUpi: "Pay with UPI", total: "Total", itemsTotal: "Items", welcomeDiscount: "Welcome offer",
      deliveryFee: "Delivery", refundNote: "Paid in advance. If an item is not ready today, you get an automatic refund.",
      orderPlaced: "Order placed", paid: "Paid by UPI", preparingStep: "Seller is preparing",
      onTheWay: "Out for delivery", delivered: "Delivered", notify: "Tell me on WhatsApp when ready",
      rateOrder: "Rate your order", taste: "Taste", freshness: "Freshness", deliveryR: "Delivery",
      submit: "Submit rating", referTitle: "Share TiffinBox", referText: "Your friend gets ₹20 off. You get ₹20 off after their first order is delivered.",
      share: "Share on WhatsApp", empty: "Your order is empty",
      // seller
      today: "Today", availability: "Availability", deliveries: "Deliveries", ratings: "Ratings",
      prepTitle: "Tomorrow's preparation", prepSub: "Grind tonight", ordersTomorrow: "orders for tomorrow",
      paidPre: "already paid", mode: "Status mode", live: "Live", routine: "Routine", off: "Off",
      modeLive: "Tap the status of each item during the morning.",
      modeRoutine: "Usual times are shown automatically every day.",
      modeOff: "Items show as available with the normal delivery time.",
      readyIn: "Ready in", markReady: "Mark ready", preparingBtn: "Preparing",
      lowAlert: "New 2-star rating: \"Batter too sour\" from Flat 304, Sai Residency. Call the customer?",
      weekAvg: "This week's average",
      newVisitorNote: "New visitors see the welcome offer here. Ratings appear after the first order."
    },
    te: {
      deliveryDate: "డెలివరీ తేదీ", tomorrow: "రేపు", morningSlot: "ఉదయం డెలివరీ, 6:30–7:30",
      payment: "చెల్లింపు", upiSub: "Google Pay, PhonePe, Paytm", walletPay: "టిఫిన్‌బాక్స్ వాలెట్", balance: "బ్యాలెన్స్", lowBalance: "బ్యాలెన్స్ సరిపోదు",
      advanceOnly: "ముందస్తు ఆర్డర్లు చెల్లింపు తర్వాతే నిర్ధారించబడతాయి.", freeCancel: "ఉచిత రద్దు గడువు",
      cancelRule: "గడువులోగా రద్దు చేస్తే: వాలెట్‌కు పూర్తి వాపసు, లేదా ₹10 తగ్గించి UPI కి వాపసు.",
      payConfirm: "చెల్లించి నిర్ధారించండి", prepTonight: "రాత్రి 8 తర్వాత విక్రేత తయారీ మొదలు", cancelOrder: "ఆర్డర్ రద్దు చేయండి",
      cancelClosed: "ముందు రోజు రాత్రి 8 కి రద్దు గడువు ముగిసింది. విక్రేత మీ ఆర్డర్ తయారీ మొదలుపెట్టారు.",
      refundWallet: "వాలెట్‌కు పూర్తి వాపసు", refundWalletSub: "మీ తర్వాతి ఆర్డర్‌కు వాడుకోండి.",
      refundUpi: "UPI కి వాపసు", refundUpiSub: "₹10 రద్దు రుసుము తగ్గించబడుతుంది.", confirmCancel: "రద్దును నిర్ధారించండి",
      keepOrder: "ఆర్డర్ ఉంచండి", cancelled: "ఆర్డర్ రద్దయింది", orderAgain: "మళ్ళీ ఆర్డర్ చేయండి", refunded: "వాపసు",
      paidConfirmed: "చెల్లించారు · ఆర్డర్ నిర్ధారించబడింది", useWallet: "తర్వాతి ఆర్డర్‌కు వాడుకోండి", demoLate: "డెమో: రాత్రి 8 తర్వాత చూడండి", demoEarly: "డెమో: రాత్రి 8 ముందుకు",
      tagline: "మీ వంటింటి ఉదయపు తోడు",
      getStarted: "ప్రారంభించండి", mobile: "మొబైల్ నంబర్", sendOtp: "OTP పంపండి", enterOtp: "4 అంకెల OTP ఇవ్వండి",
      verify: "నిర్ధారించి కొనసాగండి", referral: "రెఫరల్ కోడ్ (ఐచ్ఛికం)", welcomeTitle: "స్వాగత ఆఫర్", welcomeShort: "మొదటి ½ కేజీ పిండి ఉచితం", nextDelivery: "తర్వాతి డెలివరీ · రేపు", orderBy: "ఈ రాత్రి 8 లోపు ఆర్డర్ లేదా రద్దు",
      welcomeText: "మీ మొదటి ½ కేజీ పిండి ఉచితం. ఒక మొబైల్ నంబర్‌కు ఒక్కసారే.",
      fresh: "తాజా", orderNow: "ఆర్డర్ చేయండి", item: "వస్తువు", items: "వస్తువులు", seeAll: "అన్నీ చూడండి", add: "జోడించు",
      available: "అందుబాటులో ఉంది", preparing: "సిద్ధం అయ్యే సమయం", soldout: "అయిపోయింది", left: "మిగిలాయి",
      addOns: "చట్నీలు, పొడులు ఇంకా", swipe: "జరపండి",
      price: "ధర", home: "హోమ్", orders: "ఆర్డర్లు", refer: "రెఫర్", profile: "ప్రొఫైల్",
      yourOrder: "మీ ఆర్డర్", delivery: "డెలివరీ", deliverTogether: "అన్నీ కలిపి పంపండి",
      deliverTogetherSub: "చట్నీ సిద్ధమైనప్పుడు రైడర్ వస్తారు", sendNow: "పిండి ఇప్పుడే పంపండి",
      sendNowSub: "చట్నీ తర్వాతి డెలివరీలో వస్తుంది", repeat: "ప్రతి 3 రోజులకు మళ్ళీ",
      payUpi: "UPI తో చెల్లించండి", total: "మొత్తం", itemsTotal: "వస్తువులు", welcomeDiscount: "స్వాగత ఆఫర్",
      deliveryFee: "డెలివరీ", refundNote: "ముందే చెల్లింపు. ఈ రోజు సిద్ధం కాకపోతే డబ్బు ఆటోమేటిక్‌గా తిరిగి వస్తుంది.",
      orderPlaced: "ఆర్డర్ అయింది", paid: "UPI ద్వారా చెల్లించారు", preparingStep: "విక్రేత తయారు చేస్తున్నారు",
      onTheWay: "డెలివరీకి బయలుదేరింది", delivered: "అందింది", notify: "సిద్ధమైనప్పుడు వాట్సాప్‌లో చెప్పండి",
      rateOrder: "మీ ఆర్డర్‌కు రేటింగ్ ఇవ్వండి", taste: "రుచి", freshness: "తాజాదనం", deliveryR: "డెలివరీ",
      submit: "రేటింగ్ పంపండి", referTitle: "టిఫిన్‌బాక్స్ పంచుకోండి", referText: "మీ స్నేహితుడికి ₹20 తగ్గింపు. వారి మొదటి ఆర్డర్ అందాక మీకు ₹20 తగ్గింపు.",
      share: "వాట్సాప్‌లో పంపండి", empty: "మీ ఆర్డర్ ఖాళీగా ఉంది",
      today: "ఈ రోజు", availability: "లభ్యత", deliveries: "డెలివరీలు", ratings: "రేటింగ్‌లు",
      prepTitle: "రేపటి తయారీ", prepSub: "ఈ రాత్రి రుబ్బాల్సింది", ordersTomorrow: "రేపటి ఆర్డర్లు",
      paidPre: "ముందే చెల్లించారు", mode: "స్థితి విధానం", live: "లైవ్", routine: "రోజువారీ", off: "ఆఫ్",
      modeLive: "ఉదయం ప్రతి వస్తువు స్థితిని నొక్కండి.",
      modeRoutine: "రోజూ ఉండే సమయాలు ఆటోమేటిక్‌గా చూపిస్తాయి.",
      modeOff: "వస్తువులు సాధారణ డెలివరీ సమయంతో చూపిస్తాయి.",
      readyIn: "సిద్ధం అయ్యేది", markReady: "సిద్ధం", preparingBtn: "తయారవుతోంది",
      lowAlert: "కొత్త 2-స్టార్ రేటింగ్: \"పిండి చాలా పుల్లగా ఉంది\" — ఫ్లాట్ 304, సాయి రెసిడెన్సీ. కస్టమర్‌కు కాల్ చేయాలా?",
      weekAvg: "ఈ వారం సగటు",
      newVisitorNote: "కొత్తవారికి ఇక్కడ స్వాగత ఆఫర్ కనిపిస్తుంది. మొదటి ఆర్డర్ తర్వాత రేటింగ్‌లు కనిపిస్తాయి."
    }
  };

  // ---------- Sample menu ----------
  const ITEMS = [
    { id: "idli", kind: "tub", color: "#F5EEDC", en: ["Batter", "Idli Batter"], te: ["పిండి", "ఇడ్లీ పిండి"], price: 60, mrp: 70, unit: "1 kg",
      d: { en: "Rice, urad dal and fenugreek, stone-ground this morning.", te: "బియ్యం, మినప్పప్పు, మెంతులు. ఈ ఉదయం రుబ్బినది." }, status: "available" },
    { id: "coconut", kind: "bowl", color: "#F1ECDD", speck: "#4E8A3E", en: ["Chutney", "Coconut"], te: ["చట్నీ", "కొబ్బరి"], price: 40, unit: "200 g",
      d: { en: "Fresh coconut, green chilli, roasted chana dal, tempered with curry leaves.", te: "తాజా కొబ్బరి, పచ్చిమిర్చి, పుట్నాలపప్పు, కరివేపాకు పోపు." }, status: "preparing", ready: "7:00" },
    { id: "ginger", kind: "bowl", color: "#8A4B23", speck: "#C98B4A", en: ["Pachadi", "Ginger"], te: ["పచ్చడి", "అల్లం"], price: 50, unit: "200 g",
      d: { en: "Ginger, tamarind and jaggery. Keeps 1 to 2 weeks in the fridge.", te: "అల్లం, చింతపండు, బెల్లం. ఫ్రిజ్‌లో 1-2 వారాలు ఉంటుంది." }, status: "available", stock: 6 },
    { id: "karam", kind: "podi", color: "#B0482B", speck: "#E0A060", en: ["Podi", "Karam Podi"], te: ["పొడి", "కారం పొడి"], price: 60, unit: "150 g",
      d: { en: "Roasted dals, red chilli and garlic. Sprinkle with ghee on hot idlis.", te: "వేయించిన పప్పులు, ఎండుమిర్చి, వెల్లుల్లి. వేడి ఇడ్లీపై నెయ్యితో." }, status: "available" },
    { id: "tomato", kind: "bowl", color: "#B83A26", speck: "#E8785C", en: ["Pachadi", "Tomato"], te: ["పచ్చడి", "టమాటా"], price: 45, unit: "200 g",
      d: { en: "Country tomatoes, red chilli and tamarind, cooked in gingelly oil.", te: "నాటు టమాటా, ఎండుమిర్చి, చింతపండు, నువ్వుల నూనెలో." }, status: "available" },
    { id: "peanut", kind: "bowl", color: "#C79A5B", speck: "#8C5A2B", en: ["Chutney", "Peanut"], te: ["చట్నీ", "పల్లీ"], price: 40, unit: "200 g",
      d: { en: "Roasted peanuts, garlic and red chilli. Best within 2 to 3 days.", te: "వేయించిన పల్లీలు, వెల్లుల్లి, ఎండుమిర్చి. 2-3 రోజుల్లో తినండి." }, status: "soldout" },
    { id: "ulli", kind: "podi", color: "#C0602F", speck: "#F0B070", en: ["Podi", "Ulli Karam"], te: ["పొడి", "ఉల్లి కారం"], price: 55, unit: "150 g",
      d: { en: "Onion and red chilli, Andhra style. Great with dosa.", te: "ఉల్లి, ఎండుమిర్చి, ఆంధ్ర రుచి. దోశతో అద్భుతం." }, status: "available" },
    { id: "dosa", kind: "tub", color: "#EFE3C8", en: ["Batter", "Dosa Batter"], te: ["పిండి", "దోశ పిండి"], price: 60, unit: "1 kg",
      d: { en: "Thin, crisp dosas. Rice, urad dal and a little chana dal.", te: "పల్చని, కరకరలాడే దోశలు. బియ్యం, మినప్పప్పు." }, status: "available" },
    { id: "vada", kind: "tub", color: "#E9DDBF", en: ["Batter", "Vada Batter"], te: ["పిండి", "గారె పిండి"], price: 80, unit: "500 g",
      d: { en: "Thick urad dal batter for soft, crisp vadas.", te: "మెత్తని, కరకరలాడే గారెలకు చిక్కటి మినప పిండి." }, status: "available" }
  ];

  const state = {
    role: "customer", lang: "en", visitor: "new",
    screen: "splash", cart: {}, deliveryChoice: "together", repeat: true,
    sellerTab: "today", custTab: "home", mode: "live", ratings: { taste: 0, freshness: 0, delivery: 0 }, tags: {},
    drops: {}, dateIdx: 0, pay: "upi", wallet: 0, order: null, cancelChoice: "wallet", late: false
  };

  const $ = (s, el = document) => el.querySelector(s);
  const t = (k) => (T[state.lang][k] ?? T.en[k] ?? k);
  const nm = (it) => it[state.lang] || it.en;
  const byId = (id) => ITEMS.find((i) => i.id === id);

  // ---------- Simple illustrations (no photos yet) ----------
  function leaf(x, y, r, c = "#3F7D36") { return `<ellipse cx="${x}" cy="${y}" rx="9" ry="4" fill="${c}" transform="rotate(${r} ${x} ${y})"/>`; }
  function chilli(x, y, r) { return `<g transform="rotate(${r} ${x} ${y})"><rect x="${x - 12}" y="${y - 3}" width="24" height="6" rx="3" fill="#B3261E"/><rect x="${x + 10}" y="${y - 1.5}" width="6" height="3" rx="1.5" fill="#4E7D2E"/></g>`; }
  function dal(x, y) { return `<ellipse cx="${x}" cy="${y}" rx="3" ry="2.2" fill="#F3E9CF" stroke="#D9C9A0" stroke-width=".6"/>`; }
  function specks(cx, cy, r, color, n, seed) {
    let s = "", a = seed;
    for (let i = 0; i < n; i++) { a = (a * 9301 + 49297) % 233280; const ang = (a / 233280) * 6.283; a = (a * 9301 + 49297) % 233280; const d = Math.sqrt(a / 233280) * r;
      s += `<circle cx="${(cx + Math.cos(ang) * d).toFixed(1)}" cy="${(cy + Math.sin(ang) * d).toFixed(1)}" r="1.6" fill="${color}"/>`; }
    return s;
  }
  function art(it, big) {
    // Realistic jar pictures (design/render_jars.py) for every product
    if (!big) return `<img class="jar" src="img/items/${it.id}.webp" alt="" loading="lazy" width="600" height="600">`;
    const deco = big ? leaf(30, 40, -30) + leaf(44, 30, 20) + chilli(170, 170, 35) + chilli(30, 160, -50) + dal(160, 40) + dal(168, 48) + dal(152, 52) + leaf(176, 120, 70)
                     : leaf(26, 46, -30) + chilli(172, 150, 30) + dal(170, 46) + dal(162, 54);
    let core;
    if (it.kind === "tub") {
      core = `<rect x="45" y="45" width="110" height="110" rx="20" fill="#2A1C16"/><rect x="53" y="53" width="94" height="94" rx="14" fill="${it.color}"/>
              <path d="M62 90 q15 -10 30 0 t30 0 t20 0" stroke="#fff" stroke-width="3" fill="none" opacity=".7"/>
              <path d="M62 115 q15 -10 30 0 t30 0 t20 0" stroke="#D9C9A0" stroke-width="2" fill="none" opacity=".7"/>`;
    } else if (it.kind === "podi") {
      core = `<circle cx="100" cy="100" r="58" fill="#2A1C16"/><circle cx="100" cy="100" r="50" fill="${it.color}"/>${specks(100, 100, 46, it.speck, 70, it.id.length * 7)}
              <path d="M70 92 q30 -26 60 0" fill="#E9B44C" opacity=".85"/>`;
    } else {
      core = `<circle cx="100" cy="100" r="58" fill="#2A1C16"/><circle cx="100" cy="100" r="50" fill="${it.color}"/>${specks(100, 100, 44, it.speck, 34, it.id.length * 13)}
              <circle cx="88" cy="88" r="10" fill="#fff" opacity=".18"/>`;
    }
    return `<svg viewBox="0 0 200 200" aria-hidden="true">${deco}${core}</svg>`;
  }
  const logoSvg = (s = 18) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="8" width="18" height="12" rx="3" fill="#452517"/><rect x="5" y="4" width="14" height="5" rx="2" fill="#452517"/><circle cx="12" cy="14" r="2.5" fill="#DEA14B"/></svg>`;
  const icons = {
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l9-8 9 8v10a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/></svg>',
    orders: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h4"/></svg>',
    refer: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="8" width="18" height="13" rx="2"/><path d="M12 8v13M3 12h18M12 8c-2-4-6-4-6-1s6 1 6 1 6 2 6-1-4-3-6 1"/></svg>',
    profile: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/></svg>',
    cart: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#452517" stroke-width="2" stroke-linecap="round"><path d="M5 8h14l-1.5 11a2 2 0 0 1-2 2h-7a2 2 0 0 1-2-2z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
    today: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
    availability: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    deliveries: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="6" cy="17" r="3"/><circle cx="18" cy="17" r="3"/><path d="M9 17h6l-3-8H8M15 9h3l3 6"/></svg>',
    ratings: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z"/></svg>'
  };

  function statusTag(it) {
    if (it.status === "soldout") return `<span class="tag soldout">${t("soldout")}</span>`;
    if (it.status === "preparing") return `<span class="tag preparing">${t("preparing")} ${it.ready}</span>`;
    return `<span class="tag available">${t("available")}${it.stock ? ` · ${it.stock} ${t("left")}` : ""}</span>`;
  }
  const cartCount = () => Object.values(state.cart).reduce((a, b) => a + b, 0);
  let toastTimer;
  function toast(msg) { const el = $("#toast"); el.textContent = msg; el.classList.add("show"); clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove("show"), 2200); }


  // ---------- Advance orders: dates and the 8 PM cut-off ----------
  function dateOptions() {
    const now = new Date(), first = now.getHours() >= 20 ? 2 : 1; // after 8 PM, tomorrow is closed
    return [0, 1, 2, 3, 4, 5].map((i) => { const d = new Date(now); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + first + i); return d; });
  }
  const fmtDay = (d) => d.toLocaleDateString(state.lang === "te" ? "te-IN" : "en-IN", { weekday: "short", day: "numeric", month: "short" });
  function cutoffFor(d) { const c = new Date(d); c.setDate(c.getDate() - 1); c.setHours(20, 0, 0, 0); return c; }
  const fmtCutoff = (d) => `8:00 PM, ${fmtDay(cutoffFor(d))}`;
  const canCancel = (o) => !state.late && new Date() < cutoffFor(o.date);
  function cartTotal() {
    const ids = Object.keys(state.cart).filter((k) => state.cart[k] > 0);
    const sum = ids.reduce((a, id) => a + byId(id).price * state.cart[id], 0);
    const welcome = state.visitor === "new" && state.cart.idli ? 30 : 0;
    return { ids, sum, welcome, total: Math.max(0, sum - welcome + (ids.length ? 10 : 0)) };
  }


  // Shrink the home screen step by step until hero + add-ons carousel fit without scrolling
  function fitHome() {
    const sc = document.getElementById("home-screen"); if (!sc) return;
    for (let i = 1; i <= 5; i++) sc.classList.remove("fit-" + i);
    for (let i = 1; i <= 5 && sc.scrollHeight - sc.clientHeight > 1; i++) sc.classList.add("fit-" + i);
  }
  window.addEventListener("resize", () => requestAnimationFrame(fitHome));
  if (document.fonts) document.fonts.ready.then(fitHome);

  // ---------- Customer screens ----------
  function splash() {
    return `<div class="splash paper">
      <div class="logo">${logoSvg(56)}</div>
      <h1>TiffinBox</h1>
      <div class="tagline">${t("tagline")}</div>
      <div class="art"><img class="tray" src="img/batter-tray.webp" alt="Batter, chutney and podi jars" width="900" height="514"></div>
      <button class="btn dark block" data-go="login">${t("getStarted")}</button>
    </div>`;
  }
  function login() {
    return `<div class="screen paper"><div class="topbar"><button class="back" data-go="splash" aria-label="Back">←</button><div class="brand">${logoSvg(22)} TiffinBox</div><span></span></div>
      <div class="pad">
        <div class="info-card offer-card" style="margin-bottom:20px"><div class="gift">½</div><div><b>${t("welcomeTitle")}</b>${t("welcomeText")}</div></div>
        <label class="field"><span>${t("mobile")}</span><input inputmode="numeric" value="+91 98480 12345" aria-label="${t("mobile")}"></label>
        <label class="field"><span>${t("enterOtp")}</span><div class="otp"><input value="4" maxlength="1"><input value="7" maxlength="1"><input value="2" maxlength="1"><input value="9" maxlength="1"></div></label>
        <label class="field"><span>${t("referral")}</span><input value="LAKSHMI45" aria-label="${t("referral")}"></label>
        <button class="btn dark block" data-go="home">${t("verify")}</button>
        <p class="note">Sample screen: OTP and referral code are filled in for the demo.</p>
      </div></div>`;
  }
  function home() {
    const hero = ITEMS[0], n = nm(hero);
    const returning = state.visitor === "returning";
    const trust = returning
      ? `<div class="strip review"><span class="stars">★★★★★</span><b>4.6</b><span>124 ratings · “Soft idlis every morning”</span></div>`
      : `<div class="strip offer"><span class="gift">½</span><span><b>${t("welcomeTitle")}:</b> ${t("welcomeShort")}</span></div>`;
    const cards = ITEMS.slice(1).map((it, i) => {
      const nn = nm(it);
      return `<article class="card ${i === 0 ? "feature" : ""}">
        <div class="art">${art(it)}</div>
        <div class="mini-price"><div><small>${t("price")}</small>₹${it.price}</div></div>
        <div class="script">${nn[0]}</div><h3>${nn[1]}</h3>
        <p>${it.d[state.lang] || it.d.en}</p>
        <div class="foot">${statusTag(it)}<button class="add" data-add="${it.id}" ${it.status === "soldout" ? "disabled" : ""}>${t("add")}</button></div>
      </article>`;
    }).join("");
    return `<div class="screen paper" id="home-screen">
      <div class="topbar"><div><div class="brand"><span class="box">${logoSvg(18)}</span>TiffinBox</div><div class="seller-chip">Lakshmi Batters · Benz Circle</div></div>
        <button class="icon-btn" data-go="cart" aria-label="Cart">${icons.cart}${cartCount() ? `<span class="badge">${cartCount()}</span>` : ""}</button></div>
      <section class="hero">
        <div class="price-badge"><div><small>${t("price")}</small><strong>₹${hero.price}/-</strong><s>₹${hero.mrp}</s></div></div>
        <div class="hero-card">
          <picture class="hero-photo"><source srcset="img/batter-tray.webp" type="image/webp"><img src="img/batter-tray.jpg" alt="Batter, chutney and podi jars on a wooden tray" width="900" height="514"></picture>
          <div class="hero-row">
            <div class="hero-text"><div class="script">${t("fresh")}</div><div class="big">${n[1]}</div>
              <div class="hero-meta">${hero.unit} ${statusTag(hero)}</div></div>
            <button class="add hero-add" data-add="idli">${t("add")}${state.cart.idli ? ` · ${state.cart.idli}` : ""}</button>
          </div>
        </div>
        ${cartCount() ? orderBar() : trust}
      </section>
      <section class="wave-section" id="addons">
        <div class="shelf">
          <div class="section-head"><h2>${t("addOns")}</h2><span>${t("swipe")} →</span></div>
          <div class="carousel" id="carousel">${cards}</div>
          <div class="dots" id="dots">${ITEMS.slice(1).map((_, i) => `<i class="${i === 0 ? "on" : ""}"></i>`).join("")}</div>
        </div>
        <div class="morning">
          <span class="clock">${icons.availability}</span>
          <div class="grow"><b>${t("nextDelivery")}</b><span>${t("orderBy")}</span></div>
          <span class="slot">6:30–7:00<small>AM</small></span>
        </div>
      </section>
    </div>${custNav()}`;
  }
  function orderBar() {
    const n = cartCount(); if (!n) return "";
    const sum = Object.keys(state.cart).reduce((a, id) => a + byId(id).price * state.cart[id], 0);
    return `<button class="order-bar" data-go="cart"><span><b>${n}</b> ${n === 1 ? t("item") : t("items")} · ₹${sum}</span><span class="go">${t("orderNow")} →</span></button>`;
  }
  function cart() {
    const { ids, sum, welcome, total } = cartTotal();
    const hasPreparing = ids.some((id) => byId(id).status === "preparing");
    const dates = dateOptions(); const date = dates[state.dateIdx] || dates[0];
    const walletOk = state.wallet >= total && total > 0;
    if (state.pay === "wallet" && !walletOk) state.pay = "upi";
    const rows = ids.map((id) => { const it = byId(id), n = nm(it);
      return `<div class="row"><div class="thumb">${art(it)}</div><div class="grow"><h4>${n[1]}${it.kind === "bowl" ? " " + n[0] : ""}</h4><div class="sub">${it.unit} · ₹${it.price}</div><div style="margin-top:6px">${statusTag(it)}</div></div>
        <div class="qty"><button data-dec="${id}" aria-label="Less">−</button><span>${state.cart[id]}</span><button data-inc="${id}" aria-label="More">+</button></div></div>`; }).join("");
    const coconut = byId("coconut");
    const isTomorrow = (date - new Date(new Date().setHours(0, 0, 0, 0))) / 864e5 === 1;
    return `<div class="screen paper"><div class="topbar"><button class="back" data-go="home" aria-label="Back">←</button><div class="title">${t("yourOrder")}</div><span style="width:42px"></span></div>
      <div class="pad">
        ${ids.length ? `<div class="list">${rows}</div>` : `<p class="note" style="font-size:15px">${t("empty")}</p>`}
        <div class="h">${t("deliveryDate")}</div>
        <div class="date-row">${dates.map((d, i) => `<button class="date-chip ${i === state.dateIdx ? "on" : ""}" data-date="${i}"><small>${i === 0 && isTomorrow ? t("tomorrow") : d.toLocaleDateString(state.lang === "te" ? "te-IN" : "en-IN", { weekday: "short" })}</small><b>${d.getDate()}</b><small>${d.toLocaleDateString(state.lang === "te" ? "te-IN" : "en-IN", { month: "short" })}</small></button>`).join("")}</div>
        <p class="note" style="margin-top:8px">${t("morningSlot")}</p>
        ${hasPreparing ? `<div class="h">${t("delivery")}</div><div class="choice">
          <label class="${state.deliveryChoice === "together" ? "on" : ""}"><input type="radio" name="dc" value="together" ${state.deliveryChoice === "together" ? "checked" : ""}><span><b>${t("deliverTogether")} · ${coconut.ready}</b>${t("deliverTogetherSub")}</span></label>
          <label class="${state.deliveryChoice === "now" ? "on" : ""}"><input type="radio" name="dc" value="now" ${state.deliveryChoice === "now" ? "checked" : ""}><span><b>${t("sendNow")}</b>${t("sendNowSub")}</span></label></div>` : ""}
        <div class="h"></div>
        <div class="toggle"><span>${t("repeat")}</span><button class="switch ${state.repeat ? "on" : ""}" data-toggle-repeat aria-label="${t("repeat")}"></button></div>
        <div class="h">${t("payment")}</div>
        <div class="choice">
          <label class="${state.pay === "upi" ? "on" : ""}"><input type="radio" name="pay" value="upi" ${state.pay === "upi" ? "checked" : ""}><span><b>UPI</b>${t("upiSub")}</span></label>
          <label class="${state.pay === "wallet" ? "on" : ""} ${walletOk ? "" : "off"}"><input type="radio" name="pay" value="wallet" ${state.pay === "wallet" ? "checked" : ""} ${walletOk ? "" : "disabled"}><span><b>${t("walletPay")}</b>${t("balance")} ₹${state.wallet}${walletOk ? "" : ` · ${t("lowBalance")}`}</span></label>
        </div>
        <div class="h"></div>
        <div class="summary"><div><span>${t("itemsTotal")}</span><span>₹${sum}</span></div>
          ${welcome ? `<div style="color:var(--green)"><span>${t("welcomeDiscount")} (½ kg)</span><span>−₹${welcome}</span></div>` : ""}
          <div><span>${t("deliveryFee")}</span><span>₹10</span></div>
          <div class="total"><span>${t("total")}</span><span>₹${total}</span></div></div>
        <div class="policy">
          <b>${t("advanceOnly")}</b>
          <div class="deadline">${t("freeCancel")} <strong>${fmtCutoff(date)}</strong></div>
          <span>${t("cancelRule")}</span>
        </div>
        <p class="note">${t("refundNote")}</p>
        <div style="height:70px"></div>
      </div></div>
      <div class="sticky-cta"><button class="btn dark block" data-pay ${ids.length ? "" : "disabled"}>${t("payConfirm")} · ₹${total}</button></div>`;
  }
  function sampleOrder() {
    const d = dateOptions()[0];
    return { id: "TB-2041", date: d, total: 130, pay: "upi", status: "active", hasPreparing: true };
  }
  function placed() {
    const o = state.order || (state.order = sampleOrder());
    const coco = nm(byId("coconut"));
    if (o.status === "cancelled") {
      return `<div class="screen paper"><div class="topbar"><button class="back" data-go="home" aria-label="Back">←</button><div class="title">${t("cancelled")}</div><span style="width:42px"></span></div>
        <div class="pad">
          <div class="code-box cancelled-box" style="text-align:left"><div style="font-size:13px;font-weight:700">#${o.id} · Lakshmi Batters</div>
            <div style="font-size:22px;font-weight:900;margin-top:4px">${t("cancelled")}</div>
            <div style="font-size:14px;font-weight:600;margin-top:4px">${t("refunded")}: ₹${o.refund} → ${o.refundTo === "wallet" ? t("walletPay") : "UPI"}${o.refundTo === "upi" ? ` (₹${o.total} − ₹10)` : ""}</div></div>
          <div class="h"></div>
          ${o.refundTo === "wallet" ? `<div class="row"><div class="grow"><h4>${t("walletPay")}</h4><div class="sub">${t("useWallet")}</div></div><div class="wallet-amt">₹${state.wallet}</div></div><div class="h"></div>` : ""}
          <button class="btn dark block" data-order-again>${t("orderAgain")}</button>
        </div></div>${custNav()}`;
    }
    const open = canCancel(o);
    return `<div class="screen paper"><div class="topbar"><button class="back" data-go="home" aria-label="Back">←</button><div class="title">${t("orderPlaced")}</div><span style="width:42px"></span></div>
      <div class="pad">
        <div class="code-box" style="text-align:left"><div style="font-size:13px;font-weight:700">#${o.id} · Lakshmi Batters · ₹${o.total}</div>
          <div style="font-size:24px;font-weight:900;margin-top:4px">${fmtDay(o.date)} · ${o.hasPreparing && state.deliveryChoice === "together" ? "7:10" : "6:40"} AM</div>
          <div style="font-size:13px;font-weight:600">Flat 304, Sai Residency, Benz Circle</div></div>
        <div class="h"></div>
        <ol class="steps">
          <li class="done"><b>${t("paidConfirmed")}</b>${o.pay === "wallet" ? t("walletPay") : "UPI"}</li>
          <li class="${open ? "" : "now"}"><b>${t("preparingStep")}</b>${t("prepTonight")}${o.hasPreparing ? ` · ${coco[1]} ${coco[0]} ${t("preparing")} 7:00` : ""}</li>
          <li><b>${t("onTheWay")}</b></li>
          <li><b>${t("delivered")}</b></li>
        </ol>
        ${open
          ? `<div class="policy"><div class="deadline">${t("freeCancel")} <strong>${fmtCutoff(o.date)}</strong></div><span>${t("cancelRule")}</span></div>
             <button class="btn danger block" data-go="cancel">${t("cancelOrder")}</button>`
          : `<div class="policy closed"><span>${t("cancelClosed")}</span></div>`}
        <div style="height:10px"></div>
        ${o.hasPreparing ? `<button class="btn outline block" data-toast="WhatsApp alert set">${t("notify")}</button><div style="height:10px"></div>` : ""}
        <button class="btn block" data-go="rate">${t("rateOrder")} (demo)</button>
        <button class="demo-link" data-toggle-late>${state.late ? t("demoEarly") : t("demoLate")}</button>
      </div></div>${custNav()}`;
  }
  function cancelScreen() {
    const o = state.order;
    const opt = (v, title, sub, amt) => `<label class="${state.cancelChoice === v ? "on" : ""}"><input type="radio" name="cc" value="${v}" ${state.cancelChoice === v ? "checked" : ""}><span class="grow"><b>${title}</b>${sub}</span><span class="refund-amt">₹${amt}</span></label>`;
    return `<div class="screen paper"><div class="topbar"><button class="back" data-go="placed" aria-label="Back">←</button><div class="title">${t("cancelOrder")}</div><span style="width:42px"></span></div>
      <div class="pad">
        <div class="row"><div class="grow"><h4>#${o.id} · ₹${o.total}</h4><div class="sub">${fmtDay(o.date)} · ${t("freeCancel")} ${fmtCutoff(o.date)}</div></div></div>
        <div class="h"></div>
        <div class="choice refund">
          ${opt("wallet", t("refundWallet"), t("refundWalletSub"), o.total)}
          ${opt("upi", t("refundUpi"), t("refundUpiSub"), Math.max(0, o.total - 10))}
        </div>
        <div class="h"></div>
        <button class="btn danger-solid block" data-confirm-cancel>${t("confirmCancel")}</button>
        <div style="height:10px"></div>
        <button class="btn outline block" data-go="placed">${t("keepOrder")}</button>
      </div></div>`;
  }
  function rate() {
    const r = (k, label) => `<div class="rate"><span>${label}</span><span class="starset">${[1, 2, 3, 4, 5].map((n) => `<button data-star="${k}:${n}" class="${state.ratings[k] >= n ? "on" : ""}" aria-label="${n}">★</button>`).join("")}</span></div>`;
    const tags = ["Very tasty", "Soft idlis", "Too sour", "Leaked", "Late", "Polite rider"];
    return `<div class="screen paper"><div class="topbar"><button class="back" data-go="placed" aria-label="Back">←</button><div class="title">${t("rateOrder")}</div><span style="width:42px"></span></div>
      <div class="pad">
        ${r("taste", t("taste") + " · " + nm(ITEMS[0])[1])}
        ${r("chutney", t("taste") + " · " + nm(byId("coconut"))[1] + " " + nm(byId("coconut"))[0])}
        ${r("freshness", t("freshness"))}
        ${r("delivery", t("deliveryR"))}
        <div class="h"></div>
        <div class="chips">${tags.map((x) => `<button class="chip ${state.tags[x] ? "on" : ""}" data-tag="${x}">${x}</button>`).join("")}</div>
        <div class="h"></div>
        <button class="btn dark block" data-submit-rating>${t("submit")}</button>
        <p class="note">Only customers with a delivered order can rate. Low ratings alert the seller at once.</p>
      </div></div>`;
  }
  function referScreen() {
    return `<div class="screen paper"><div class="topbar"><div class="title">${t("referTitle")}</div><span></span></div>
      <div class="pad">
        <div class="code-box"><div style="font-weight:700">Your code</div><div class="code">LAKSHMI45</div><div style="font-size:14px;line-height:1.45">${t("referText")}</div></div>
        <div class="h"></div>
        <button class="btn dark block" data-toast="Opens WhatsApp with your link">${t("share")}</button>
        <div class="h">Rewards</div>
        <div class="row"><div class="grow"><h4>Ravi K.</h4><div class="sub">First order delivered · ₹20 earned</div></div><span class="tag available">Done</span></div>
        <div style="height:10px"></div>
        <div class="row"><div class="grow"><h4>Padma S.</h4><div class="sub">Signed up · waiting for first order</div></div><span class="tag preparing">Pending</span></div>
        <p class="note">Your code is linked to your mobile number but never shows it.</p>
      </div></div>${custNav()}`;
  }
  function custNav() {
    const b = (id, go) => `<button class="${state.custTab === id ? "on" : ""}" data-tab="${id}" data-go="${go}">${icons[id]}${t(id)}</button>`;
    return `<nav class="nav">${b("home", "home")}${b("orders", "placed")}${b("refer", "refer")}${b("profile", "profile")}</nav>`;
  }
  function profile() {
    return `<div class="screen paper"><div class="topbar"><div class="title">${t("profile")}</div><span></span></div>
      <div class="pad">
        <div class="row"><div class="grow"><h4>Sridevi</h4><div class="sub">+91 98480 •••45 · Flat 304, Sai Residency</div></div></div>
        <div class="h"></div>
        <div class="row"><div class="grow"><h4>${t("walletPay")}</h4><div class="sub">${t("useWallet")}</div></div><div class="wallet-amt">₹${state.wallet}</div></div>
        <div class="h"></div>
        <div class="toggle"><span>${t("repeat")} · ${nm(ITEMS[0])[1]}</span><button class="switch ${state.repeat ? "on" : ""}" data-toggle-repeat aria-label="${t("repeat")}"></button></div>
        <div style="height:10px"></div>
        <div class="toggle"><span>Language</span><span>${state.lang === "en" ? "English" : "తెలుగు"}</span></div>
      </div></div>${custNav()}`;
  }

  // ---------- Seller screens ----------
  function sellerNav() {
    const b = (id) => `<button class="${state.sellerTab === id ? "on" : ""}" data-stab="${id}">${icons[id]}${t(id)}</button>`;
    return `<nav class="nav">${b("today")}${b("availability")}${b("deliveries")}${b("ratings")}</nav>`;
  }
  function sellerHead(title) {
    return `<div class="topbar"><div><div class="brand"><span class="box">${logoSvg(18)}</span>${title}</div><div class="seller-chip">Lakshmi Batters · Seller app</div></div></div>`;
  }
  function sellerToday() {
    const prep = [["idli", "42 kg", 31], ["dosa", "18 kg", 12], ["vada", "6 kg", 4], ["coconut", "22 × 200 g", 12], ["ginger", "9 × 200 g", 9], ["karam", "7 × 150 g", 7]];
    return `<div class="screen paper seller">${sellerHead(t("today"))}
      <div class="pad">
        <div class="stat-grid">
          <div class="stat feature"><div class="l">${t("prepTitle")} · ${t("prepSub")}</div><div class="n">66 kg</div><div class="l" style="color:var(--brown)">batter in total · 58 ${t("ordersTomorrow")}</div></div>
          <div class="stat"><div class="n">₹6,840</div><div class="l">Paid by UPI today</div></div>
          <div class="stat"><div class="n">₹420</div><div class="l">Owed (3 customers)</div></div>
        </div>
        <div class="h">${t("prepTitle")}</div>
        ${prep.map(([id, amt, paid]) => { const it = byId(id), n = nm(it); return `<div class="prep-row"><div>${n[1]}${it.kind === "bowl" ? " " + n[0] : ""}<div class="paid">${paid} ${t("paidPre")}</div></div><div class="amt">${amt}</div></div>`; }).join("")}
        <button class="btn outline block" style="margin-top:8px" data-toast="Sent to your WhatsApp as a list">Send this list to WhatsApp</button>
      </div></div>${sellerNav()}`;
  }
  function sellerAvail() {
    const modeText = { live: t("modeLive"), routine: t("modeRoutine"), off: t("modeOff") }[state.mode];
    const rows = ITEMS.map((it) => { const n = nm(it);
      const btn = (s, label) => `<button class="${it.status === s ? "on " + s : ""}" data-set="${it.id}:${s}" ${state.mode !== "live" ? "disabled" : ""}>${label}</button>`;
      return `<div class="avail-item"><div class="top"><div class="thumb">${art(it)}</div><h4>${n[1]}${it.kind === "bowl" ? " " + n[0] : ""}</h4>${statusTag(it)}</div>
        <div class="status-btns">${btn("available", t("available"))}${btn("preparing", t("preparingBtn"))}${btn("soldout", t("soldout"))}</div>
        ${it.status === "preparing" && state.mode === "live" ? `<div class="time-chips">${t("readyIn")}: ${[15, 30, 45].map((m) => `<button data-plus="${it.id}:${m}">+${m} min</button>`).join("")}<button data-set="${it.id}:available">${t("markReady")} ✓</button></div>` : ""}
      </div>`; }).join("");
    return `<div class="screen paper seller">${sellerHead(t("availability"))}
      <div class="pad">
        <div class="h" style="margin-top:0">${t("mode")}</div>
        <div class="mode-seg">${["live", "routine", "off"].map((m) => `<button class="${state.mode === m ? "on" : ""}" data-mode="${m}">${t(m)}</button>`).join("")}</div>
        <p class="note">${modeText}</p>
        ${state.mode === "routine" ? `<div class="prep-row">${nm(byId("coconut"))[1]} ${nm(byId("coconut"))[0]}<span class="amt">6:30 daily</span></div><div class="prep-row">${nm(byId("peanut"))[1]} ${nm(byId("peanut"))[0]}<span class="amt">7:00 daily</span></div>` : ""}
        ${state.mode === "off" ? "" : rows}
        <p class="note">Switch to the customer view after changing a status: the cards update at once.</p>
      </div></div>${sellerNav()}`;
  }
  function sellerDeliveries() {
    const areas = [
      ["Sai Residency, Benz Circle", [["304", "Sridevi", "1 kg idli, coconut chutney · deliver 7:00"], ["508", "Ravi K.", "1 kg dosa, karam podi"], ["112", "Anitha", "½ kg idli · welcome offer"]]],
      ["Green Meadows, Patamata", [["A-21", "Kiran", "1 kg idli, ginger pachadi"], ["C-07", "Usha", "500 g vada batter"]]],
      ["Labbipet main road", [["14-2-33", "Prasad", "1 kg dosa · cash ₹70 due"]]]
    ];
    let n = 0;
    return `<div class="screen paper seller">${sellerHead(t("deliveries"))}
      <div class="pad">
        <div class="row" style="margin-bottom:14px"><div class="grow"><h4>Rider: Suresh</h4><div class="sub">6:15 to 7:30 AM · 6 drops in 3 areas</div></div><button class="btn" style="min-height:42px;padding:8px 14px" data-toast="Route sent to Suresh">Send route</button></div>
        ${areas.map(([a, drops]) => `<div class="area"><h4><span>${a}</span><span>${drops.length}</span></h4>${drops.map(([flat, who, what]) => { n++; const k = a + flat; return `<div class="drop"><span class="num">${n}</span><div class="grow"><b>${flat} · ${who}</b><br>${what}</div><button class="tick ${state.drops[k] ? "on" : ""}" data-drop="${k}" aria-label="Delivered"></button></div>`; }).join("")}</div>`).join("")}
      </div></div>${sellerNav()}`;
  }
  function sellerRatings() {
    const rows = [["Idli Batter", 4.7], ["Coconut Chutney", 4.8], ["Ginger Pachadi", 4.5], ["Karam Podi", 4.3], ["Freshness", 4.4], ["Delivery · Suresh", 4.6]];
    return `<div class="screen paper seller">${sellerHead(t("ratings"))}
      <div class="pad">
        <div class="alert">${t("lowAlert")}<div style="margin-top:8px"><button class="btn dark" style="min-height:40px;padding:8px 14px" data-toast="Calling customer…">Call</button></div></div>
        <div class="stat-grid"><div class="stat feature"><div class="l">${t("weekAvg")}</div><div class="n">4.6 ★</div><div class="l" style="color:var(--brown)">124 ratings · visible to customers after their first order</div></div></div>
        <div class="h"></div>
        ${rows.map(([k, v]) => `<div class="stat" style="margin-bottom:10px"><div style="display:flex;justify-content:space-between;font-weight:800"><span>${k}</span><span>${v}</span></div><div class="bar"><i style="width:${(v / 5) * 100}%"></i></div></div>`).join("")}
      </div></div>${sellerNav()}`;
  }

  // ---------- Render ----------
  let carouselTimer;
  function render() {
    document.body.classList.toggle("lang-te", state.lang === "te");
    document.documentElement.lang = state.lang;
    const app = $("#app");
    let html;
    if (state.role === "seller") {
      html = { today: sellerToday, availability: sellerAvail, deliveries: sellerDeliveries, ratings: sellerRatings }[state.sellerTab]();
    } else {
      html = { splash, login, home, cart, placed, cancel: cancelScreen, rate, refer: referScreen, profile }[state.screen]();
    }
    app.innerHTML = html;
    $("#toast").classList.remove("show");
    document.querySelectorAll("#seg-visitor").forEach((el) => (el.style.display = state.role === "customer" ? "" : "none"));
    setupCarousel(); fitHome();
  }
  function setupCarousel() {
    clearInterval(carouselTimer);
    const c = $("#carousel"); if (!c) return;
    const dots = [...document.querySelectorAll("#dots i")];
    let paused = false;
    const step = () => (c.firstElementChild ? c.firstElementChild.offsetWidth + 14 : 214);
    const update = () => { const i = Math.round(c.scrollLeft / step()); dots.forEach((d, j) => d.classList.toggle("on", j === i)); };
    c.addEventListener("scroll", update, { passive: true });
    ["pointerdown", "touchstart"].forEach((e) => c.addEventListener(e, () => { paused = true; setTimeout(() => (paused = false), 6000); }, { passive: true }));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    carouselTimer = setInterval(() => {
      if (paused || !document.body.contains(c)) return;
      const atEnd = c.scrollLeft + c.clientWidth >= c.scrollWidth - 4;
      c.scrollTo({ left: atEnd ? 0 : c.scrollLeft + step(), behavior: "smooth" });
    }, 3000);
  }

  // ---------- Events ----------
  document.addEventListener("click", (e) => {
    const el = e.target.closest("button, [data-go], label");
    if (!el) return;
    const d = el.dataset;
    if (d.role) { state.role = d.role; mark("#seg-role", el); render(); return; }
    if (d.lang) { state.lang = d.lang; mark("#seg-lang", el); render(); return; }
    if (d.visitor) { state.visitor = d.visitor; if (d.visitor === "returning" && !state.wallet) state.wallet = 200; mark("#seg-visitor", el); if (state.screen === "splash" || state.screen === "login") state.screen = "home"; render(); return; }
    if (d.add) {
      const it = byId(d.add);
      state.cart[d.add] = (state.cart[d.add] || 0) + 1;
      if (d.then) { state.screen = d.then; render(); return; }
      render();
      toast(it.status === "preparing" ? `${nm(it)[1]} ${nm(it)[0]}: ${t("preparing")} ${it.ready}` : `${nm(it)[1]} ✓`);
      return;
    }
    if (d.inc) { state.cart[d.inc]++; render(); return; }
    if (d.dec) { state.cart[d.dec] = Math.max(0, state.cart[d.dec] - 1); render(); return; }
    if (d.scroll) { const target = document.getElementById(d.scroll); if (target) target.scrollIntoView({ behavior: "smooth" }); return; }
    if (d.toggleRepeat !== undefined) { state.repeat = !state.repeat; render(); return; }
    if (d.star) { const [k, n] = d.star.split(":"); state.ratings[k] = +n; render(); return; }
    if (d.tag) { state.tags[d.tag] = !state.tags[d.tag]; render(); return; }
    if (d.submitRating !== undefined) { state.screen = "home"; state.custTab = "home"; state.visitor = "returning"; mark("#seg-visitor", $('[data-visitor="returning"]')); render(); toast("Thank you! Rating sent to the seller"); return; }
    if (d.stab) { state.sellerTab = d.stab; render(); return; }
    if (d.mode) { state.mode = d.mode; render(); return; }
    if (d.set) { const [id, s] = d.set.split(":"); const it = byId(id); it.status = s; if (s === "preparing" && !it.ready) it.ready = "7:00"; render(); return; }
    if (d.plus) { const [id, m] = d.plus.split(":"); const it = byId(id); const now = new Date(); now.setMinutes(now.getMinutes() + +m); it.ready = `${now.getHours() % 12 || 12}:${String(now.getMinutes()).padStart(2, "0")}`; render(); toast(`${t("preparing")} ${it.ready}`); return; }
    if (d.date !== undefined) { state.dateIdx = +d.date; render(); return; }
    if (d.pay !== undefined) {
      const { ids, total } = cartTotal(); if (!ids.length) return;
      const date = dateOptions()[state.dateIdx] || dateOptions()[0];
      if (state.pay === "wallet") state.wallet -= total;
      state.order = { id: "TB-" + (2041 + Math.floor(Math.random() * 900)), date, total, pay: state.pay, status: "active", hasPreparing: ids.some((id) => byId(id).status === "preparing") };
      state.cart = {}; state.screen = "placed"; state.custTab = "orders"; render(); toast(t("paidConfirmed")); return;
    }
    if (d.confirmCancel !== undefined) {
      const o = state.order; if (!o || !canCancel(o)) { state.screen = "placed"; render(); return; }
      o.status = "cancelled"; o.refundTo = state.cancelChoice; o.refund = state.cancelChoice === "wallet" ? o.total : Math.max(0, o.total - 10);
      if (o.refundTo === "wallet") state.wallet += o.refund;
      state.screen = "placed"; render(); toast(`${t("refunded")} ₹${o.refund}`); return;
    }
    if (d.orderAgain !== undefined) { state.order = null; state.screen = "home"; state.custTab = "home"; render(); return; }
    if (d.toggleLate !== undefined) { state.late = !state.late; render(); return; }
    if (d.drop) { state.drops[d.drop] = !state.drops[d.drop]; render(); return; }
    if (d.toast) { toast(d.toast); return; }
    if (d.tab) state.custTab = d.tab;
    if (d.go) { state.screen = d.go; if (["home", "refer", "profile"].includes(d.go)) state.custTab = d.go; if (d.go === "placed") state.custTab = "orders"; render(); $("#app .screen")?.scrollTo(0, 0); }
  });
  document.addEventListener("change", (e) => {
    if (e.target.name === "dc") { state.deliveryChoice = e.target.value; render(); }
    if (e.target.name === "pay") { state.pay = e.target.value; render(); }
    if (e.target.name === "cc") { state.cancelChoice = e.target.value; render(); }
  });
  function mark(sel, btn) { document.querySelectorAll(sel + " button").forEach((b) => b.classList.toggle("on", b === btn)); }

  render();
})();
