import axios from 'axios';

document.addEventListener("DOMContentLoaded", () => {

    const app = document.getElementById('app');
    app.innerHTML = `
        <div class="container">
            <h1>Product Inventory Manager</h1>

            <input type="text" id="search" placeholder="Search by name..." />

            <form id="productForm">
                <input type="hidden" id="product_id" />
                <input type="text" id="name" placeholder="Product Name" required />
                <input type="number" id="quantity" placeholder="Quantity" required />
                <input type="number" id="price" placeholder="Price" required />
                <button type="submit">Save</button>
            </form>

            <table id="productTable">
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Qty</th>
                        <th>Price</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody></tbody>
            </table>
        </div>
    `;

    const api = "/api/products";

    const loadProducts = (search = "") => {
        axios.get(api, { params: { search } })
            .then(res => renderTable(res.data));
    };

    const renderTable = (products) => {
        const body = document.querySelector('#productTable tbody');
        body.innerHTML = "";
        products.forEach(p => {
            body.innerHTML += `
                <tr>
                    <td>${p.name}</td>
                    <td>${p.quantity}</td>
                    <td>${p.price}</td>
                    <td>
                        <button onclick="editProduct(${p.id}, '${p.name}', ${p.quantity}, ${p.price})">Edit</button>
                        <button onclick="deleteProduct(${p.id})">Delete</button>
                    </td>
                </tr>
            `;
        });
    };

    window.editProduct = (id, name, quantity, price) => {
        document.getElementById("product_id").value = id;
        document.getElementById("name").value = name;
        document.getElementById("quantity").value = quantity;
        document.getElementById("price").value = price;
    };

    window.deleteProduct = (id) => {
        axios.delete(`${api}/${id}`).then(() => loadProducts());
    };

    document.getElementById("productForm").addEventListener("submit", (e) => {
        e.preventDefault();

        const id = document.getElementById("product_id").value;
        const data = {
            name: document.getElementById("name").value,
            quantity: document.getElementById("quantity").value,
            price: document.getElementById("price").value,
        };

        if (id) {
            axios.put(`${api}/${id}`, data).then(() => loadProducts());
        } else {
            axios.post(api, data).then(() => loadProducts());
        }

        e.target.reset();
    });

    document.getElementById("search").addEventListener("input", (e) => {
        loadProducts(e.target.value);
    });

    loadProducts();
});
