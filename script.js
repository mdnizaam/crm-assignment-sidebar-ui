const sidebar = document.getElementById("sidebar");
const collapseBtn = document.getElementById("collapseBtn");
const iconBtns = document.querySelectorAll(".icon-btn[data-tab]");
const tabContents = document.querySelectorAll(".tab-content");
const panelTitle = document.getElementById("panelTitle");
const themeToggle = document.getElementById("themeToggle");
const sunIcon = themeToggle.querySelector(".sun-icon");
const moonIcon = themeToggle.querySelector(".moon-icon");

const collapsedMenu = document.createElement("div");
collapsedMenu.className = "collapsed-menu";
sidebar.insertBefore(collapsedMenu, sidebar.querySelector(".content-panel"));

function setTheme(theme) {
  if (theme === "light") {
    document.body.classList.add("light-theme");
    sunIcon.style.display = "none";
    moonIcon.style.display = "block";
  } else {
    document.body.classList.remove("light-theme");
    sunIcon.style.display = "block";
    moonIcon.style.display = "none";
  }
  localStorage.setItem("theme", theme);
}

const savedTheme = localStorage.getItem("theme") || "dark";
setTheme(savedTheme);

themeToggle.addEventListener("click", () => {
  const currentTheme = document.body.classList.contains("light-theme")
    ? "light"
    : "dark";
  const newTheme = currentTheme === "light" ? "dark" : "light";
  setTheme(newTheme);
});

collapseBtn.addEventListener("click", () => {
  sidebar.classList.toggle("collapsed");
  updateCollapsedMenu();
});

iconBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const tabName = btn.dataset.tab;

    iconBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    tabContents.forEach((content) => {
      content.classList.remove("active");
    });
    document.getElementById(`${tabName}-content`).classList.add("active");

    panelTitle.textContent = tabName.charAt(0).toUpperCase() + tabName.slice(1);

    if (sidebar.classList.contains("collapsed")) {
      updateCollapsedMenu();
    }
  });
});

document.addEventListener("click", (e) => {
  const menuItemBtn = e.target.closest(".menu-item-btn");
  if (menuItemBtn) {
    const menuItem = menuItemBtn.closest(".menu-item");
    if (menuItem && menuItem.classList.contains("expandable")) {
      menuItem.classList.toggle("expanded");
    }
  }
});

function updateCollapsedMenu() {
  if (!sidebar.classList.contains("collapsed")) {
    return;
  }

  collapsedMenu.innerHTML = "";

  const expandBtn = document.createElement("button");
  expandBtn.className = "collapsed-menu-item";
  expandBtn.title = "Expand sidebar";
  expandBtn.innerHTML = `
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M9 18l6-6-6-6"/>
        </svg>
    `;
  expandBtn.addEventListener("click", () => {
    sidebar.classList.remove("collapsed");
  });
  collapsedMenu.appendChild(expandBtn);

  const activeTab = document.querySelector(".tab-content.active");
  if (!activeTab) return;

  const searchIcon = document.createElement("button");
  searchIcon.className = "collapsed-menu-item";
  searchIcon.title = "Search";
  searchIcon.innerHTML = `
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="11" cy="11" r="8"/>
            <path d="m21 21-4.35-4.35"/>
        </svg>
    `;
  collapsedMenu.appendChild(searchIcon);

  const menuItems = activeTab.querySelectorAll(".menu-item-btn");
  menuItems.forEach((item) => {
    const icon = item.querySelector("svg:first-child");
    const text = item.querySelector("span");

    if (icon && text) {
      const collapsedItem = document.createElement("button");
      collapsedItem.className = "collapsed-menu-item";
      collapsedItem.title = text.textContent;
      collapsedItem.innerHTML = icon.outerHTML;

      collapsedItem.addEventListener("click", () => {
        sidebar.classList.remove("collapsed");
        setTimeout(() => {
          item.click();
        }, 300);
      });

      collapsedMenu.appendChild(collapsedItem);
    }
  });
}

updateCollapsedMenu();
