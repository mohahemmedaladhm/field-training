document.getElementById("trainers").innerHTML = TRAINERS.map(t => {
  const list = COURSES.filter(c => c.trainer === t.id).map(c => `<li><a href="course.html?id=${c.id}">${c.title}</a></li>`).join("");
  return trainerCard(t).replace("</article>", `<h4>دورات المدرب</h4><ul class="t-courses">${list}</ul></article>`);
}).join("");
