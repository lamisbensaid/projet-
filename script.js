const arrow = document.querySelector(".arrow");

arrow.addEventListener("click", () => {
    window.scrollTo({
        top: window.innerHeight,
        behavior: "smooth"
    });
});
