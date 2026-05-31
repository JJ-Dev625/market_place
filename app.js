document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================
    // 1. DONNÉES DE CONFIGURATION (PROVINCES / VILLES / CATÉGORIES)
    // ==========================================
    
    const locationData = {
        "Estuaire": ["Libreville", "Akanda", "Owendo", "Ntoum", "Kango"],
        "Ogooué-Maritime": ["Port-Gentil", "Gamba", "Mandji"],
        "Haut-Ogooué": ["Franceville", "Moanda", "Mounana", "Mvengue"],
        "Woleu-Ntem": ["Oyem", "Bitam", "Mitzic", "Minvoul"],
        "Ngounié": ["Mouila", "Ndjolé", "Fougamou", "Mbigou"],
        "Nyanga": ["Tchibanga", "Mayumba", "Moabi"],
        "Moyen-Ogooué": ["Lambaréné", "Ndjolé"],
        "Ogooué-Lolo": ["Koulamoutou", "Lastoursville"],
        "Ogooué-Ivindo": ["Makokou", "Ovan", "Booué"]
    };

    const categoryKeywords = {
        'Vêtements': { icon: 'checkroom', words: ['veste', 'pagne', 't-shirt', 'pantalon', 'robe', 'habit', 'chemise', 'boubou', 'jupe'] },
        'Chaussures': { icon: 'ice_skating', words: ['chaussures', 'baskets', 'sandales', 'talons', 'tatanes', 'claquettes', 'souliers'] },
        'Électronique': { icon: 'devices', words: ['téléphone', 'ordinateur', 'tv', 'smartphone', 'écran', 'écouteurs', 'pc', 'android', 'iphone'] },
        'Beauté & Cosmétiques': { icon: 'face', words: ['perruque', 'mèche', 'maquillage', 'crème', 'parfum', 'lait', 'savon', 'greffe'] },
        'Alimentation': { icon: 'restaurant', words: ['nourriture', 'banane', 'manioc', 'poisson', 'viande', 'piment', 'atanga'] }
    };

    // ==========================================
    // 2. LOGIQUE DE SUGGESTION DE CATÉGORIE
    // ==========================================
    const productNameInput = document.getElementById('product-name');
    const suggestionWrapper = document.getElementById('suggestion-wrapper');
    const suggestionText = document.getElementById('suggestion-text');
    const suggestionIconUI = document.getElementById('suggestion-icon-ui');
    const btnConfirmCat = document.getElementById('btn-confirm-cat');
    const finalCategoryInput = document.getElementById('final-category');
    const selectedCategoryBadge = document.getElementById('selected-category-badge');
    const chosenCatName = document.getElementById('chosen-cat-name');

    let currentSuggestedCategory = "";

    productNameInput.addEventListener('input', (e) => {
        const text = e.target.value.toLowerCase().trim();
        let foundCategory = null;

        if (text.length > 2) {
            // Scanner le dictionnaire de mots clés
            for (const [category, data] of Object.entries(categoryKeywords)) {
                const hasMatch = data.words.some(word => text.includes(word));
                if (hasMatch) {
                    foundCategory = category;
                    break;
                }
            }
        }

        if (foundCategory) {
            currentSuggestedCategory = foundCategory;
            suggestionText.textContent = Catégorie suggérée : ${foundCategory};
            suggestionIconUI.textContent = categoryKeywords[foundCategory].icon;
            suggestionWrapper.style.display = 'flex'; // On montre le bloc
        } else {
            suggestionWrapper.style.display = 'none'; // On cache si rien ne correspond
        }
    });

    // Bouton de confirmation de la suggestion
    btnConfirmCat.addEventListener('click', () => {
        selectCategory(currentSuggestedCategory);
        suggestionWrapper.style.display = 'none';
    });

    // Fonction centrale pour appliquer la catégorie choisie
    function selectCategory(categoryName) {
        finalCategoryInput.value = categoryName;
        chosenCatName.textContent = categoryName;
        selectedCategoryBadge.style.display = 'block';
    }

    // ==========================================
    // 3. LOGIQUE DU MODE MANUEL (FENÊTRE MODALE)
    // ==========================================
    const modal = document.getElementById('manual-category-modal');
    const btnOpenManual = document.getElementById('btn-open-manual');
    const btnCloseModal = document.getElementById('btn-close-modal');
    const manualCategoriesList = document.getElementById('manual-categories-list');

    // Générer dynamiquement la liste des catégories dans la modale
    Object.keys(categoryKeywords).forEach(cat => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.style.cssText = "padding: 12px; text-align: left; border: 1px solid #ddd; background: #fafafa; border-radius: 6px; cursor: pointer; font-size: 15px; font-weight: 500;";
        btn.innerHTML = <span class="material-icons" style="vertical-align: middle; margin-right: 10px;">${categoryKeywords[cat].icon}</span> ${cat};
        
        btn.addEventListener('click', () => {
            selectCategory(cat);
            modal.style.display = 'none'; // Fermer la modale
        });
        manualCategoriesList.appendChild(btn);
    });

    // Ouvrir / Fermer la modale
    btnOpenManual.addEventListener('click', () => modal.style.display = 'flex');
    btnCloseModal.addEventListener('click', () => modal.style.display = 'none');
    
    // Fermer si on clique en dehors de la boîte blanche
    window.addEventListener('click', (e) => {
        if (e.target === modal) modal.style.display = 'none';
    });

    // ==========================================
    // 4. LOGIQUE DE LOCALISATION GABON (PROVINCES / VILLES)
    // ==========================================
    const locationToggle = document.getElementById('location-toggle');
    const locationText = document.getElementById('location-text');
    const manualLocationSelectors = document.getElementById('manual-location-selectors');
    const provinceSelect = document.getElementById('province-select');
    const citySelect = document.getElementById('city-select');

    // Remplir le sélecteur de Provinces au démarrage
    Object.keys(locationData).forEach(province => {
        const opt = document.createElement('option');
        opt.value = province;
        opt.textContent = province;
        provinceSelect.appendChild(opt);
    });

    // Fonction pour mettre à jour les villes en fonction de la province choisie
    function updateCityOptions(provinceName) {
        citySelect.innerHTML = ''; // Vider les anciennes villes
        const cities = locationData[provinceName] || [];
        cities.forEach(city => {
            const opt = document.createElement('option');
            opt.value = city;
            opt.textContent = city;
            citySelect.appendChild(opt);
        });
    }

    // Écouter le changement de Province pour changer la liste des villes
    provinceSelect.addEventListener('change', (e) => {
        updateCityOptions(e.target.value);
    });

    // Initialiser les premières villes
    updateCityOptions(provinceSelect.value);

    // Écouter le bouton à bascule (Switch)
    locationToggle.addEventListener('change', (e) => {
        if (e.target.checked) {
            // Mode automatique par défaut
            locationText.innerHTML = "Localisation par défaut : <strong>Libreville (Estuaire)</strong>";
            manualLocationSelectors.style.display = 'none';
        } else {
            // Mode manuel activé
            locationText.innerHTML = "Sélectionnez votre emplacement :";
            manualLocationSelectors.style.display = 'flex';
        }
    });

    // ==========================================
    // 5. SOUMISSION DU FORMULAIRE (POUR VÉRIFIER)
    // ==========================================
    document.getElementById('main-product-form').addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Récupération des valeurs pour simuler l'envoi
        const name = productNameInput.value;
        const category = finalCategoryInput.value;
        let finalProvince = "Estuaire";
        let finalCity = "Libreville";

        if (!locationToggle.checked) {
            finalProvince = provinceSelect.value;
            finalCity = citySelect.value;
        }

        if(!category) {
            alert("Veuillez sélectionner une catégorie (via l'auto-complétion ou manuellement) avant de valider.");
            return;
        }

        alert(Succès !\nProduit : ${name}\nCatégorie : ${category}\nLieu : ${finalCity} (${finalProvince}));
    });
});