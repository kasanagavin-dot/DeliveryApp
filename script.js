const SHOP = { lat: 0.3476, lng: 32.5825 };

let cart = [];
let total = 0;

//  CART UI
function updateCartUI() {
  const list = document.getElementById("cartList");
  list.innerHTML = "";

  cart.forEach(item => {
    const li = document.createElement("li");
    li.innerText = item;
    list.appendChild(li);
  });
}

// ➕ Add item
function addItem(name, price) {
  cart.push(name);
  total += price;
  document.getElementById("total").innerText = total;

  updateCartUI();
}

// 📍 GPS
function useMyLocation() {
  navigator.geolocation.getCurrentPosition(pos => {
    const lat = pos.coords.latitude;
    const lng = pos.coords.longitude;

    document.getElementById("address").value = `${lat}, ${lng}`;
  });
}

// 🌍 Geocode
async function geocode(address) {
  try {
    if (address.includes(",")) {
      const parts = address.split(",");
      return { lat: parseFloat(parts[0]), lng: parseFloat(parts[1]) };
    }

    const res = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${address}`);
    const data = await res.json();

    if (!data.length) throw "No results";

    return {
      lat: parseFloat(data[0].lat),
      lng: parseFloat(data[0].lon)
    };

  } catch (e) {
    alert("Address not found");
    throw e;
  }
}

// 🚗 Route
async function getRoute(shop, customer) {
  const res = await fetch(
    `https://router.project-osrm.org/route/v1/driving/${shop.lng},${shop.lat};${customer.lng},${customer.lat}?overview=false`
  );

  const data = await res.json();
  return data.routes[0].distance / 1000;
}

// 💾 Save to Firebase (make sure db + imports exist)
async function saveOrder(order) {
  try {
    await addDoc(collection(db, "orders"), order);
    alert("Saved to database!");
  } catch (err) {
    console.error(err);
    alert("❌ Failed to save order");
  }
}

// 🧠 MAIN FUNCTION
async function placeOrder() {

  const name = document.getElementById("name").value;
  const phone = document.getElementById("phone").value;
  const address = document.getElementById("address").value;

  if (!address || cart.length === 0) {
    alert("Fill all fields");
    return;
  }

  const customer = await geocode(address);

  let distance = 0;

  try {
    distance = await getRoute(SHOP, customer);
  } catch (e) {
    alert("Route failed, using estimate");
    distance = 5;
  }

  const fare = distance * 2000;

  await saveOrder({
    name,
    phone,
    address,
    items: cart,
    total,
    delivery: Math.round(fare),
    status: "pending",
    createdAt: new Date()
  });

  // 📲 WhatsApp
  const message = `
🛒 *NEW ORDER*

👤 Name: ${name}
📞 Phone: ${phone}
📍 Address: ${address}

🧾 Items:
- ${cart.join("\n- ")}

💰 Total: UGX ${total}
🚚 Delivery: UGX ${Math.round(fare)}
`;

  const url = `https://wa.me/256770511821?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");

  alert("Order placed!");
}