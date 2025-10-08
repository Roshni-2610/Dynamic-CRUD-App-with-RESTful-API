const API_URL = 'http://localhost:4000/api/items';
const itemList = document.getElementById('itemList');
const input = document.getElementById('itemInput');
const addBtn = document.getElementById('addBtn');

// Fetch and display all items
async function loadItems() {
  const res = await fetch(API_URL);
  const data = await res.json();
  itemList.innerHTML = '';
  data.forEach(item => {
    const li = document.createElement('li');
    li.textContent = item.name;
    
    const delBtn = document.createElement('button');
    delBtn.textContent = '❌';
    delBtn.onclick = () => deleteItem(item.id);

    li.appendChild(delBtn);
    itemList.appendChild(li);
  });
}

// Add new item
addBtn.onclick = async () => {
  const name = input.value.trim();
  if (!name) return alert('Please enter an item name!');
  await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name })
  });
  input.value = '';
  loadItems();
};

// Delete item
async function deleteItem(id) {
  await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
  loadItems();
}

// Load items on page load
loadItems();
