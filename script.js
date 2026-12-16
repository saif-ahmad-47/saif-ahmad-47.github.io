"use strict";

const root = document.documentElement;
const themeButton = document.querySelector(".theme-toggle");
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".primary-nav");
const contactForm = document.querySelector("#contact-form");
const feedback = document.querySelector("#form-feedback");

function setTheme(theme) {
    root.dataset.theme = theme;
    if (themeButton) {
        const nextTheme = theme === "dark" ? "light" : "dark";
        themeButton.setAttribute("aria-label", `Switch to ${nextTheme} mode`);
        themeButton.setAttribute("title", `Switch to ${nextTheme} mode`);
    }
}

let savedTheme = null;
try {
    savedTheme = localStorage.getItem("saif-portfolio-theme");
} catch (error) {
    console.warn("Theme preference could not be read from local storage.", error);
}
setTheme(savedTheme === "dark" || savedTheme === "light" ? savedTheme : "light");

themeButton?.addEventListener("click", () => {
    const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    try {
        localStorage.setItem("saif-portfolio-theme", nextTheme);
    } catch (error) {
        console.warn("Theme preference could not be saved to local storage.", error);
    }
});

menuButton?.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    navigation?.classList.toggle("is-open", !isOpen);
});

navigation?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
        menuButton?.setAttribute("aria-expanded", "false");
        menuButton?.setAttribute("aria-label", "Open navigation");
        navigation.classList.remove("is-open");
    });
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuButton?.getAttribute("aria-expanded") === "true") {
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Open navigation");
        navigation?.classList.remove("is-open");
        menuButton.focus();
    }
});

document.querySelectorAll("[data-current-year]").forEach((year) => {
    year.textContent = String(new Date().getFullYear());
});

if (contactForm && feedback) {
    const fields = Array.from(contactForm.querySelectorAll("input, textarea"));

    fields.forEach((field) => {
        field.addEventListener("input", () => {
            field.removeAttribute("aria-invalid");
            feedback.textContent = "";
            feedback.className = "form-feedback";
        });
    });

    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const invalidFields = fields.filter((field) => !field.checkValidity());
        fields.forEach((field) => {
            if (!field.checkValidity()) {
                field.setAttribute("aria-invalid", "true");
            } else {
                field.removeAttribute("aria-invalid");
            }
        });

        if (invalidFields.length > 0) {
            feedback.textContent = "Please check the highlighted fields and enter a valid email address.";
            feedback.className = "form-feedback is-error";
            invalidFields[0].focus();
            return;
        }

        const values = new FormData(contactForm);
        const subject = String(values.get("subject")).trim();
        const body = [
            `Name: ${String(values.get("name")).trim()}`,
            `Email: ${String(values.get("email")).trim()}`,
            "",
            String(values.get("message")).trim()
        ].join("\n");
        const mailto = `mailto:saifkhanz1122@gmail.com?${new URLSearchParams({ subject, body })}`;

        feedback.textContent = "Opening your email app with this message. It has not been sent yet.";
        feedback.className = "form-feedback is-success";
        window.location.href = mailto;
    });
}

const revealElements = document.querySelectorAll(".content-section, .skills-section, .resume-section, .contact-section");
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.documentElement.classList.add("reveal-ready");
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });
    revealElements.forEach((element) => {
        element.classList.add("reveal");
        revealObserver.observe(element);
    });
}