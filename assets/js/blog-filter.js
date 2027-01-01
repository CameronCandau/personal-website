(() => {
  const controls = document.getElementById("blog-filter");
  const select = document.getElementById("blog-tag");
  const count = document.getElementById("blog-count");
  const posts = [...document.querySelectorAll("[data-blog-post]")];

  function filterPosts() {
    let visible = 0;
    for (const post of posts) {
      post.hidden = select.value !== "" && !post.dataset.tags.split(" ").includes(select.value);
      if (!post.hidden) visible++;
    }
    count.textContent = `${visible} ${visible === 1 ? "post" : "posts"}`;
  }

  select.addEventListener("change", filterPosts);
  controls.classList.remove("hidden");
  filterPosts();
})();
