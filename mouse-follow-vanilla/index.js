console.log("Mouse follow script loaded");

const projects = document.querySelectorAll(".project");

projects.forEach((project) => {
   const preview = project.querySelector(".preview");
   project.addEventListener("mousemove", (event) => {
      const projectRect = project.getBoundingClientRect();
      const previewRect = preview.getBoundingClientRect();
      let x = event.clientX - projectRect.left;
      let y = event.clientY - projectRect.top;

      const halfW = previewRect.width / 2;

      x = Math.max(halfW, Math.min(x, projectRect.width - halfW));

      preview.style.left = `${x}px`;
      preview.style.top = `${y}px`;
   });

   project.addEventListener("mouseleave", () => {
      preview.style.opacity = "0";
   });

   project.addEventListener("mouseenter", () => {
      preview.style.opacity = "1";
   });
});
