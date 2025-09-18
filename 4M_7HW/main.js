const accessKey = "lxwfYzxGCvzYjOzb5FPabp10F8hyRv4yMIsKo-qbRZE";
let query = "1";
let page = 1;

const modal = document.querySelector('.modal');
const openModal = document.querySelector(".open");
const closeModal = document.querySelector('.model__head-btn');
const backdrop = document.querySelector(".backdrop");
const form = document.querySelector(".modal__body");

const getPhotos = async (searchQuery, pageNum = 1) => {
  try {
    const url = `https://api.unsplash.com/search/photos?query=${searchQuery}&page=${pageNum}&per_page=12&client_id=${accessKey}`;
    const response = await fetch(url);
    if (!response.ok) throw new Error("Ошибка при загрузке фото");
    const data = await response.json();
    return data.results;
  } catch (e) {
    console.error(e);
  }
};

const searchPhotos = async () => {
  query = document.getElementById("searchInput").value.trim();
  page = 1;
  document.querySelector(".row").innerHTML = "";
  const photos = await getPhotos(query, page);
  displayGallery(photos);
};

const displayGallery = (data) => {
  const gallery = document.querySelector(".row");
  data.forEach((photo) => {
    const wrapper = document.createElement("div");
    wrapper.className = "col-3";

    const content = document.createElement("div");
    content.className = "gallery__content";
    content.style.backgroundImage = `url(${photo.urls.small})`;

    wrapper.addEventListener("click", () => {
      wrapper.remove();
    });

    wrapper.appendChild(content);
    gallery.appendChild(wrapper);
  });
};

const createProduct = async (e) => {
  e.preventDefault();
  const formData = new FormData(form);
  try {
    const response = await fetch("http://localhost:8000/products", {
      method: "POST",
      body: formData,
    });

    if (response.ok) {
      const result = await response.json();
      console.log("Загружено:", result);
    }
  } catch (e) {
    console.error(e);
  }
};

form.addEventListener("submit", createProduct);

const openModalFunc = () => modal.classList.add("active");
const closeModalFunc = () => modal.classList.remove("active");

openModal?.addEventListener("click", openModalFunc);
closeModal?.addEventListener("click", closeModalFunc);
backdrop?.addEventListener("click", closeModalFunc);

document.addEventListener('keydown', (e) => {
  if (e.key === "Escape") closeModalFunc();
});
