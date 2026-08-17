// =========================
// LOAD ITEMS
// =========================

let defaultItems = [
    {
        name: "Blue Notebook",
        category: "Books",
        location: "Library",
        description: "Blue notebook with class notes.",
        type: "Lost"
    },

    {
        name: "Student ID Card",
        category: "Documents",
        location: "Main Block",
        description: "College student ID card.",
        type: "Lost"
    },

    {
        name: "Black USB Drive",
        category: "Electronics",
        location: "Computer Lab",
        description: "Small black USB drive.",
        type: "Lost"
    },

    {
        name: "Black Wallet",
        category: "Accessories",
        location: "Library",
        description: "Black wallet found near reading area.",
        type: "Found"
    },

    {
        name: "Blue Water Bottle",
        category: "Others",
        location: "Sports Ground",
        description: "Blue water bottle.",
        type: "Found"
    },

    {
        name: "Scientific Calculator",
        category: "Electronics",
        location: "Block A",
        description: "Casio scientific calculator.",
        type: "Found"
    }
];


let savedItems = localStorage.getItem("campusItems");

let items = savedItems
    ? JSON.parse(savedItems)
    : defaultItems;


// =========================
// LOGOUT
// =========================

function logout() {

    localStorage.removeItem("loggedIn");

    window.location.href = "index.html";
}


// =========================
// LOST ITEMS
// =========================

function showLostItems() {

    const container =
        document.getElementById("lostContainer");

    if (!container) return;


    const input =
        document.getElementById("lostSearch");

    const search =
        input ? input.value.toLowerCase().trim() : "";


    const result = items.filter(function(item) {

        return item.type === "Lost" &&
        (
            item.name.toLowerCase().includes(search) ||
            item.category.toLowerCase().includes(search) ||
            item.location.toLowerCase().includes(search)
        );

    });


    container.innerHTML = "";


    if (result.length === 0) {

        container.innerHTML = `
            <div class="item-card">
                <div class="item-icon">🔎</div>
                <h2>No items found</h2>
                <p>Try searching with another keyword.</p>
            </div>
        `;

        return;
    }


    result.forEach(function(item) {

        container.innerHTML += createItemCard(item);

    });
}


// =========================
// FOUND ITEMS
// =========================

function showFoundItems() {

    const container =
        document.getElementById("foundContainer");

    if (!container) return;


    const input =
        document.getElementById("foundSearch");

    const search =
        input ? input.value.toLowerCase().trim() : "";


    const result = items.filter(function(item) {

        return item.type === "Found" &&
        (
            item.name.toLowerCase().includes(search) ||
            item.category.toLowerCase().includes(search) ||
            item.location.toLowerCase().includes(search)
        );

    });


    container.innerHTML = "";


    if (result.length === 0) {

        container.innerHTML = `
            <div class="item-card">
                <div class="item-icon">🔎</div>
                <h2>No items found</h2>
                <p>Try searching with another keyword.</p>
            </div>
        `;

        return;
    }


    result.forEach(function(item) {

        container.innerHTML += createItemCard(item);

    });
}


// =========================
// CREATE ITEM CARD
// =========================

function createItemCard(item) {

    let icon = "📦";


    if (item.category === "Books") {
        icon = "📚";
    }

    if (item.category === "Electronics") {
        icon = "💻";
    }

    if (item.category === "Accessories") {
        icon = "🎒";
    }

    if (item.category === "Documents") {
        icon = "📄";
    }


    const statusClass =
        item.type === "Lost"
        ? "lost-status"
        : "found-status";


    const buttonText =
        item.type === "Lost"
        ? "I Found This"
        : "Claim Item";


    return `
        <div class="item-card">

            <div class="item-icon">
                ${icon}
            </div>

            <span class="status ${statusClass}">
                ${item.type}
            </span>

            <h2>
                ${item.name}
            </h2>

            <p>
                📂 ${item.category}
            </p>

            <p>
                📍 ${item.location}
            </p>

            <p>
                ${item.description}
            </p>

            <button
                class="claim"
                onclick="claimItem('${item.name}')">

                ${buttonText}

            </button>

        </div>
    `;
}


// =========================
// CLAIM ITEM
// =========================

function claimItem(itemName) {

    alert(
        "Request submitted!\n\n" +
        "Item: " + itemName +
        "\n\nPlease contact the campus office."
    );
}


// =========================
// REPORT TYPE
// =========================

let reportType = "Lost";


function selectType(type) {

    reportType = type;


    const lostTab =
        document.getElementById("lostTab");

    const foundTab =
        document.getElementById("foundTab");


    if (!lostTab || !foundTab) return;


    if (type === "Lost") {

        lostTab.classList.add("active");

        foundTab.classList.remove("active");

    } else {

        foundTab.classList.add("active");

        lostTab.classList.remove("active");

    }
}


// =========================
// REPORT FORM
// =========================

document.addEventListener(
    "DOMContentLoaded",
    function() {

        const reportForm =
            document.getElementById("reportForm");


        if (reportForm) {

            reportForm.addEventListener(
                "submit",
                function(event) {

                    event.preventDefault();


                    const name =
                        document
                        .getElementById("reportName")
                        .value
                        .trim();


                    const itemName =
                        document
                        .getElementById("reportItem")
                        .value
                        .trim();


                    const category =
                        document
                        .getElementById("reportCategory")
                        .value;


                    const location =
                        document
                        .getElementById("reportLocation")
                        .value
                        .trim();


                    const description =
                        document
                        .getElementById("reportDescription")
                        .value
                        .trim();


                    const newItem = {

                        name: itemName,

                        category: category,

                        location: location,

                        description:
                            description +
                            " Reported by " +
                            name,

                        type: reportType

                    };


                    items.push(newItem);


                    localStorage.setItem(
                        "campusItems",
                        JSON.stringify(items)
                    );


                    alert(
                        reportType +
                        " item reported successfully!"
                    );


                    reportForm.reset();


                    selectType("Lost");

                }
            );

        }


        if (
            document.getElementById(
                "lostContainer"
            )
        ) {

            showLostItems();

        }


        if (
            document.getElementById(
                "foundContainer"
            )
        ) {

            showFoundItems();

        }

    }
);