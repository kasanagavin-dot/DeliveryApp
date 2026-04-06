// orders.js
import { db } from "./firebase.js";
import { collection, getDocs, query, orderBy, updateDoc, doc, addDoc } from "https://www.gstatic.com/firebasejs/12.11.0/firebase-firestore.js";

function formatCreatedAt(order) {
  if (!order.createdAt) return null;
  if (order.createdAt.toDate) return order.createdAt.toDate();
  if (order.createdAt instanceof Date) return order.createdAt;
  return new Date(order.createdAt);
}

async function renderOrderList(ordersDiv, snapshot) {
  ordersDiv.innerHTML = "";
  if (snapshot.empty) {
    ordersDiv.innerHTML = "<em>No orders yet.</em>";
    return;
  }

  snapshot.forEach(docSnap => {
    const order = docSnap.data();
    const div = document.createElement("div");
    div.className = "order";

    const createdAtDate = formatCreatedAt(order);

    div.innerHTML = `
      <strong>${order.name}</strong>
      <span class="status ${order.status || "pending"}">● ${order.status || "pending"}</span><br>
      Phone: ${order.phone}<br>
      Address: ${order.address}<br>
      Items: ${order.items.join(", ")}<br>
      Total: UGX ${order.total}<br>
      Delivery: UGX ${order.delivery}<br>
      Time: ${createdAtDate ? createdAtDate.toLocaleString() : "N/A"}<br>
      ${order.status !== "completed" ? `<button onclick="markDone('${docSnap.id}')">✅ Mark Done</button>` : ""}
    `;

    ordersDiv.appendChild(div);
  });
}

export async function loadOrders(ordersDiv, statusDiv) {
  if (!ordersDiv) return;
  if (statusDiv) statusDiv.textContent = "Refreshing orders...";
  ordersDiv.innerHTML = "<em>Loading orders...</em>";

  try {
    const q = query(collection(db, "orders"), orderBy("createdAt", "desc"));
    const snapshot = await getDocs(q);

    await renderOrderList(ordersDiv, snapshot);

    if (statusDiv) {
      statusDiv.textContent = `Loaded ${snapshot.size} order(s) at ${new Date().toLocaleTimeString()}`;
    }
  } catch (error) {
    ordersDiv.innerHTML = "<em>Cannot load orders. Check console.</em>";
    if (statusDiv) statusDiv.textContent = `Failed to load orders: ${error.message}`;
    console.error("Failed to load orders:", error);
  }
}

// Mark order done
export async function markDone(id) {
  await updateDoc(doc(db, "orders", id), { status: "completed" });
}

// Save new order (customer page)
export async function saveOrder(order) {
  await addDoc(collection(db, "orders"), order);
}