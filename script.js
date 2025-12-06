import { reward } from "./data.js";

const container = document.getElementById("container")

reward.forEach(koop => {
    let span_element = document.createElement("span")
    span_element.innerHTML = `${koop.name}`
    span_element.setAttribute("class, name")

    let img_element = document.createElement("img")
    img_element.src = koop.link

    let detail_element = document.createElement("details")
    detail_element = koop.description
});


span_element.appendchild(img_element)
span_element.appendchild(detail_element)

container.appendchild(span_element)
