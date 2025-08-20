// script.js

document.addEventListener("DOMContentLoaded", () => {
    // --- Mobile Navigation Toggle ---
    const menuToggle = document.querySelector(".menu-toggle");
    const navMenu = document.querySelector(".nav-menu");

    if (menuToggle && navMenu) {
        menuToggle.addEventListener("click", () => {
            const isExpanded = menuToggle.getAttribute("aria-expanded") === "true" || false;
            menuToggle.setAttribute("aria-expanded", !isExpanded);
            navMenu.classList.toggle("open");
            // Change icon
            const menuIcon = menuToggle.querySelector(".menu-icon");
            if (isExpanded) {
                menuIcon.innerHTML = 
                    `<svg class="icon menu-icon" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>`;
            } else {
                menuIcon.innerHTML = 
                    `<svg class="icon menu-icon" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`;
            }
        });
    }

    // --- Login/Cadastro Page Logic ---
    const authForm = document.getElementById("auth-form");
    const formTitle = document.getElementById("form-title");
    const formDescription = document.getElementById("form-description");
    const nameField = document.getElementById("name-field");
    const confirmPasswordField = document.getElementById("confirm-password-field");
    const rememberForgotSection = document.getElementById("remember-forgot-section");
    const submitButton = document.getElementById("submit-button");
    const switchModeButton = document.getElementById("switch-mode-button");
    const switchText = document.getElementById("switch-text");
    const togglePasswordButton = document.getElementById("toggle-password");
    const passwordInput = document.getElementById("password");
    const eyeIcon = document.getElementById("eye-icon");
    const eyeOffIcon = document.getElementById("eye-off-icon");

    let isLoginMode = true;

    const updateFormMode = () => {
        if (isLoginMode) {
            formTitle.textContent = "Entrar na sua conta";
            formDescription.textContent = "Bem-vindo de volta! Por favor, faça login na sua conta.";
            nameField.classList.add("hidden");
            confirmPasswordField.classList.add("hidden");
            rememberForgotSection.classList.remove("hidden");
            submitButton.textContent = "Entrar";
            switchText.innerHTML = `Não tem uma conta? <button class="link-button" id="switch-mode-button">Cadastre-se</button>`;
        } else {
            formTitle.textContent = "Criar nova conta";
            formDescription.textContent = "Preencha os dados abaixo para criar sua conta.";
            nameField.classList.remove("hidden");
            confirmPasswordField.classList.remove("hidden");
            rememberForgotSection.classList.add("hidden");
            submitButton.textContent = "Criar conta";
            switchText.innerHTML = `Já tem uma conta? <button class="link-button" id="switch-mode-button">Faça login</button>`;
        }
        // Re-attach event listener for switchModeButton as it's re-created
        document.getElementById("switch-mode-button").addEventListener("click", switchMode);
    };

    const switchMode = () => {
        isLoginMode = !isLoginMode;
        updateFormMode();
        // Clear errors and inputs on mode switch
        authForm.reset();
        document.querySelectorAll(".error-message").forEach(el => el.textContent = "");
        document.querySelectorAll(".input").forEach(el => el.classList.remove("error"));
    };

    if (switchModeButton) {
        switchModeButton.addEventListener("click", switchMode);
        updateFormMode(); // Initialize form mode
    }

    // --- Toggle Password ---
    if (togglePasswordButton) {
        togglePasswordButton.addEventListener("click", () => {
            const type = passwordInput.getAttribute("type") === "password" ? "text" : "password";
            passwordInput.setAttribute("type", type);
            eyeIcon.classList.toggle("hidden");
            eyeOffIcon.classList.toggle("hidden");
            togglePasswordButton.setAttribute("aria-label", type === "password" ? "Mostrar senha" : "Ocultar senha");
        });
    }

    // --- Toggle Confirm Password ---
    const confirmPasswordInput = document.getElementById("confirmPassword");
    const toggleConfirmPasswordButton = document.getElementById("toggle-confirm-password");
    const eyeIconConfirm = document.getElementById("eye-icon-confirm");
    const eyeOffIconConfirm = document.getElementById("eye-off-icon-confirm");

    if (toggleConfirmPasswordButton) {
        toggleConfirmPasswordButton.addEventListener("click", () => {
            const type = confirmPasswordInput.getAttribute("type") === "password" ? "text" : "password";
            confirmPasswordInput.setAttribute("type", type);
            eyeIconConfirm.classList.toggle("hidden");
            eyeOffIconConfirm.classList.toggle("hidden");
            toggleConfirmPasswordButton.setAttribute("aria-label", type === "password" ? "Mostrar senha" : "Ocultar senha");
        });
    }

    // --- Form Validation ---
    if (authForm) {
        authForm.addEventListener("submit", (e) => {
            e.preventDefault();
            let isValid = true;

            // Clear previous errors
            document.querySelectorAll(".error-message").forEach(el => el.textContent = "");
            document.querySelectorAll(".input").forEach(el => el.classList.remove("error"));

            const email = authForm.elements.email.value;
            const password = authForm.elements.password.value;

            if (!email) {
                document.getElementById("email-error").textContent = "Email é obrigatório";
                authForm.elements.email.classList.add("error");
                isValid = false;
            } else if (!/\S+@\S+\.\S+/.test(email)) {
                document.getElementById("email-error").textContent = "Por favor, insira um email válido";
                authForm.elements.email.classList.add("error");
                isValid = false;
            }

            if (!password) {
                document.getElementById("password-error").textContent = "Senha é obrigatória";
                authForm.elements.password.classList.add("error");
                isValid = false;
            } else if (password.length < 6) {
                document.getElementById("password-error").textContent = "A senha deve ter pelo menos 6 caracteres";
                authForm.elements.password.classList.add("error");
                isValid = false;
            }

            if (!isLoginMode) {
                const name = authForm.elements.name.value;
                const confirmPassword = authForm.elements.confirmPassword.value;

                if (!name) {
                    document.getElementById("name-error").textContent = "Nome é obrigatório";
                    authForm.elements.name.classList.add("error");
                    isValid = false;
                }
                if (!confirmPassword) {
                    document.getElementById("confirmPassword-error").textContent = "Confirmação de senha é obrigatória";
                    authForm.elements.confirmPassword.classList.add("error");
                    isValid = false;
                } else if (password !== confirmPassword) {
                    document.getElementById("confirmPassword-error").textContent = "As senhas não coincidem";
                    authForm.elements.confirmPassword.classList.add("error");
                    isValid = false;
                }
            }

            if (isValid) {
                alert(isLoginMode ? "Login realizado com sucesso!" : "Cadastro realizado com sucesso!");
                // Aqui você enviaria os dados para o servidor
            }
        });
    }

    // --- Product Page Logic ---
    const mainProductImage = document.getElementById("main-product-image");
    const thumbnailButtons = document.querySelectorAll(".thumbnail-button");
    const qtyMinusBtn = document.getElementById("qty-minus");
    const qtyPlusBtn = document.getElementById("qty-plus");
    const qtyDisplay = document.getElementById("qty-display");
    const buyNowBtn = document.getElementById("buy-now-btn");
    const addToCartBtn = document.getElementById("add-to-cart-btn");
    const favoriteBtn = document.getElementById("favorite-btn");

    const productData = {
        images: [
            "/api/placeholder/600/600", 
            "/api/placeholder/600/600",
            "/api/placeholder/600/600",
            "/api/placeholder/600/600"
        ],
        stockCount: 15,
        inStock: true
    };

    if (mainProductImage && thumbnailButtons.length > 0) {
        thumbnailButtons.forEach((button, index) => {
            button.addEventListener("click", () => {
                mainProductImage.src = productData.images[index];
                thumbnailButtons.forEach(btn => btn.classList.remove("active"));
                button.classList.add("active");
            });
        });
    }

    if (qtyMinusBtn && qtyPlusBtn && qtyDisplay) {
        let currentQuantity = parseInt(qtyDisplay.textContent);

        const updateQuantity = (change) => {
            currentQuantity += change;
            if (currentQuantity < 1) currentQuantity = 1;
            if (currentQuantity > productData.stockCount) currentQuantity = productData.stockCount;
            qtyDisplay.textContent = currentQuantity;

            qtyMinusBtn.disabled = currentQuantity <= 1;
            qtyPlusBtn.disabled = currentQuantity >= productData.stockCount;
        };

        qtyMinusBtn.addEventListener("click", () => updateQuantity(-1));
        qtyPlusBtn.addEventListener("click", () => updateQuantity(1));
        updateQuantity(0);
    }

    if (buyNowBtn) {
        buyNowBtn.addEventListener("click", () => {
            if (productData.inStock) alert("Redirecionando para o checkout...");
            else alert("Produto fora de estoque.");
        });
        if (!productData.inStock) buyNowBtn.disabled = true;
    }

    if (addToCartBtn) {
        addToCartBtn.addEventListener("click", () => {
            if (productData.inStock) alert(`Adicionado ${qtyDisplay.textContent} item(s) ao carrinho!`);
            else alert("Produto fora de estoque.");
        });
        if (!productData.inStock) addToCartBtn.disabled = true;
    }

    if (favoriteBtn) {
        favoriteBtn.addEventListener("click", () => {
            favoriteBtn.classList.toggle("active");
            const heartIcon = favoriteBtn.querySelector("svg");
            if (favoriteBtn.classList.contains("active")) {
                heartIcon.classList.add("fill-current");
                alert("Produto adicionado aos favoritos!");
            } else {
                heartIcon.classList.remove("fill-current");
                alert("Produto removido dos favoritos.");
            }
        });
    }

    // --- Simple Chart Placeholder ---
    const visitorsChartDiv = document.getElementById("visitors-chart");
    if (visitorsChartDiv) {
        visitorsChartDiv.innerHTML = `
            <div style="display: flex; align-items: center; justify-content: center; height: 100%; background-color: #f0f2f5; border-radius: 8px; color: #718096;">
                <p>Gráfico de Visitantes (Implementação simplificada)</p>
            </div>
        `;
    }
});

// Seleciona elementos
const mainImage = document.getElementById('main-product-image');
const thumbnails = document.querySelectorAll('.thumbnail-button');

// Para cada thumbnail
thumbnails.forEach(button => {
    button.addEventListener('click', () => {
        // Remove 'active' de todas
        thumbnails.forEach(btn => btn.classList.remove('active'));

        // Adiciona 'active' na clicada
        button.classList.add('active');

        // Pega a src da imagem da thumbnail
        const newSrc = button.querySelector('img').src;

        // Troca a imagem principal
        mainImage.src = newSrc;
        mainImage.alt = button.querySelector('img').alt; // atualiza o alt
    });
});
