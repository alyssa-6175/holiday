const snowCount = 50;
for (let i = 0; i < snowCount; i++) {
    let snowflake = document.createElement("div");

    /**adds the css class 'snowflake' to the div created above */
    snowflake.classList.add("snowflake");
    snowflake.textContent = "❄";

    /**random horizontal spot for snowflake
     * 'random' = between 0 and 1, times 100 and that's what 
     * percent of the viewport it is HORIZONTALLY
     */
    snowflake.style.left = Math.random() * 100 + "vw";

    /**adjust size of snowflake */
    snowflake.style.fontSize = Math.random() * 10 + 10 + "px";

    /** random falling speed */
    snowflake.style.animationDuration = Math.random() * 5 + 5 + "s";

    /**change opacity */
    snowflake.style.opacity = Math.random();

    /**add div to actual 'html' */
    document.body.appendChild(snowflake);

    /**start at different times */
    snowflake.style.animationDelay = Math.random() * 5 + "s";
}



/** from w3schools */
// Make the DIV element draggable:
dragElement(document.getElementById("mydiv"));

function dragElement(elmnt) {
    var pos1 = 0, pos2 = 0, pos3 = 0, pos4 = 0;
    if (document.getElementById(elmnt.id + "header")) {
        // if present, the header is where you move the DIV from:
        document.getElementById(elmnt.id + "header").onmousedown = dragMouseDown;
    } else {
        // otherwise, move the DIV from anywhere inside the DIV:
        elmnt.onmousedown = dragMouseDown;
    }

    function dragMouseDown(e) {
        e = e || window.event;
        e.preventDefault();
        // get the mouse cursor position at startup:
        pos3 = e.clientX;
        pos4 = e.clientY;
        document.onmouseup = closeDragElement;
        // call a function whenever the cursor moves:
        document.onmousemove = elementDrag;
    }

    function elementDrag(e) {
        e = e || window.event;
        e.preventDefault();
        // calculate the new cursor position:
        pos1 = pos3 - e.clientX;
        pos2 = pos4 - e.clientY;
        pos3 = e.clientX;
        pos4 = e.clientY;
        // set the element's new position:
        elmnt.style.top = (elmnt.offsetTop - pos2) + "px";
        elmnt.style.left = (elmnt.offsetLeft - pos1) + "px";
    }

    function closeDragElement() {
        // stop moving when mouse button is released:
        document.onmouseup = null;
        document.onmousemove = null;
    }
}