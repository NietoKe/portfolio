<script>
document.getElementById("searchInput").addEventListener("keyup", function () {
    let value = this.value.toLowerCase();
    let items = document.querySelectorAll(".searchable");

    items.forEach(item => {
        item.style.display = item.innerText.toLowerCase().includes(value)
            ? "block"
            : "none";
    });
});
</script>
