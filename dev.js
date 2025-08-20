screens = ["#start", "#game", "#endscreen"];
display = ["flex", "grid", "flex"];
showing = 0;

for (let i = 0; i < 3; i++) {
    if (i == showing)
        document.querySelector(screens[i]).style.display = display[i];
    else
        document.querySelector(screens[i]).style.display = "none";
}



