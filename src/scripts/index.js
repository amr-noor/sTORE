document.querySelectorAll(".box input[type=radio]").forEach(el => {
    el.addEventListener("click", e => {
        document.querySelectorAll("input[type=radio]").forEach(el => el.removeAttribute("checked"));
        e.target.setAttribute("checked", "");
    });
});