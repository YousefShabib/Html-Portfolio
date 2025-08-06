document.addEventListener("DOMContentLoaded", () => {
    // جلب البيانات من JSON
    fetch("data/data.json")
      .then(res => res.json())
      .then(data => {
        renderProjects(data.projects);
      })
      .catch(err => console.error("Error loading data:", err));
  
    // تفعيل validation
    setupFormValidation();
    setupCharCounter();
  });
  
  
  // ================== PROJECTS ==================
  function renderProjects(projects) {
    const container = document.querySelector(".projects__flex");
    const fragment = document.createDocumentFragment();
  
    projects.forEach(proj => {
      const card = document.createElement("div");
      card.classList.add("projects__card");
  
      // الصورة
      const img = document.createElement("img");
      img.src = proj.image || "img/placeholder.png";
      img.alt = proj.title || "Project Image";
      img.classList.add("projects__card-image");
  
      // العنوان
      const title = document.createElement("h3");
      title.classList.add("projects__card-title");
      title.textContent = proj.title || "Untitled Project";
  
      // الوصف
      const desc = document.createElement("p");
      desc.classList.add("projects__card-description");
      desc.textContent = proj.description || "No description available.";
  
      // اللينك
      const link = document.createElement("a");
      link.href = proj.link || "#";
      link.textContent = "Visit Website ↗";
      link.target = "_blank";
      link.classList.add("projects__card-button");
  
      // ترتيب العناصر جوّا الكارت
      card.appendChild(img);
      card.appendChild(title);
      card.appendChild(desc);
      card.appendChild(link);
  
      fragment.appendChild(card);
    });
  
    container.appendChild(fragment);
  }
  
  
  // ================== FORM VALIDATION ==================
  function setupFormValidation() {
    const form = document.getElementById("contactForm");
  
    form.addEventListener("submit", (e) => {
      e.preventDefault(); // منع refresh
  
      let isValid = true;
      const errors = form.querySelectorAll(".error-message");
      errors.forEach(err => err.remove()); // مسح رسائل قديمة
  
      // تحقق من الحقول
      const name = form.querySelector("input[name='name']");
      const email = form.querySelector("input[name='email']");
      const subject = form.querySelector("input[name='subject']");
      const message = form.querySelector("textarea[name='message']");
  
      if (!name.value.trim()) {
        showError(name, "Name is required");
        isValid = false;
      }
      if (!email.value.includes("@")) {
        showError(email, "Valid email is required");
        isValid = false;
      }
      if (!subject.value.trim()) {
        showError(subject, "Subject is required");
        isValid = false;
      }
      if (!message.value.trim()) {
        showError(message, "Message cannot be empty");
        isValid = false;
      }
  
      if (isValid) {
        alert("✅ Form submitted successfully!");
        form.reset();
        document.getElementById("charCounter").textContent = "300 characters remaining";
      }
    });
  }
  
  function showError(input, message) {
    const error = document.createElement("span");
    error.classList.add("error-message");
    error.style.color = "red";
    error.style.fontSize = "0.9rem";
    error.textContent = message;
    input.insertAdjacentElement("afterend", error);
  }
  
  
  // ================== CHARACTER COUNTER ==================
  function setupCharCounter() {
    const textarea = document.querySelector("textarea[name='message']");
    if (!textarea) return;
  
    const counter = document.createElement("p");
    counter.id = "charCounter";
    counter.style.fontSize = "0.9rem";
    counter.style.marginTop = "5px";
    counter.textContent = "300 characters remaining";
  
    textarea.insertAdjacentElement("afterend", counter);
  
    textarea.addEventListener("input", () => {
      const remaining = 300 - textarea.value.length;
      counter.textContent = `${remaining} characters remaining`;
  
      if (remaining < 0) {
        counter.style.color = "red";
        counter.classList.add("error");
      } else {
        counter.style.color = "black";
        counter.classList.remove("error");
      }
    });
  }
  