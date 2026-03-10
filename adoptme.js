function validateForm() {
    const fullname = document.getElementById("fullname").value;
    const address = document.getElementById("address").value;
    const phone = document.getElementById("phone").value;
    const housing = document.getElementById("housing").value;
    const domestication = document.querySelector('input[name="style"]:checked');
    const petcount = document.getElementById("pet_count").value;
    const agree = document.getElementById("agree").checked;

    if (fullname === "" || phone === "" || petcount === "" || address === "" || housing === "" || domestication === "") {
        alert("Please fill all the information");
        return false;
    }

    if (petcount < 0) {
        alert("Current number of pet must not less than 0");
        return false;
    }
    if (petcount > 100) {
        alert("Current number of pet must not exceed 100");
        return false;
    }
    if (!agree) {
        alert("You need to accept the agreement");
        return false;
    }

    alert("You have submit the request form");
    return true;
}