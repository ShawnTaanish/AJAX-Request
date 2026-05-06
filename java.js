$(document).ready(function(){

    console.log("Script Loaded"); // 🔍 check if JS is running

    $(".subject").click(function(){

        console.log("Clicked!"); // 🔍 check click event

        let subjectName = $(this).children("h2").text();
        let marks = $(this).children("p").text();

        let next = $(this).next().find("h2").text();
        let prev = $(this).prev().find("h2").text();

        $("#output").html(
            "Subject: " + subjectName + "<br>" +
            marks + "<br>" +
            "Next: " + (next || "None") + "<br>" +
            "Previous: " + (prev || "None")
        );
    });

});