(() => {
    "use strict";
    document.querySelectorAll(".check").forEach((block => {
        const input = block.querySelector("input[type='checkbox']");
        block.addEventListener("click", (() => {
            input.checked = !input.checked;
        }));
    }));
    document.querySelectorAll(".search-badge__slide").forEach((slide => {
        slide.addEventListener("click", (() => {
            document.querySelectorAll(".search-badge__slide").forEach((s => s.classList.remove("active")));
            slide.classList.add("active");
        }));
    }));
    document.addEventListener("DOMContentLoaded", (() => {
        const toggleBlocks = document.querySelectorAll(".custom-toggle-block");
        toggleBlocks.forEach((block => {
            const items = block.querySelectorAll(".custom-toggle-block__item");
            items.forEach((item => {
                item.addEventListener("click", (() => {
                    item.classList.toggle("active");
                }));
            }));
        }));
    }));
    document.addEventListener("DOMContentLoaded", (() => {
        const links = document.querySelectorAll(".toggle-text");
        const texts = document.querySelectorAll(".more-text");
        links.forEach(((link, index) => {
            const moreText = texts[index];
            link.addEventListener("click", (e => {
                e.preventDefault();
                if (moreText.style.display === "none" || moreText.style.display === "") {
                    moreText.style.display = "inline";
                    link.textContent = "Skrýt";
                } else {
                    moreText.style.display = "none";
                    link.textContent = "Celý text";
                }
            }));
        }));
    }));
    document.addEventListener("DOMContentLoaded", (() => {
        const parametersBlocks = document.querySelectorAll(".parameters");
        parametersBlocks.forEach((block => {
            const item = block.querySelector(".parameters__item");
            const dropdown = block.querySelector(".parameters__dropdown");
            const beatFilter = block.querySelector(".beat-filter");
            if (!item || !dropdown) return;
            item.addEventListener("click", (e => {
                e.stopPropagation();
                document.querySelectorAll(".parameters__dropdown.active").forEach((open => {
                    if (open !== dropdown) open.classList.remove("active");
                }));
                document.querySelectorAll(".parameters__item.active").forEach((activeItem => {
                    if (activeItem !== item) activeItem.classList.remove("active");
                }));
                dropdown.classList.toggle("active");
                item.classList.toggle("active");
            }));
            if (beatFilter) beatFilter.addEventListener("click", (e => {
                e.preventDefault();
                dropdown.querySelectorAll(".custom-toggle-block__item.active").forEach((btn => {
                    btn.classList.remove("active");
                }));
            }));
        }));
        document.addEventListener("click", (e => {
            document.querySelectorAll(".parameters__dropdown.active").forEach((openDropdown => {
                const parametersBlock = openDropdown.closest(".parameters");
                const item = parametersBlock.querySelector(".parameters__item");
                if (!parametersBlock.contains(e.target)) {
                    openDropdown.classList.remove("active");
                    item.classList.remove("active");
                }
            }));
        }));
    }));
    document.addEventListener("DOMContentLoaded", (() => {
        const dropdownItems = document.querySelectorAll(".search-dropdown__item");
        dropdownItems.forEach((item => {
            const toggle = item.querySelector(".search-dropdown__toggle");
            const list = item.querySelector(".search-dropdown__list");
            if (!toggle || !list) return;
            toggle.addEventListener("click", (e => {
                e.stopPropagation();
                e.preventDefault();
                const isOpen = item.classList.contains("open");
                dropdownItems.forEach((i => {
                    const iToggle = i.querySelector(".search-dropdown__toggle");
                    const iList = i.querySelector(".search-dropdown__list");
                    if (!iToggle || !iList) return;
                    i.classList.remove("open");
                    iToggle.classList.remove("open");
                    iList.style.height = 0;
                }));
                if (!isOpen) {
                    item.classList.add("open");
                    toggle.classList.add("open");
                    list.style.height = list.scrollHeight + "px";
                }
            }));
        }));
        document.addEventListener("click", (() => {
            dropdownItems.forEach((item => {
                const toggle = item.querySelector(".search-dropdown__toggle");
                const list = item.querySelector(".search-dropdown__list");
                if (!toggle || !list) return;
                item.classList.remove("open");
                toggle.classList.remove("open");
                list.style.height = 0;
            }));
        }));
        window.addEventListener("resize", (() => {
            dropdownItems.forEach((item => {
                const list = item.querySelector(".search-dropdown__list");
                if (item.classList.contains("open") && list) list.style.height = list.scrollHeight + "px";
            }));
        }));
    }));
    new Swiper(".search-badge__slider", {
        slidesPerView: "auto",
        spaceBetween: 8,
        watchOverflow: true,
        freeMode: true,
        speed: 400,
        navigation: {
            nextEl: ".search-badge__next",
            prevEl: ".search-badge__prev"
        },
        pagination: {
            el: ".search-badge__pagination",
            clickable: true
        },
        breakpoints: {}
    });
    document.addEventListener("DOMContentLoaded", (() => {
        const faqItems = document.querySelectorAll(".faq__item");
        if (!faqItems.length) return;
        faqItems.forEach((item => {
            const question = item.querySelector(".faq__question");
            const answer = item.querySelector(".faq__answer");
            if (!question || !answer) return;
            if (item.classList.contains("active")) answer.style.maxHeight = answer.scrollHeight + "px";
            question.addEventListener("click", (() => {
                const isOpen = item.classList.contains("active");
                faqItems.forEach((i => {
                    i.classList.remove("active");
                    const a = i.querySelector(".faq__answer");
                    if (a) a.style.maxHeight = null;
                }));
                if (!isOpen) {
                    item.classList.add("active");
                    answer.style.maxHeight = answer.scrollHeight + "px";
                }
            }));
        }));
    }));
    document.addEventListener("DOMContentLoaded", (() => {
        const burger = document.querySelector(".burger-icon");
        const menu = document.querySelector(".burger-menu");
        const menuItems = document.querySelectorAll(".menu__list li");
        const body = document.body;
        if (burger && menu) {
            burger.addEventListener("click", (() => {
                burger.classList.toggle("active");
                menu.classList.toggle("active");
                body.classList.toggle("no-scroll");
            }));
            menuItems.forEach((item => {
                item.addEventListener("click", (() => {
                    burger.classList.remove("active");
                    menu.classList.remove("active");
                    body.classList.remove("no-scroll");
                }));
            }));
            window.addEventListener("resize", (() => {
                if (window.innerWidth > 992) {
                    burger.classList.remove("active");
                    menu.classList.remove("active");
                    body.classList.remove("no-scroll");
                }
            }));
        }
    }));
    document.addEventListener("DOMContentLoaded", (() => {
        const langItem = document.querySelector(".languages__item");
        const selected = langItem.querySelector(".selected-lang");
        const list = langItem.querySelector(".languages__dropdown");
        const options = list.querySelectorAll("p");
        langItem.addEventListener("click", (e => {
            langItem.classList.toggle("open");
        }));
        options.forEach((option => {
            option.addEventListener("click", (e => {
                e.stopPropagation();
                selected.textContent = option.dataset.lang;
                options.forEach((opt => opt.classList.remove("active")));
                option.classList.add("active");
                langItem.classList.remove("open");
            }));
        }));
        options.forEach((opt => {
            if (opt.dataset.lang === selected.textContent) opt.classList.add("active");
        }));
        document.addEventListener("click", (e => {
            if (!langItem.contains(e.target)) langItem.classList.remove("open");
        }));
    }));
    document.addEventListener("DOMContentLoaded", (() => {
        const menuLinks = document.querySelectorAll(".menu__item a");
        const currentPage = window.location.pathname.split("/").pop();
        menuLinks.forEach((link => {
            const linkPage = link.getAttribute("href").split("/").pop();
            if (linkPage === currentPage && linkPage !== "#!") link.classList.add("active");
        }));
    }));
    document.addEventListener("DOMContentLoaded", (function() {
        const thumbsSwiper = new Swiper(".thumbs-slider", {
            spaceBetween: 10,
            slidesPerView: 5,
            freeMode: true,
            watchSlidesProgress: true
        });
        new Swiper(".model-slider", {
            spaceBetween: 10,
            navigation: {
                nextEl: ".swiper-button-next",
                prevEl: ".swiper-button-prev"
            },
            thumbs: {
                swiper: thumbsSwiper
            },
            on: {
                init: function() {
                    updateThumbFades(this.thumbs.swiper, this.activeIndex);
                },
                slideChange: function() {
                    updateThumbFades(this.thumbs.swiper, this.activeIndex);
                }
            }
        });
        function updateThumbFades(thumbsSwiper, activeIndex) {
            try {
                if (!thumbsSwiper || !thumbsSwiper.slides) return;
                thumbsSwiper.slides.forEach(((slide, index) => {
                    if (index === activeIndex) slide.classList.remove("is-faded"); else slide.classList.add("is-faded");
                }));
            } catch (e) {}
        }
    }));
    document.addEventListener("DOMContentLoaded", (() => {
        try {
            const sliderEl = document.querySelector(".new-models-slider");
            if (!sliderEl) return;
            new Swiper(".new-models-slider", {
                spaceBetween: 22,
                slidesPerView: 7,
                freeMode: true,
                navigation: {
                    nextEl: ".new-models-next",
                    prevEl: ".new-models-prev"
                },
                pagination: {
                    el: ".new-models-pagination",
                    clickable: true,
                    renderBullet: function(index, className) {
                        if (index < 5) return `<span class="${className}"></span>`;
                        return "";
                    }
                },
                breakpoints: {
                    0: {
                        slidesPerView: "auto"
                    },
                    768: {
                        slidesPerView: 4
                    },
                    1200: {
                        slidesPerView: 6
                    },
                    1440: {
                        slidesPerView: 7
                    }
                },
                on: {
                    init: function() {
                        updateSlideStyles(this);
                    },
                    slideChange: function() {
                        try {
                            const bullets = document.querySelectorAll(".new-models-pagination .swiper-pagination-bullet");
                            const total = bullets.length;
                            const current = this.realIndex % total;
                            bullets.forEach((b => b.classList.remove("swiper-pagination-bullet-active")));
                            if (bullets[current]) bullets[current].classList.add("swiper-pagination-bullet-active");
                            updateSlideStyles(this);
                        } catch (e) {}
                    },
                    resize: function() {
                        try {
                            updateSlideStyles(this);
                        } catch (e) {}
                    }
                }
            });
            function updateSlideStyles(swiper) {
                try {
                    if (!swiper || !swiper.slides) return;
                    if (window.innerWidth <= 768) {
                        swiper.slides.forEach((slide => {
                            slide.classList.remove("is-faded");
                        }));
                        return;
                    }
                    swiper.slides.forEach((slide => {
                        slide.classList.remove("is-faded");
                    }));
                    const firstVisible = swiper.activeIndex;
                    const lastVisible = firstVisible + swiper.params.slidesPerView - 1;
                    swiper.slides.forEach(((slide, index) => {
                        if (index === firstVisible || index === lastVisible) slide.classList.add("is-faded");
                    }));
                } catch (e) {}
            }
        } catch (err) {}
    }));
    document.addEventListener("DOMContentLoaded", (function() {
        const sliders = document.querySelectorAll(".podniky-slider");
        sliders.forEach((slider => {
            new Swiper(slider, {
                slidesPerView: 4,
                spaceBetween: 16,
                navigation: {
                    nextEl: ".podniky-slider-next",
                    prevEl: ".podniky-slider-prev"
                },
                pagination: {
                    el: slider.querySelector(".pagination-style"),
                    clickable: true,
                    renderBullet: (index, className) => index < 5 ? `<span class="${className}"></span>` : ""
                },
                on: {
                    slideChange: function() {
                        const bullets = slider.querySelectorAll(".pagination-style .swiper-pagination-bullet");
                        const total = bullets.length;
                        const current = this.realIndex % total;
                        bullets.forEach((b => b.classList.remove("swiper-pagination-bullet-active")));
                        if (bullets[current]) bullets[current].classList.add("swiper-pagination-bullet-active");
                    }
                }
            });
        }));
    }));
    document.addEventListener("DOMContentLoaded", (() => {
        const forms = document.querySelectorAll(".account-form");
        forms.forEach((form => {
            const step1 = form.querySelector(".step-01");
            const step2 = form.querySelector(".step-02");
            const nextBtn = form.querySelector(".save-btn");
            const createBtn = form.querySelector(".create-profile");
            const backBtn = document.querySelector(".to-step1");
            const loginLink = document.querySelector(".title-block__login");
            if (!step1 || !step2 || !nextBtn) return;
            step1.style.display = "flex";
            step2.style.display = "none";
            if (createBtn) createBtn.style.display = "none";
            if (backBtn) backBtn.style.display = "none";
            nextBtn.addEventListener("click", (e => {
                e.preventDefault();
                step1.style.display = "none";
                step2.style.display = "flex";
                nextBtn.style.display = "none";
                if (createBtn) createBtn.style.display = "flex";
                if (backBtn) backBtn.style.display = "inline-flex";
                if (loginLink) loginLink.style.display = "none";
            }));
            if (backBtn) backBtn.addEventListener("click", (e => {
                e.preventDefault();
                step2.style.display = "none";
                step1.style.display = "flex";
                nextBtn.style.display = "flex";
                if (createBtn) createBtn.style.display = "none";
                backBtn.style.display = "none";
                if (loginLink) loginLink.style.display = "inline-block";
            }));
        }));
    }));
    document.addEventListener("DOMContentLoaded", (() => {
        const upButtons = document.querySelectorAll(".up");
        upButtons.forEach((btn => {
            btn.addEventListener("click", (e => {
                e.preventDefault();
                window.scrollTo({
                    top: 0,
                    behavior: "smooth"
                });
            }));
        }));
    }));
    new Swiper(".agency-questionnaire-slider", {
        spaceBetween: 24,
        slidesPerView: "auto",
        freeMode: true,
        navigation: {
            nextEl: ".agency-questionnaire-next",
            prevEl: ".agency-questionnaire-prev"
        },
        pagination: {
            el: ".new-models-pagination",
            clickable: true,
            renderBullet: function(index, className) {
                if (index < 5) return `<span class="${className}"></span>`;
                return "";
            }
        },
        on: {
            slideChange: function() {
                const bullets = document.querySelectorAll(".new-models-pagination .swiper-pagination-bullet");
                const total = bullets.length;
                const current = this.realIndex % total;
                bullets.forEach((b => b.classList.remove("swiper-pagination-bullet-active")));
                bullets[current].classList.add("swiper-pagination-bullet-active");
            }
        }
    });
    document.addEventListener("DOMContentLoaded", (() => {
        try {
            const loginBtn = document.querySelector(".log-in");
            const modal = document.getElementById("modalLogin");
            const overlay = modal?.querySelector(".modal-login__overlay");
            if (!loginBtn || !modal || !overlay) return;
            loginBtn.addEventListener("click", (e => {
                e.preventDefault();
                modal.classList.add("active");
                document.body.style.overflow = "hidden";
            }));
            overlay.addEventListener("click", (() => {
                modal.classList.remove("active");
                document.body.style.overflow = "";
            }));
            document.addEventListener("keydown", (e => {
                if (e.key === "Escape" && modal.classList.contains("active")) {
                    modal.classList.remove("active");
                    document.body.style.overflow = "";
                }
            }));
        } catch (err) {
            console.warn("Modal script error hidden:", err);
        }
    }));
    document.addEventListener("DOMContentLoaded", (() => {
        const triggers = document.querySelectorAll(".registration-message__trigger");
        const modal = document.querySelector(".registration-message");
        const overlay = document.querySelector(".registration-message__overlay");
        const closeBtn = document.querySelector(".registration-message__close");
        const body = document.body;
        if (!modal || !overlay || !triggers.length) return;
        const openModal = () => {
            modal.classList.add("active");
            overlay.classList.add("active");
            body.style.overflow = "hidden";
        };
        const closeModal = () => {
            modal.classList.remove("active");
            overlay.classList.remove("active");
            const transitionDuration = 300;
            setTimeout((() => {
                body.style.overflow = "";
            }), transitionDuration);
        };
        triggers.forEach((trigger => {
            trigger.addEventListener("click", (e => {
                e.preventDefault();
                openModal();
            }));
        }));
        closeBtn.addEventListener("click", closeModal);
        overlay.addEventListener("click", closeModal);
    }));
    window["FLS"] = true;
})();