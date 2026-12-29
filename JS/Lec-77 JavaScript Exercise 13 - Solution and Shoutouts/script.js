function createCard(title, cName, views, monthsOld, duration, thumbnail) {
    // let viewsStr
    // if (views > 999999999) {
    //     viewsStr = (Math.floor(views / 1000000000) / 10) + "B"
    // } else if (views > 999999) {
    //     viewsStr = (Math.floor(views / 1000000) / 10) + "M"
    // } else if (views > 999) {
    //     viewsStr = (Math.floor(views / 1000) / 10) + "K"
    // } else {
    //     viewsStr = views
    // }

    let viewsStr = new Intl.NumberFormat("en", {
        notation: "compact",
        maximumFractionDigits: 1
    }).format(views)   
    // =>agar ise use karenge to upar if-else waale block ki zarurat he nahi padegi

    let html = `<div class="box">
                <div class="thumbnail">
                    <img src="${thumbnail}" alt="Thumbnail">
                    <p class="duration">${duration}</p>
                </div>
                <div class="content">
                    <h2>${title}</h2>
                    <p>${cName} <b>·</b> ${viewsStr} <b>·</b> ${monthsOld} months ago</p>
                </div>
            </div>`

    document.querySelector(".container").innerHTML += html
}
createCard("Introduction to Backend | Sigma Web Dev video #2", "CodeWithHarry", 48544787, 7, "31:22", "https://i.ytimg.com/vi/tVzUXW6siu0/hqdefault.jpg?sqp=-oaymwEcCPYBEIoBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLACwWOixJVrKLFindK92kYMgTcQbw")

createCard("Introduction to Backend | Sigma Web Dev video #2", "CodeWithHarry", 4882418, 7, "31:22", "https://i.ytimg.com/vi/tVzUXW6siu0/hqdefault.jpg?sqp=-oaymwEcCPYBEIoBSFXyq4qpAw4IARUAAIhCGAFwAcABBg==&rs=AOn4CLACwWOixJVrKLFindK92kYMgTcQbw")