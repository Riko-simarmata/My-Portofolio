function ToggleDetail(e) {
    const target = $(e.target)

    if ($(target).hasClass("active")) {
        $(target).html("More Info").removeClass("active")
    } else {
        $(target).html("Less Info").addClass("active")
    }


    const item = $(target).parents(".about-exp-item")
    const detail = $(item).children(".about-exp-item-detail")

    $(detail).slideToggle()
}


function onFormsubmit(e) {
    e.preventDefault();

    const email = $("#inp_email");
    const subject = $("#inp_subject");
    const massage = $("#inp_message");

    if (!$(email).val()) {
        alert("Email Required")
    } else if (!$(subject).val()) {
        alert("Subject Required")
    } else if (!$(massage).val()) {
        alert("Massage Required")
    } else {
        alert("Form Submitted")
        $(email).val("")
        $(subject).val("")
        $(massage).val("")
    }
}