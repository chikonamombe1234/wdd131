const params = new URLSearchParams(window.location.search);

const productId = params.get("product");
const rating = params.get("rating");
const installationDate = params.get("installation-date");
const selectedFeatures = params.getAll("features");
const writtenReview = params.get("written-review");
const userName = params.get("user-name");

const selectedProduct = products.find((product) => product.id === productId);
const isValidSubmission =
    selectedProduct &&
    ["1", "2", "3", "4", "5"].includes(rating) &&
    installationDate;

const confirmation = document.querySelector("#confirmation");
const invalidMessage = document.querySelector("#invalid-message");

if (!isValidSubmission) {
    invalidMessage.hidden = false;
} else {
    confirmation.hidden = false;

    const details = document.querySelector("#review-details");

    function addDetail(label, value) {
        const term = document.createElement("dt");
        const description = document.createElement("dd");

        term.textContent = label;
        description.textContent = value;
        details.append(term, description);
    }

    addDetail("Product", selectedProduct.name);
    addDetail("Rating", `${rating} out of 5`);
    addDetail("Installation date", installationDate);
    addDetail(
        "Useful features",
        selectedFeatures.length ? selectedFeatures.join(", ") : "None selected"
    );
    addDetail("Written review", writtenReview || "No written review provided");
    addDetail("Name", userName || "Not provided");

    const storageKey = "wdd131ReviewCount";
    const previousCount = Number(localStorage.getItem(storageKey)) || 0;
    const newCount = previousCount + 1;

    localStorage.setItem(storageKey, newCount);
    document.querySelector("#review-count").textContent = newCount;
}
