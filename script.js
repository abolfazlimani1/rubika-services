// گرفتن المان‌ها
const serviceSelect = document.getElementById('service');
const quantityInput = document.getElementById('quantity');
const priceDisplay = document.getElementById('price');
const orderForm = document.getElementById('orderForm');
const ordersTableBody = document.querySelector('#ordersTable tbody');
const noOrdersMsg = document.getElementById('noOrders');

// آرایه سفارشات
let orders = [];

// تابع فرمت قیمت با کاما
function formatPrice(num) {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

// تابع به‌روزرسانی قیمت کل هنگام تغییر انتخاب یا تعداد
function updatePrice() {
  const pricePerUnit = Number(serviceSelect.value);
  const quantity = Number(quantityInput.value);
  if (pricePerUnit > 0 && quantity > 0) {
    const totalPrice = pricePerUnit * quantity / (serviceSelect.options[serviceSelect.selectedIndex].text.includes('۱۰۰۰') ? 1000 : 1);
    priceDisplay.textContent = `قیمت کل: ${formatPrice(totalPrice)} تومان`;
  } else {
    priceDisplay.textContent = 'قیمت کل: ۰ تومان';
  }
}

// تابع رندر کردن جدول سفارشات
function renderOrders() {
  ordersTableBody.innerHTML = '';
  if (orders.length === 0) {
    noOrdersMsg.style.display = 'block';
    return;
  } else {
    noOrdersMsg.style.display = 'none';
  }
  orders.forEach((order, index) => {
    const tr = document.createElement('tr');

    tr.innerHTML = `
      <td>${order.name}</td>
      <td>${order.desc}</td>
      <td>${formatPrice(order.quantity)}</td>
      <td>${formatPrice(order.pricePerUnit)} تومان</td>
      <td>${formatPrice(order.totalPrice)} تومان</td>
      <td><button onclick="removeOrder(${index})">حذف</button></td>
    `;
    ordersTableBody.appendChild(tr);
  });
}

// حذف سفارش
function removeOrder(index) {
  orders.splice(index, 1);
  renderOrders();
}

// ثبت سفارش جدید
orderForm.addEventListener('submit', e